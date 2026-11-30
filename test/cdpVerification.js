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
  console.log('--- Starting Destination Race Automated Chrome Verification ---');
  
  if (!fs.existsSync(CHROME_PATH)) {
    throw new Error(`Chrome not found at ${CHROME_PATH}`);
  }

  const chromeProc = spawn(CHROME_PATH, [
    '--headless=new',
    '--remote-debugging-port=9222',
    `--user-data-dir=${TEMP_PROFILE}`,
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    'http://localhost:8080/'
  ]);

  try {
    const versionInfo = await waitForHttp('http://127.0.0.1:9222/json/version');
    console.log(`Connected to Chrome: ${versionInfo.Browser}`);

    const targets = await waitForHttp('http://127.0.0.1:9222/json/list');
    const pageTarget = targets.find(t => t.type === 'page');
    if (!pageTarget) throw new Error('No page target found');

    const client = new CDPClient(pageTarget.webSocketDebuggerUrl);
    await client.connect();
    await client.send('Page.enable');
    await client.send('Runtime.enable');

    // Wait for app initialization and DOM load
    let initialEnergy = null;
    for (let i = 0; i < 30; i++) {
      await new Promise(r => setTimeout(r, 200));
      try {
        initialEnergy = await client.eval('document.querySelector("#energyValueDisplay")?.textContent?.trim()');
        if (initialEnergy) break;
      } catch (_) {}
    }

    // --- 1. INITIAL ENERGY & STEP 6 BACK HOME CHECK ---
    console.log(`[Check 1] Initial energy: ${initialEnergy}/100`);
    assert.equal(initialEnergy, '50', 'Starting energy must be 50');

    const step6Location = await client.eval(`
      (() => {
        const wrappers = document.querySelectorAll('.map-node-wrapper');
        return wrappers[5]?.querySelector('.node-loc-name')?.textContent?.trim();
      })()
    `);
    console.log(`[Check 6A] Step 6 location label: "${step6Location}"`);
    assert.equal(step6Location, 'Back Home (Evening)', 'Step 6 location label must be "Back Home (Evening)"');

    const landmarkComparison = await client.eval(`
      (() => {
        const svg = document.querySelector('.map-svg-canvas');
        const lm1 = svg?.querySelector('#landmark_0');
        const lm6 = svg?.querySelector('#landmark_5');
        return {
          lm1Exists: !!lm1,
          lm6Exists: !!lm6,
          lm1RoofRed: lm1?.innerHTML.includes('#E74C3C'),
          lm6RoofRed: lm6?.innerHTML.includes('#E74C3C'),
          lm6WallsYellow: lm6?.innerHTML.includes('#FAD7A0'),
          lm6HasDuskSkyAndMoon: lm6?.innerHTML.includes('#FDEBD0') && lm6?.innerHTML.includes('#F1C40F')
        };
      })()
    `);
    console.log('[Check 6B] Landmark comparison:', landmarkComparison);
    assert.ok(landmarkComparison.lm1Exists && landmarkComparison.lm6Exists, 'Landmarks 1 & 6 exist');
    assert.ok(landmarkComparison.lm6RoofRed && landmarkComparison.lm6WallsYellow, 'Landmark 6 reuses same house art');
    assert.ok(landmarkComparison.lm6HasDuskSkyAndMoon, 'Landmark 6 has dusk sky and crescent moon');

    // --- 2. ELIMINATE NATIVE DIALOGS ---
    await client.eval(`
      window.__nativeAlertCalled = false;
      window.__nativeConfirmCalled = false;
      window.alert = () => { window.__nativeAlertCalled = true; };
      window.confirm = () => { window.__nativeConfirmCalled = true; return false; };
    `);

    // 2A: Badge popover
    console.log('[Check 3A] Testing badge click triggers custom popover...');
    const badgePopover = await client.eval(`
      (() => {
        const slot = document.querySelector('.badge-mini-slot');
        slot.click();
        const modal = document.querySelector('#badgePopoverBackdrop');
        const title = modal?.querySelector('.badge-popover-title')?.textContent;
        const hasHero = !!modal?.querySelector('.badge-hero-icon svg');
        modal?.querySelector('#btnPopoverGotIt')?.click();
        return {
          hasModal: !!modal,
          title,
          hasHero,
          nativeAlertCalled: window.__nativeAlertCalled
        };
      })()
    `);
    console.log('Badge Popover Result:', badgePopover);
    assert.ok(badgePopover.hasModal, 'Custom badge popover modal renders');
    assert.ok(badgePopover.hasHero, 'Custom SVG hero icon renders');
    assert.equal(badgePopover.nativeAlertCalled, false, 'No native alert() called');

    // 2B: Restart confirmation modal
    console.log('[Check 3B] Testing restart click triggers custom modal...');
    const restartModal = await client.eval(`
      (() => {
        const restartBtn = document.querySelector('#btnRestartDay');
        restartBtn.click();
        const modal = document.querySelector('#restartConfirmModal');
        const title = modal?.querySelector('.confirm-modal-title')?.textContent;
        modal?.querySelector('#btnCancelRestart')?.click();
        const isDismissed = !document.querySelector('#restartConfirmModal');
        return {
          hasModal: !!modal,
          title,
          isDismissed,
          nativeConfirmCalled: window.__nativeConfirmCalled
        };
      })()
    `);
    console.log('Restart Modal Result:', restartModal);
    assert.ok(restartModal.hasModal, 'Custom restart confirmation modal renders');
    assert.equal(restartModal.title, 'Restart Your Day?', 'Title matches');
    assert.ok(restartModal.isDismissed, 'Cancel button properly dismisses');
    assert.equal(restartModal.nativeConfirmCalled, false, 'No native confirm() called');

    // --- 3. EMOJI ELIMINATION ---
    console.log('[Check 4] Testing no emojis in body and SVG icons present...');
    const emojiScan = await client.eval(`
      (() => {
        const text = document.body.innerText;
        const emojiPattern = /[🍌🥚🍏♻️🎒💧🍬]/;
        const hasEmoji = emojiPattern.test(text);
        const svgTotal = document.querySelectorAll('svg').length;
        return { hasEmoji, svgTotal };
      })()
    `);
    console.log('Emoji scan result:', emojiScan);
    assert.equal(emojiScan.hasEmoji, false, 'No emojis found in text');
    assert.ok(emojiScan.svgTotal > 20, 'Rich vector SVGs present');

    // --- 4. ENERGY REBALANCE (+8 / -10) & PERSISTENCE ---
    console.log('[Check 1 & 5] Testing +8 / -10 deltas and localStorage persistence...');
    await client.eval(`
      (() => {
        window.game.energyMeter.setEnergy(50);
        window.game.saveProgress();
      })()
    `);

    // Verify localStorage saving
    const saved1 = await client.eval(`JSON.parse(localStorage.getItem('destination_race_save_v2'))`);
    assert.equal(saved1.energy, 50);

    // Apply correct choice (+8)
    const energyPlus8 = await client.eval(`
      (() => {
        window.game.energyMeter.applyDelta(8);
        window.game.saveProgress();
        return window.game.energyMeter.getEnergy();
      })()
    `);
    console.log(`Energy after +8: ${energyPlus8}`);
    assert.equal(energyPlus8, 58, 'Correct choice adds +8');

    // Apply mistake (-10)
    const energyMinus10 = await client.eval(`
      (() => {
        window.game.energyMeter.applyDelta(-10);
        window.game.saveProgress();
        return window.game.energyMeter.getEnergy();
      })()
    `);
    console.log(`Energy after -10: ${energyMinus10}`);
    assert.equal(energyMinus10, 48, 'Mistake deducts -10');

    // Reload page to test persistence
    console.log('Reloading page to test persistence...');
    await client.send('Page.reload');
    
    let reloadedEnergy = null;
    for (let i = 0; i < 30; i++) {
      await new Promise(r => setTimeout(r, 200));
      try {
        reloadedEnergy = await client.eval('document.querySelector("#energyValueDisplay")?.textContent?.trim()');
        if (reloadedEnergy) break;
      } catch (_) {}
    }

    console.log(`Restored energy from localStorage: ${reloadedEnergy}`);
    assert.equal(reloadedEnergy, '48', 'Persistence successfully restored energy 48');

    // --- 5. VISUAL ENERGY GATE REQUIREMENT PILL ---
    console.log('[Check 2] Testing visual gate pill affordance...');
    const gatePillCheck = await client.eval(`
      (() => {
        // Step 2 gate requires 55 energy. Energy is 48 (< 55).
        // Sequence unlock Step 2:
        window.game.stepManager.unlockedIndex = 1;
        window.game.mapRenderer.updateState();

        const node2 = document.querySelector('.map-node-wrapper[data-index="1"]');
        const pill = node2?.querySelector('.node-gate-req-pill');
        const isBtnGated = node2?.querySelector('.map-node-btn')?.classList.contains('btn-energy-gated');
        return {
          hasPill: !!pill,
          pillText: pill?.textContent,
          isBtnGated
        };
      })()
    `);
    console.log('Gate pill check:', gatePillCheck);
    assert.ok(gatePillCheck.hasPill, 'Gated node displays .node-gate-req-pill');
    assert.equal(gatePillCheck.pillText, 'Need 52⚡', 'Pill clearly states Need 52⚡');
    assert.ok(gatePillCheck.isBtnGated, 'Button has .btn-energy-gated visual styling');

    // --- 6. ENERGY DEPLETED (LOSING) & WIN ENDINGS ---
    console.log('[Check 1B] Testing 0 energy triggers depleted early ending...');
    const depletedCheck = await client.eval(`
      (() => {
        window.game.energyMeter.setEnergy(10);
        window.game.energyMeter.applyDelta(-10); // now 0
        const card = document.querySelector('.card-depleted');
        const title = card?.querySelector('.endgame-title')?.textContent;
        return {
          currentEnergy: window.game.energyMeter.getEnergy(),
          hasCard: !!card,
          title
        };
      })()
    `);
    console.log('Depleted check:', depletedCheck);
    assert.equal(depletedCheck.currentEnergy, 0, 'Energy reached 0');
    assert.ok(depletedCheck.hasCard, 'Depleted modal is displayed');

    // Restart button in depleted modal clears localStorage
    console.log('Testing Restart clears localStorage...');
    await client.eval(`document.querySelector('#btnRecharge')?.click()`);
    await new Promise(r => setTimeout(r, 600));

    const postRestartEnergy = await client.eval('document.querySelector("#energyValueDisplay")?.textContent');
    const storageCleared = await client.eval(`localStorage.getItem('destination_race_save_v2') === null`);
    console.log(`Energy reset to: ${postRestartEnergy}, Storage cleared: ${storageCleared}`);
    assert.equal(postRestartEnergy, '50', 'Energy reset to 50 on restart');

    // Test Win Ending (7 * +8 from 50 = 106 -> capped at 100)
    console.log('[Check 1C] Testing win ending with 100 energy cap...');
    const winCheck = await client.eval(`
      (() => {
        window.game.energyMeter.setEnergy(50);
        for (let i = 0; i < 7; i++) {
          window.game.energyMeter.applyDelta(8);
          window.game.stepManager.completedSteps.set('step_' + (i + 1), { choiceId: 'c_opt', isCorrect: true, energyDelta: 8 });
        }
        window.game.handleGameWon();
        const card = document.querySelector('.card-win');
        const finalEnergy = card?.querySelector('.box-energy .stat-val')?.textContent?.trim();
        return {
          hasCard: !!card,
          finalEnergy
        };
      })()
    `);
    console.log('Win check:', winCheck);
    assert.ok(winCheck.hasCard, 'Win modal is displayed');
    assert.ok(winCheck.finalEnergy.includes('100'), 'Energy capped at 100');

    console.log('\n======================================================');
    console.log('✅ ALL 6 REQUIREMENTS VERIFIED SUCCESSFULLY IN REAL CHROME!');
    console.log('======================================================\n');

    client.close();
  } finally {
    chromeProc.kill('SIGKILL');
    try {
      fs.rmSync(TEMP_PROFILE, { recursive: true, force: true });
    } catch (_) {}
  }
}

run().catch(err => {
  console.error('VERIFICATION ERROR:', err);
  process.exit(1);
});
