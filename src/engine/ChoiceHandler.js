/**
 * ChoiceHandler - Coordinates choice evaluation, energy updates, sounds,
 * and stumble/cheer timings between StepManager and EnergyMeter.
 */
export class ChoiceHandler {
  constructor({ stepManager, energyMeter, soundSystem }) {
    this.stepManager = stepManager;
    this.energyMeter = energyMeter;
    this.soundSystem = soundSystem;
    this.isEvaluating = false;
  }

  processChoice(stepId, choiceId) {
    if (this.isEvaluating) return null;

    const step = this.stepManager.getStep(stepId);
    if (!step) {
      console.error(`Step not found: ${stepId}`);
      return null;
    }

    const choice = step.choices.find(c => c.id === choiceId);
    if (!choice) {
      console.error(`Choice not found: ${choiceId} in step ${stepId}`);
      return null;
    }

    this.isEvaluating = true;

    // Apply energy delta
    const energyResult = this.energyMeter.applyDelta(choice.energyDelta);

    // Play appropriate audio cue
    if (choice.isCorrect) {
      this.soundSystem.playPositive();
    } else {
      this.soundSystem.playNegative();
    }

    // Record choice in step manager
    this.stepManager.recordChoice(step.id, choice.id, choice.isCorrect, choice.energyDelta);

    const isDepleted = this.energyMeter.isDepleted();
    const isLastStep = step.nextStepId === null;
    const isDayFinished = isLastStep && !isDepleted;

    const result = {
      stepId: step.id,
      choiceId: choice.id,
      isCorrect: choice.isCorrect,
      energyDelta: choice.energyDelta,
      currentEnergy: energyResult.current,
      feedbackKey: choice.feedbackKey,
      mascotMood: choice.mascotMood,
      isDepleted,
      isDayFinished,
      stumbleDelayMs: choice.isCorrect ? 0 : 1500
    };

    return result;
  }

  finishEvaluation() {
    this.isEvaluating = false;
  }
}
