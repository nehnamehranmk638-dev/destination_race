import { SaveWaterScene } from '../scenes/SaveWaterScene.js';
import { FoodSortingScene } from '../scenes/FoodSortingScene.js';
import { WrapperRescueScene } from '../scenes/WrapperRescueScene.js';
import { SmartLunchScene } from '../scenes/SmartLunchScene.js';
import { PaperSaverScene } from '../scenes/PaperSaverScene.js';
import { FashionReuseScene } from '../scenes/FashionReuseScene.js';
import { SwapShopScene } from '../scenes/SwapShopScene.js';

export class SceneOverlay {
  constructor({ container, energyMeter, stepManager, badgeManager, soundSystem, particleSystem, t, onStepCompleted, onGameOver, onGameWon }) {
    this.container = container;
    this.energyMeter = energyMeter;
    this.stepManager = stepManager;
    this.badgeManager = badgeManager;
    this.soundSystem = soundSystem;
    this.particleSystem = particleSystem;
    this.t = t;
    this.onStepCompleted = onStepCompleted;
    this.onGameOver = onGameOver;
    this.onGameWon = onGameWon;

    this.currentStep = null;
    this.overlayElement = null;
    this.activeSceneInstance = null;
  }

  open(step) {
    this.currentStep = step;
    this.renderModalShell(step);
  }

  close() {
    if (this.activeSceneInstance && typeof this.activeSceneInstance.destroy === 'function') {
      this.activeSceneInstance.destroy();
      this.activeSceneInstance = null;
    }
    if (this.overlayElement) {
      this.overlayElement.classList.add('scene-overlay-closing');
      setTimeout(() => {
        if (this.overlayElement && this.overlayElement.parentNode) {
          this.overlayElement.parentNode.removeChild(this.overlayElement);
        }
        this.overlayElement = null;
      }, 250);
    }
  }

  renderModalShell(step) {
    const existing = document.getElementById('sceneOverlayModal');
    if (existing) existing.remove();

    const stepIndex = this.stepManager.steps.findIndex(s => s.id === step.id);
    const stepNumber = stepIndex + 1;
    const totalSteps = this.stepManager.getTotalSteps();
    const title = this.t(step.titleKey);
    const location = this.t(step.locationKey);

    const overlay = document.createElement('div');
    overlay.id = 'sceneOverlayModal';
    overlay.className = 'scene-overlay-backdrop scene-overlay-opening';

    overlay.innerHTML = `
      <div class="scene-modal-card animated-adventure-modal" role="dialog" aria-modal="true" aria-labelledby="sceneModalTitle">
        
        <!-- Header -->
        <header class="scene-modal-header">
          <div class="scene-step-pill">
            <span class="step-badge">${stepNumber}/${totalSteps}</span>
            <span class="step-location-txt">${location}</span>
          </div>

          <h2 id="sceneModalTitle" class="scene-modal-title">${title}</h2>

          <button type="button" class="scene-close-btn" id="sceneCloseBtn" aria-label="Close scene">
            <svg viewBox="0 0 24 24" width="20" height="20">
              <path d="M 6 6 L 18 18 M 18 6 L 6 18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
            </svg>
          </button>
        </header>

        <!-- Dynamic Animated Scene Mount Area -->
        <div class="scene-animated-canvas-mount" id="sceneCanvasMount"></div>

      </div>
    `;

    document.body.appendChild(overlay);
    this.overlayElement = overlay;

    // Attach close button
    const closeBtn = overlay.querySelector('#sceneCloseBtn');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        this.soundSystem.playClick();
        this.close();
      });
    }

    // Mount corresponding interactive scene
    const mountContainer = overlay.querySelector('#sceneCanvasMount');
    this.mountSceneComponent(stepIndex, step, mountContainer);
  }

  mountSceneComponent(stepIndex, step, mountContainer) {
    const callbacks = {
      container: mountContainer,
      soundSystem: this.soundSystem,
      onActionSuccess: (points = 8, badgeId) => {
        // Points & Badge
        const res = this.energyMeter.applyDelta(points);
        if (badgeId) {
          this.badgeManager.unlockBadge(badgeId);
        }
        this.stepManager.recordChoice(step.id, 'interactive_action', true, points);

        // Particle confetti & floating pill
        this.particleSystem.createConfetti(window.innerWidth / 2, window.innerHeight * 0.4, 30);
        this.particleSystem.showEnergyFloatingDelta(window.innerWidth / 2, window.innerHeight * 0.35, `+${points}`);
      },
      onActionMistake: (penalty = -10) => {
        this.energyMeter.applyDelta(penalty);
        this.particleSystem.triggerScreenWobble(this.overlayElement?.querySelector('.scene-modal-card'));
        this.particleSystem.showEnergyFloatingDelta(window.innerWidth / 2, window.innerHeight * 0.35, `${penalty}`);

        if (this.energyMeter.isDepleted()) {
          this.close();
          if (this.onGameOver) this.onGameOver();
        }
      },
      onComplete: () => {
        this.handleSceneCompleted();
      }
    };

    switch (stepIndex) {
      case 0:
        this.activeSceneInstance = new SaveWaterScene(callbacks);
        break;
      case 1:
        this.activeSceneInstance = new FoodSortingScene(callbacks);
        break;
      case 2:
        this.activeSceneInstance = new WrapperRescueScene(callbacks);
        break;
      case 3:
        this.activeSceneInstance = new SmartLunchScene(callbacks);
        break;
      case 4:
        this.activeSceneInstance = new PaperSaverScene(callbacks);
        break;
      case 5:
        this.activeSceneInstance = new FashionReuseScene(callbacks);
        break;
      case 6:
        this.activeSceneInstance = new SwapShopScene(callbacks);
        break;
      default:
        mountContainer.innerHTML = `<div>Scene ${stepIndex + 1}</div>`;
        return;
    }

    this.activeSceneInstance.mount();
  }

  handleSceneCompleted() {
    this.close();

    if (this.energyMeter.isDepleted()) {
      if (this.onGameOver) this.onGameOver();
      return;
    }

    const { isFinished, nextIndex } = this.stepManager.advanceToNextStep();

    if (isFinished) {
      if (this.onGameWon) this.onGameWon();
    } else {
      if (this.onStepCompleted) {
        this.onStepCompleted(nextIndex);
      }
    }
  }

  updateLocalization(t) {
    this.t = t;
  }
}
