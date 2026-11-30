import { test, expect } from '@playwright/test';
import path from 'node:path';

test('Destination Race - Full Walkthrough and Visual Verification', async ({ page }) => {
  const screenshotsDir = 'test/screenshots';

  console.log('Navigating to http://localhost:8080 ...');
  await page.goto('/');

  // 1. Initial State Verification
  await expect(page.locator('.app-title')).toHaveText('Destination Race');
  await expect(page.locator('#energyValueDisplay')).toHaveText('50');

  // Verify 7 nodes
  const nodes = page.locator('.map-node-wrapper');
  await expect(nodes).toHaveCount(7);
  await expect(nodes.nth(0)).toHaveClass(/node-current/);
  await expect(nodes.nth(1)).toHaveClass(/node-locked/);

  await page.screenshot({ path: path.join(screenshotsDir, '01_map_initial.png') });

  // 2. Open Step 1 (Toothbrushing)
  console.log('Opening Step 1...');
  await page.locator('.map-node-wrapper[data-index="0"] .map-node-btn').click();
  await expect(page.locator('#sceneOverlayModal')).toBeVisible();
  await expect(page.locator('#sceneModalTitle')).toHaveText('Morning Toothbrushing');

  await page.screenshot({ path: path.join(screenshotsDir, '02_scene1_modal.png') });

  // 3. Make Correct Choice (+10 Energy)
  console.log('Selecting correct choice (Turn tap off)...');
  await page.locator('.choice-card-btn[data-choice-id="c1_off"]').click();
  await expect(page.locator('.badge-correct')).toBeVisible();
  await expect(page.locator('#energyValueDisplay')).toHaveText('60');

  await page.screenshot({ path: path.join(screenshotsDir, '03_scene1_correct.png') });

  // 4. Advance to Step 2
  await page.locator('#btnAdvanceStep').click();
  await expect(page.locator('#sceneOverlayModal')).toBeHidden();
  await expect(nodes.nth(0)).toHaveClass(/node-completed/);
  await expect(nodes.nth(1)).toHaveClass(/node-current/);

  // 5. Test Stumble Mechanic on Step 2
  console.log('Opening Step 2 and testing stumble...');
  await page.locator('.map-node-wrapper[data-index="1"] .map-node-btn').click();
  await expect(page.locator('#sceneOverlayModal')).toBeVisible();

  // Wrong choice (c2_compound)
  await page.locator('.choice-card-btn[data-choice-id="c2_compound"]').click();
  await expect(page.locator('.badge-wrong')).toBeVisible();
  await expect(page.locator('#energyValueDisplay')).toHaveText('50');

  await page.screenshot({ path: path.join(screenshotsDir, '04_scene2_stumble.png') });

  // Wait for stumble timer (1.5s)
  await page.waitForTimeout(1700);
  await page.locator('#btnAdvanceStep').click();
  await expect(page.locator('#sceneOverlayModal')).toBeHidden();

  // 6. Test Malayalam Localization Switch
  console.log('Testing Malayalam switch...');
  await page.locator('button[data-lang="ml"]').click();
  await expect(page.locator('.app-title')).toHaveText('ഡെസ്റ്റിനേഷൻ റേസ്');

  await page.screenshot({ path: path.join(screenshotsDir, '05_malayalam_view.png') });

  // Switch back to English
  await page.locator('button[data-lang="en"]').click();
  await expect(page.locator('.app-title')).toHaveText('Destination Race');

  // 7. Complete Steps 3 to 7
  const stepsToComplete = [
    { index: 2, choiceId: 'c3_pocket' },
    { index: 3, choiceId: 'c4_sufficient' },
    { index: 4, choiceId: 'c5_scrap' },
    { index: 5, choiceId: 'c6_wear' },
    { index: 6, choiceId: 'c7_checkfold' }
  ];

  for (const s of stepsToComplete) {
    console.log(`Advancing through step ${s.index + 1}...`);
    await page.locator(`.map-node-wrapper[data-index="${s.index}"] .map-node-btn`).click();
    await expect(page.locator('#sceneOverlayModal')).toBeVisible();
    await page.locator(`.choice-card-btn[data-choice-id="${s.choiceId}"]`).click();
    await expect(page.locator('.badge-correct')).toBeVisible();
    await page.waitForTimeout(200);
    await page.locator('#btnAdvanceStep').click();
    await expect(page.locator('#sceneOverlayModal')).toBeHidden();
  }

  // 8. Verify Victory Screen
  console.log('Verifying victory screen...');
  await expect(page.locator('.card-win')).toBeVisible();
  await expect(page.locator('.champion-ribbon-tag')).toHaveText('Eco Champion Badge');
  await expect(page.locator('.stat-box.box-energy .stat-val')).toHaveText('100 / 100');
  await expect(page.locator('.stat-box.box-correct .stat-val')).toHaveText('6 / 7');

  await page.screenshot({ path: path.join(screenshotsDir, '06_victory_champion.png') });

  // 9. Verify Restart
  await page.locator('#btnPlayAgain').click();
  await expect(page.locator('.card-win')).toBeHidden();
  await expect(page.locator('#energyValueDisplay')).toHaveText('50');
  await expect(nodes.nth(0)).toHaveClass(/node-current/);

  console.log('All end-to-end tests passed!');
});
