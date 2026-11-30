import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const URL = 'http://localhost:8080/';

async function runE2ETest() {
  console.log('🚀 Starting Destination Race End-to-End Browser Test...');

  if (!fs.existsSync(CHROME_PATH)) {
    throw new Error(`Chrome not found at ${CHROME_PATH}`);
  }

  // Ensure screenshot directory exists
  const ssDir = path.resolve('test/screenshots');
  if (!fs.existsSync(ssDir)) {
    fs.mkdirSync(ssDir, { recursive: true });
  }

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1280,900']
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 900 });

    console.log(`Navigating to ${URL}...`);
    await page.goto(URL, { waitUntil: 'networkidle0' });

    // 1. Verify Page & Header Elements
    const title = await page.$eval('.app-title', el => el.textContent.trim());
    console.log(`✓ App Title: "${title}"`);
    assert.equal(title, 'Destination Race');

    const energyVal = await page.$eval('#energyValueDisplay', el => el.textContent.trim());
    console.log(`✓ Initial Energy: ${energyVal}/100`);
    assert.equal(energyVal, '50');

    await page.screenshot({ path: path.join(ssDir, '01_initial_map.png') });
    console.log('✓ Captured 01_initial_map.png');

    // 2. Verify 7 Map Nodes & Initial Status
    const nodeCount = await page.$$eval('.map-node-wrapper', nodes => nodes.length);
    console.log(`✓ Total Map Checkpoint Nodes: ${nodeCount}`);
    assert.equal(nodeCount, 7);

    const node1Status = await page.$eval('.map-node-wrapper[data-index="0"]', el => el.className);
    const node2Status = await page.$eval('.map-node-wrapper[data-index="1"]', el => el.className);
    assert.ok(node1Status.includes('node-current'), 'Node 1 should be current');
    assert.ok(node2Status.includes('node-locked'), 'Node 2 should be locked');

    // 3. Open Step 1 (Toothbrushing)
    console.log('Clicking Node 1 (Toothbrushing)...');
    await page.click('.map-node-wrapper[data-index="0"] .map-node-btn');
    await page.waitForSelector('#sceneOverlayModal', { visible: true });

    const step1Title = await page.$eval('#sceneModalTitle', el => el.textContent.trim());
    console.log(`✓ Modal opened: "${step1Title}"`);
    assert.equal(step1Title, 'Morning Toothbrushing');

    await page.screenshot({ path: path.join(ssDir, '02_step1_modal.png') });
    console.log('✓ Captured 02_step1_modal.png');

    // 4. Select Choice B (Turn off tap - correct choice)
    console.log('Selecting Choice B (Turn the tap off)...');
    await page.click('.choice-card-btn[data-choice-id="c1_off"]');

    // Verify feedback drawer appears
    await page.waitForSelector('.badge-correct', { visible: true });
    const newEnergy1 = await page.$eval('#energyValueDisplay', el => el.textContent.trim());
    console.log(`✓ Choice evaluated! Energy updated to: ${newEnergy1}/100 (+10)`);
    assert.equal(newEnergy1, '60');

    await page.screenshot({ path: path.join(ssDir, '03_step1_correct_feedback.png') });
    console.log('✓ Captured 03_step1_correct_feedback.png');

    // Click Move Ahead
    console.log('Clicking Move Ahead...');
    await page.click('#btnAdvanceStep');
    await page.waitForSelector('#sceneOverlayModal', { hidden: true });

    // Verify Step 1 is completed and Step 2 is now current
    await page.waitForSelector('.map-node-wrapper[data-index="0"].node-completed');
    const isNode1Completed = await page.$eval('.map-node-wrapper[data-index="0"]', el => el.classList.contains('node-completed'));
    const isNode2Current = await page.$eval('.map-node-wrapper[data-index="1"]', el => el.classList.contains('node-current'));
    assert.ok(isNode1Completed, 'Node 1 must be marked completed');
    assert.ok(isNode2Current, 'Node 2 must be unlocked and current');
    console.log('✓ Step 1 completed with checkmark, Avatar advanced to Step 2!');

    await page.screenshot({ path: path.join(ssDir, '04_step2_unlocked.png') });
    console.log('✓ Captured 04_step2_unlocked.png');

    // 5. Open Step 2 (Food scraps) & Test Stumble Mechanic
    console.log('Opening Step 2 to test stumble mechanic...');
    await page.click('.map-node-wrapper[data-index="1"] .map-node-btn');
    await page.waitForSelector('#sceneOverlayModal', { visible: true });

    // Select Choice A (Throw in open compound - WRONG choice)
    console.log('Selecting Choice A (Throw in open compound - Stumble test)...');
    await page.click('.choice-card-btn[data-choice-id="c2_compound"]');

    await page.waitForSelector('.badge-wrong', { visible: true });
    const stumbleEnergy = await page.$eval('#energyValueDisplay', el => el.textContent.trim());
    console.log(`✓ Stumble processed! Energy deducted by -10: ${stumbleEnergy}/100`);
    assert.equal(stumbleEnergy, '50');

    await page.screenshot({ path: path.join(ssDir, '05_step2_stumble_feedback.png') });
    console.log('✓ Captured 05_step2_stumble_feedback.png');

    // Wait for the 1.5s stumble reflection timer
    await new Promise(r => setTimeout(r, 1700));
    await page.click('#btnAdvanceStep');
    await page.waitForSelector('#sceneOverlayModal', { hidden: true });
    console.log('✓ Stumble reflection completed, advanced to Step 3!');

    // 6. Test Language Switching to Malayalam (മലയാളം)
    console.log('Testing Malayalam localization switch...');
    await page.click('button[data-lang="ml"]');
    const mlTitle = await page.$eval('.app-title', el => el.textContent.trim());
    console.log(`✓ Localized Title in Malayalam: "${mlTitle}"`);
    assert.equal(mlTitle, 'ഡെസ്റ്റിനേഷൻ റേസ്');

    await page.screenshot({ path: path.join(ssDir, '06_malayalam_view.png') });
    console.log('✓ Captured 06_malayalam_view.png');

    // Switch back to English
    await page.click('button[data-lang="en"]');
    const enTitle = await page.$eval('.app-title', el => el.textContent.trim());
    assert.equal(enTitle, 'Destination Race');
    console.log('✓ Successfully switched back to English');

    // 7. Play through Steps 3 through 7
    const remainingSteps = [
      { index: 2, choiceId: 'c3_pocket', name: 'Step 3: Chocolate wrapper' },
      { index: 3, choiceId: 'c4_sufficient', name: 'Step 4: Mid-day meal portion' },
      { index: 4, choiceId: 'c5_scrap', name: 'Step 5: Origami scrap paper' },
      { index: 5, choiceId: 'c6_wear', name: 'Step 6: Faded clothes reuse' },
      { index: 6, choiceId: 'c7_checkfold', name: 'Step 7: Swap shop donation' }
    ];

    for (const s of remainingSteps) {
      console.log(`Playing ${s.name}...`);
      await page.click(`.map-node-wrapper[data-index="${s.index}"] .map-node-btn`);
      await page.waitForSelector('#sceneOverlayModal', { visible: true });

      await page.click(`.choice-card-btn[data-choice-id="${s.choiceId}"]`);
      await page.waitForSelector('.badge-correct', { visible: true });
      await new Promise(r => setTimeout(r, 200));

      await page.click('#btnAdvanceStep');
      await page.waitForSelector('#sceneOverlayModal', { hidden: true });
    }

    // 8. Verify Victory Celebration Modal
    console.log('Verifying End Game Champion Celebration...');
    await page.waitForSelector('.card-win', { visible: true });

    const victoryTitle = await page.$eval('.endgame-title', el => el.textContent.trim());
    console.log(`✓ Victory Title: "${victoryTitle}"`);
    assert.ok(victoryTitle.includes('Eco Champion') || victoryTitle.includes('Completed'));

    const finalEnergy = await page.$eval('.stat-box.box-energy .stat-val', el => el.textContent.trim());
    console.log(`✓ Final Energy Score Displayed: "${finalEnergy}"`);
    assert.ok(finalEnergy.includes('100') || finalEnergy.includes('/ 100'));

    const choicesScore = await page.$eval('.stat-box.box-correct .stat-val', el => el.textContent.trim());
    console.log(`✓ Eco Choices Score Displayed: "${choicesScore}"`);
    assert.equal(choicesScore, '6 / 7'); // 1 stumble on step 2, 6 correct!

    const takeawaysCount = await page.$$eval('.takeaways-list li', list => list.length);
    console.log(`✓ Educational Takeaways Count: ${takeawaysCount}`);
    assert.equal(takeawaysCount, 5);

    await page.screenshot({ path: path.join(ssDir, '07_victory_celebration.png') });
    console.log('✓ Captured 07_victory_celebration.png');

    // 9. Test Restart
    console.log('Testing Restart Day button...');
    await page.click('#btnPlayAgain');
    await page.waitForSelector('.card-win', { hidden: true });

    const resetEnergy = await page.$eval('#energyValueDisplay', el => el.textContent.trim());
    console.log(`✓ Reset Energy: ${resetEnergy}/100`);
    assert.equal(resetEnergy, '50');

    const resetNode1 = await page.$eval('.map-node-wrapper[data-index="0"]', el => el.classList.contains('node-current'));
    assert.ok(resetNode1, 'Node 1 is active again after restart');

    await page.screenshot({ path: path.join(ssDir, '08_restarted_game.png') });
    console.log('✓ Captured 08_restarted_game.png');

    console.log('\n🎉 ALL END-TO-END VERIFICATION CHECKS PASSED FLAWLESSLY! 🎉\n');
  } finally {
    await browser.close();
  }
}

runE2ETest().catch(err => {
  console.error('❌ E2E Test Failed:', err);
  process.exit(1);
});
