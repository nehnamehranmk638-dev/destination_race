import { test, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import { EnergyMeter } from '../src/engine/EnergyMeter.js';
import { StepManager } from '../src/engine/StepManager.js';
import { ChoiceHandler } from '../src/engine/ChoiceHandler.js';
import { BadgeManager, BADGE_DEFINITIONS } from '../src/engine/BadgeManager.js';
import { GateManager } from '../src/engine/GateManager.js';

// Read JSON files
const stepsData = JSON.parse(fs.readFileSync(path.resolve('src/data/steps.json'), 'utf8'));
const enLocale = JSON.parse(fs.readFileSync(path.resolve('src/locales/en.json'), 'utf8'));

describe('Destination Race - Content & Localization Integrity', () => {
  it('should have exactly 7 steps with proper sequential chaining', () => {
    assert.equal(stepsData.length, 7, 'Must have exactly 7 steps');

    for (let i = 0; i < stepsData.length; i++) {
      const step = stepsData[i];
      assert.ok(step.id, `Step at index ${i} must have an id`);
      assert.ok(step.sceneAsset, `Step at index ${i} must have a sceneAsset`);
      assert.ok(step.badgeId, `Step at index ${i} must have a badgeId`);
      assert.equal(step.choices.length, 2, `Step ${step.id} must have exactly 2 choices`);

      // Verify choices have one correct and one incorrect
      const correctChoices = step.choices.filter(c => c.isCorrect);
      const wrongChoices = step.choices.filter(c => !c.isCorrect);
      assert.equal(correctChoices.length, 1, `Step ${step.id} must have 1 correct choice`);
      assert.equal(wrongChoices.length, 1, `Step ${step.id} must have 1 wrong choice`);

      assert.equal(correctChoices[0].energyDelta, 8, 'Correct choice must add +8 energy');
      assert.equal(wrongChoices[0].energyDelta, -10, 'Wrong choice must deduct -10 energy');

      if (i < stepsData.length - 1) {
        assert.equal(step.nextStepId, stepsData[i + 1].id, `Step ${step.id} must link to ${stepsData[i + 1].id}`);
      } else {
        assert.equal(step.nextStepId, null, 'Final step nextStepId must be null');
      }
    }
  });

  it('should ensure all localization keys exist in en.json', () => {
    function resolveKey(obj, keyPath) {
      const parts = keyPath.split('.');
      let curr = obj;
      for (const p of parts) {
        if (!curr || typeof curr !== 'object' || !(p in curr)) return null;
        curr = curr[p];
      }
      return curr;
    }

    stepsData.forEach(step => {
      // Check title, location, dialogue, question, hint
      assert.ok(resolveKey(enLocale, step.titleKey), `Missing en key: ${step.titleKey}`);
      assert.ok(resolveKey(enLocale, step.locationKey), `Missing en key: ${step.locationKey}`);
      assert.ok(resolveKey(enLocale, step.dialogueKey), `Missing en key: ${step.dialogueKey}`);
      assert.ok(resolveKey(enLocale, step.questionKey), `Missing en key: ${step.questionKey}`);
      assert.ok(resolveKey(enLocale, step.hintKey), `Missing en key: ${step.hintKey}`);

      // Check choices
      step.choices.forEach(c => {
        assert.ok(resolveKey(enLocale, c.labelKey), `Missing en key: ${c.labelKey}`);
        assert.ok(resolveKey(enLocale, c.descKey), `Missing en key: ${c.descKey}`);
        assert.ok(resolveKey(enLocale, c.feedbackKey), `Missing en key: ${c.feedbackKey}`);
      });
    });
  });
});

describe('Destination Race - EnergyMeter', () => {
  it('starts at 50, caps at 100, drops to 0, and notifies listeners', () => {
    const meter = new EnergyMeter(50, 100, 0);
    assert.equal(meter.getEnergy(), 50);
    assert.equal(meter.getPercentage(), 50);

    let lastEvent = null;
    meter.subscribe(ev => { lastEvent = ev; });

    // Add +5
    const res1 = meter.applyDelta(5);
    assert.equal(meter.getEnergy(), 55);
    assert.equal(res1.current, 55);
    assert.equal(res1.delta, 5);
    assert.equal(lastEvent.current, 55);

    // Subtract -1
    meter.applyDelta(-1);
    assert.equal(meter.getEnergy(), 54);

    // Test max cap
    meter.applyDelta(100);
    assert.equal(meter.getEnergy(), 100);
    assert.ok(meter.isMax());

    // Test min floor and depletion
    meter.applyDelta(-150);
    assert.equal(meter.getEnergy(), 0);
    assert.ok(meter.isDepleted());

    // Reset
    meter.reset();
    assert.equal(meter.getEnergy(), 50);
    assert.equal(meter.isDepleted(), false);
  });
});

describe('Destination Race - BadgeManager & GateManager', () => {
  it('unlocks badges, tracks progress, and checks energy gate thresholds', () => {
    const badgeManager = new BadgeManager();
    assert.equal(badgeManager.getUnlockedBadges().length, 0);
    assert.equal(badgeManager.isAllBadgesUnlocked(), false);

    // Unlock water saver
    const b1 = badgeManager.unlockBadge('water_saver');
    assert.ok(b1);
    assert.equal(b1.title, 'Water Saver');
    assert.equal(badgeManager.hasBadge('water_saver'), true);
    assert.equal(badgeManager.getUnlockedBadges().length, 1);

    // Unlock all badges
    BADGE_DEFINITIONS.forEach(b => badgeManager.unlockBadge(b.id));
    assert.equal(badgeManager.isAllBadgesUnlocked(), true);

    // GateManager threshold checks
    const gateCheck1 = GateManager.checkGate(0, 50); // Level 1 requires 50
    assert.equal(gateCheck1.isLocked, false);

    const gateCheck2 = GateManager.checkGate(1, 50); // Level 2 requires 52
    assert.equal(gateCheck2.isLocked, true);
    assert.equal(gateCheck2.deficit, 2);

    const gateCheck3 = GateManager.checkGate(1, 55); // Has 55 >= 52
    assert.equal(gateCheck3.isLocked, false);
  });
});

describe('Destination Race - StepManager & ChoiceHandler', () => {
  it('navigates through steps, handles choices, and tracks stats', () => {
    const energyMeter = new EnergyMeter(50, 100, 0);
    const stepManager = new StepManager(stepsData);
    const mockSound = {
      playPositive: () => {},
      playNegative: () => {},
      playClick: () => {},
      playUnlock: () => {},
      playWin: () => {},
      playDepleted: () => {}
    };

    const handler = new ChoiceHandler({
      stepManager,
      energyMeter,
      soundSystem: mockSound
    });

    // Initial state: Step 0 is current, step 1-6 are locked
    assert.equal(stepManager.getCurrentIndex(), 0);
    assert.equal(stepManager.getStepStatus(0), 'current');
    assert.equal(stepManager.getStepStatus(1), 'locked');

    // Make correct choice on step 1 (turn off tap: c1_off)
    const res1 = handler.processChoice('step_1', 'c1_off');
    handler.finishEvaluation();

    assert.equal(res1.isCorrect, true);
    assert.equal(res1.energyDelta, 8);
    assert.equal(res1.currentEnergy, 58);
    assert.equal(energyMeter.getEnergy(), 58);

    // Advance to step 2
    const adv1 = stepManager.advanceToNextStep();
    assert.equal(adv1.isFinished, false);
    assert.equal(stepManager.getCurrentIndex(), 1);
    assert.equal(stepManager.getStepStatus(0), 'completed');
    assert.equal(stepManager.getStepStatus(1), 'current');

    // Make wrong choice on step 2 (throw in open compound: c2_compound)
    const res2 = handler.processChoice('step_2', 'c2_compound');
    handler.finishEvaluation();

    assert.equal(res2.isCorrect, false);
    assert.equal(res2.energyDelta, -10);
    assert.equal(res2.currentEnergy, 48);
    assert.equal(res2.stumbleDelayMs, 1500);

    // Verify stats
    const stats = stepManager.getStats();
    assert.equal(stats.total, 7);
    assert.equal(stats.completed, 2);
    assert.equal(stats.correctCount, 1);
    assert.equal(stats.wrongCount, 1);
  });
});
