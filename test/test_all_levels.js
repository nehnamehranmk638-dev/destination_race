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
  console.log('--- Testing Full Playthrough of 7 Levels in Chrome ---');
  
  const chromeProc = spawn(CHROME_PATH, [
    '--headless=new',
    '--remote-debugging-port=9222',
    `--user-data-dir=${TEMP_PROFILE}`,
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    'http://localhost:8080/?skipIntro=1'
  ]);

  const errors = [];

  try {
    const versionInfo = await waitForHttp('http://127.0.0.1:9222/json/version');
    const targets = await waitForHttp('http://127.0.0.1:9222/json/list');
    const pageTarget = targets.find(t => t.type === 'page');
    const client = new CDPClient(pageTarget.webSocketDebuggerUrl);
    client.onEvent = (msg) => {
      if (msg.method === 'Runtime.exceptionThrown') {
        errors.push(msg.params.exceptionDetails.text);
      }
    };

    await client.connect();
    await client.send('Page.enable');
    await client.send('Runtime.enable');

    // Wait for window.__destinationRace
    let ready = false;
    for (let i = 0; i < 40; i++) {
      await new Promise(r => setTimeout(r, 200));
      try {
        ready = await client.eval('typeof window.__destinationRace !== "undefined" && window.__destinationRace !== null');
        if (ready) break;
      } catch (_) {}
    }
    assert.ok(ready, 'window.__destinationRace must be ready');
    console.log('Game initialized!');

    // Play through each level 0..6
    for (let stepIdx = 0; stepIdx < 7; stepIdx++) {
      console.log(`\n>>> Starting Level ${stepIdx + 1}...`);
      await client.eval(`window.__destinationRace.openStepScene(${stepIdx})`);
      await new Promise(r => setTimeout(r, 800));

      // Trigger level complete via scene API
      await client.eval(`
        (() => {
          const s = window.__destinationRace.sceneOverlay.scene;
          s.api.complete('Level completed in test!');
        })()
      `);

      // Wait for LevelCompleteModal and star animation
      await new Promise(r => setTimeout(r, 2200));
      const hasModal = await client.eval('document.querySelector(".lc-card") !== null');
      console.log(`Level ${stepIdx + 1} completion modal shown:`, hasModal);
      assert.ok(hasModal, `Level ${stepIdx + 1} must show completion modal`);

      // Wait until .lc-continue is not disabled
      let enabled = false;
      for (let w = 0; w < 20; w++) {
        enabled = await client.eval('document.querySelector(".lc-continue") && !document.querySelector(".lc-continue").disabled');
        if (enabled) break;
        await new Promise(r => setTimeout(r, 200));
      }
      assert.ok(enabled, '.lc-continue button must be enabled');

      // Click continue button on modal
      await client.eval(`
        (() => {
          const btn = document.querySelector(".lc-continue");
          if (btn) btn.click();
        })()
      `);

      // Allow avatar walking time if not final step
      if (stepIdx < 6) {
        await new Promise(r => setTimeout(r, 2800));
      } else {
        await new Promise(r => setTimeout(r, 1500));
      }

      const stars = await client.eval('window.__destinationRace.score.totalStars()');
      console.log(`Current total stars after level ${stepIdx + 1}:`, stars);
    }

    // Now check Endgame modal
    await new Promise(r => setTimeout(r, 1500));
    const winModalShown = await client.eval('document.querySelector(".endgame-card") !== null');
    console.log('\nVictory Endgame modal shown:', winModalShown);
    assert.ok(winModalShown, 'Victory endgame modal must be displayed at end of 7 levels');

    const finalStars = await client.eval('window.__destinationRace.score.totalStars()');
    console.log('Final stars earned:', finalStars);
    assert.equal(finalStars, 21, 'Must have 21 stars for perfect run');

    // Test badges earned
    const badgesUnlocked = await client.eval('window.__destinationRace.badgeManager.unlockedBadges.size');
    console.log('Badges unlocked:', badgesUnlocked);
    assert.equal(badgesUnlocked, 7, 'All 7 badges must be unlocked');

    // Test Restart button
    console.log('Testing restartGame()...');
    await client.eval('window.__destinationRace.restartGame()');
    await new Promise(r => setTimeout(r, 800));

    const resetStars = await client.eval('window.__destinationRace.score.totalStars()');
    console.log('Stars after restart:', resetStars);
    assert.equal(resetStars, 0, 'Stars must be 0 after restart');

    const resetIndex = await client.eval('window.__destinationRace.stepManager.getCurrentIndex()');
    console.log('Current index after restart:', resetIndex);
    assert.equal(resetIndex, 0, 'Current index must be 0 after restart');

    console.log('Errors captured:', errors);
    assert.equal(errors.length, 0, 'Zero errors during complete playthrough');
    console.log('\n*** FULL PLAYTHROUGH TEST PASSED COMPLETELY! ***');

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
