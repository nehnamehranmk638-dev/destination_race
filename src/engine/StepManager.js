/**
 * StepManager - Manages the progression of the 7-step day journey
 * Completely isolated from rendering.
 */
export class StepManager {
  constructor(stepsData = []) {
    this.steps = stepsData;
    this.currentIndex = 0;
    this.unlockedIndex = 0;
    this.completedSteps = new Map(); // stepId -> { choiceId, isCorrect, energyDelta }
    this.listeners = new Set();
  }

  getTotalSteps() {
    return this.steps.length;
  }

  getCurrentStep() {
    return this.steps[this.currentIndex] || null;
  }

  getCurrentIndex() {
    return this.currentIndex;
  }

  getUnlockedIndex() {
    return this.unlockedIndex;
  }

  getStep(indexOrId) {
    if (typeof indexOrId === 'number') {
      return this.steps[indexOrId] || null;
    }
    return this.steps.find(s => s.id === indexOrId) || null;
  }

  getStepStatus(index) {
    const step = this.steps[index];
    if (!step) return 'locked';
    if (this.completedSteps.has(step.id)) {
      return 'completed';
    }
    if (index === this.unlockedIndex) {
      return 'current';
    }
    if (index < this.unlockedIndex) {
      return 'unlocked';
    }
    return 'locked';
  }

  canOpenStep(index) {
    // Current step can be played, and completed steps can be replayed!
    return index <= this.unlockedIndex;
  }

  setCurrentIndex(index) {
    if (index >= 0 && index < this.steps.length && index <= this.unlockedIndex) {
      this.currentIndex = index;
      this.notify({ type: 'step_change', index, step: this.getCurrentStep() });
    }
  }

  recordChoice(stepId, choiceId, isCorrect, energyDelta) {
    this.completedSteps.set(stepId, {
      choiceId,
      isCorrect,
      energyDelta,
      timestamp: Date.now()
    });

    this.notify({
      type: 'choice_recorded',
      stepId,
      choiceId,
      isCorrect,
      completedCount: this.completedSteps.size
    });
  }

  advanceToNextStep() {
    const nextIdx = this.currentIndex + 1;
    if (nextIdx < this.steps.length) {
      this.unlockedIndex = Math.max(this.unlockedIndex, nextIdx);
      this.currentIndex = nextIdx;
      this.notify({
        type: 'advanced',
        currentIndex: this.currentIndex,
        unlockedIndex: this.unlockedIndex,
        isFinished: false
      });
      return { isFinished: false, nextIndex: nextIdx };
    } else {
      this.notify({
        type: 'journey_complete',
        totalSteps: this.steps.length,
        isFinished: true
      });
      return { isFinished: true, nextIndex: null };
    }
  }

  isDayFinished() {
    return this.completedSteps.size >= this.steps.length;
  }

  getStats() {
    let correctCount = 0;
    let wrongCount = 0;
    this.completedSteps.forEach(result => {
      if (result.isCorrect) correctCount++;
      else wrongCount++;
    });

    return {
      total: this.steps.length,
      completed: this.completedSteps.size,
      correctCount,
      wrongCount,
      isPerfect: correctCount === this.steps.length
    };
  }

  reset() {
    this.currentIndex = 0;
    this.unlockedIndex = 0;
    this.completedSteps.clear();
    this.notify({
      type: 'reset',
      currentIndex: 0,
      unlockedIndex: 0
    });
  }

  restoreState({ currentIndex = 0, unlockedIndex = 0, completedSteps = new Map() } = {}) {
    this.currentIndex = currentIndex;
    this.unlockedIndex = unlockedIndex;
    this.completedSteps = completedSteps instanceof Map ? completedSteps : new Map(completedSteps);
    this.notify({
      type: 'restored',
      currentIndex: this.currentIndex,
      unlockedIndex: this.unlockedIndex
    });
  }

  subscribe(callback) {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }

  notify(event) {
    for (const listener of this.listeners) {
      try {
        listener(event);
      } catch (err) {
        console.error('Error in StepManager subscriber:', err);
      }
    }
  }
}
