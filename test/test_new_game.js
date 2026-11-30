import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
import fs from 'node:fs';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const TEMP_PROFILE = path.join(os.tmpdir(), 'dr_chrome_test_profile_' + Date.now());

class CDPClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.ws = null;
    this.id = 1;
    this.callbacks = new Map();
  }

  async connect() {
    return new Promise((resolve, reject) => {
      this.ws = new WebSocket(this.wsUrl);
      this.ws.onopen = () => resolve();
      this.ws.onerror = (err) => reject(err);
      this.ws.onmessage = (event) => {
        const msg = JSON.parse(event.data);
        if (msg.id && this.callbacks.has(msg.id)) {
          const { resolve, reject } = this.callbacks.get(msg.id);
          this.callbacks.delete(msg.id);
          if (msg.error) reject(new Error(msg.error.message));
          else resolve(msg.result);
        } else if (this.onEvent) {
          this.onEvent(msg);
        }
      };
    });
  }

  async send(method, params = {}) {
    const id = this.id++;
    return new Promise((resolve, reject) => {
      this.callbacks.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async eval(expression) {
    const res = await this.send('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true
    });
    if (res.exceptionDetails) {
      const details = res.exceptionDetails.exception ? res.exceptionDetails.exception.description : res.exceptionDetails.text;
      throw new Error(`Eval failed: ${details} in: ${expression}`);
    }
    return res.result ? res.result.value : undefined;
  }

  close() {
    if (this.ws) this.ws.close();
  }
}

async function waitForHttp(url, maxRetries = 20) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      const res = await fetch(url);
      if (res.ok) return await res.json();
    } catch (_) {}
    await new Promise(r => setTimeout(r, 250));
  }
  throw new Error(`Timeout waiting for ${url}`);
}

async function run() {
  console.log('--- Testing Destination Race New Baseline in Chrome ---');
  
  const chromeProc = spawn(CHROME_PATH, [
    '--headless=new',
    '--remote-debugging-port=9222',
    `--user-data-dir=${TEMP_PROFILE}`,
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    'http://localhost:8080/?skipIntro=1'
  ]);

  const consoleLogs = [];
  const errors = [];

  try {
    const versionInfo = await waitForHttp('http://127.0.0.1:9222/json/version');
    console.log(`Connected to Chrome: ${versionInfo.Browser}`);

    const targets = await waitForHttp('http://127.0.0.1:9222/json/list');
    const pageTarget = targets.find(t => t.type === 'page');
    if (!pageTarget) throw new Error('No page target found');

    const client = new CDPClient(pageTarget.webSocketDebuggerUrl);
    client.onEvent = (msg) => {
      if (msg.method === 'Runtime.consoleAPICalled') {
        const text = msg.params.args.map(a => a.value || a.description || '').join(' ');
        consoleLogs.push(`[${msg.params.type}] ${text}`);
      } else if (msg.method === 'Runtime.exceptionThrown') {
        errors.push(msg.params.exceptionDetails.text);
      }
    };

    await client.connect();
    await client.send('Page.enable');
    await client.send('Runtime.enable');

    // Wait 1.5s for page to settle
    await new Promise(r => setTimeout(r, 1500));

    console.log('Checking window.__destinationRace...');
    const hasGame = await client.eval('typeof window.__destinationRace !== "undefined"');
    console.log('window.__destinationRace exists:', hasGame);
    assert.ok(hasGame, 'window.__destinationRace must exist');

    const totalSteps = await client.eval('window.__destinationRace.stepManager.getTotalSteps()');
    console.log('Total steps:', totalSteps);
    assert.equal(totalSteps, 7, 'Must have 7 steps');

    const stepTitles = await client.eval('window.__destinationRace.stepManager.steps.map(s => s.title)');
    console.log('Step titles:', stepTitles);

    const stars = await client.eval('window.__destinationRace.score.totalStars()');
    console.log('Starting stars:', stars);
    assert.equal(stars, 0, 'Starting stars should be 0');

    // Test opening Level 0 (Bathroom)
    console.log('Testing openStepScene(0)...');
    await client.eval('window.__destinationRace.openStepScene(0)');
    await new Promise(r => setTimeout(r, 800));

    const isOpen0 = await client.eval('document.querySelector(".scene-overlay-backdrop") !== null');
    console.log('Scene overlay opened for step 0:', isOpen0);
    assert.ok(isOpen0, 'Scene overlay should be open for step 0');

    // Test closing scene
    await client.eval('window.__destinationRace.sceneOverlay.close()');
    await new Promise(r => setTimeout(r, 500));

    // Test opening all 7 levels sequentially without crashing
    for (let i = 0; i < 7; i++) {
      console.log(`Testing level scene ${i}...`);
      await client.eval(`window.__destinationRace.openStepScene(${i}, { replay: true })`);
      await new Promise(r => setTimeout(r, 500));
      const hasStage = await client.eval('document.querySelector("#sceneStage") !== null');
      assert.ok(hasStage, `Level ${i} sceneStage must mount`);
      await client.eval('window.__destinationRace.sceneOverlay.close()');
      await new Promise(r => setTimeout(r, 300));
    }

    console.log('All 7 level scenes mounted successfully!');
    console.log('Console logs captured:', consoleLogs.length);
    console.log('Errors captured:', errors);
    assert.equal(errors.length, 0, 'No uncaught exceptions should occur');

    console.log('ALL BASIC GAME CHECKS PASSED!');

    client.close();
  } finally {
    chromeProc.kill();
    try { fs.rmSync(TEMP_PROFILE, { recursive: true, force: true }); } catch (_) {}
  }
}

run().catch(err => {
  console.error('FATAL TEST ERROR:', err);
  process.exit(1);
});
