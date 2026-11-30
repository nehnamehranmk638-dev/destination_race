import './styles/main.css';

import stepsData from './data/steps.json';
import enLocale from './locales/en.json';

import { EnergyMeter } from './engine/EnergyMeter.js';
import { StepManager } from './engine/StepManager.js';
import { SoundSystem } from './engine/SoundSystem.js';
import { ChoiceHandler } from './engine/ChoiceHandler.js';
import { BadgeManager } from './engine/BadgeManager.js';
import { ParticleSystem } from './components/ParticleSystem.js';
import { EnergyBar } from './components/EnergyBar.js';
import { BadgeBar } from './components/BadgeBar.js';
import { MapRenderer } from './components/MapRenderer.js';
import { SceneOverlay } from './components/SceneOverlay.js';
import { GateModal } from './components/GateModal.js';
import { EndGameModal } from './components/EndGameModal.js';
import { StorageManager } from './engine/StorageManager.js';

class DestinationRaceApp {
  constructor() {
    this.locale = enLocale;

    // Bound translation helper
    this.t = this.translate.bind(this);

    // Initialize Game Engine
    this.energyMeter = new EnergyMeter(50, 100, 0);
    this.stepManager = new StepManager(stepsData);
    this.badgeManager = new BadgeManager();
    this.soundSystem = new SoundSystem();
    this.particleSystem = new ParticleSystem(document.body);
    this.choiceHandler = new ChoiceHandler({
      stepManager: this.stepManager,
      energyMeter: this.energyMeter,
      soundSystem: this.soundSystem
    });

    // UI Components
    this.energyBar = null;
    this.badgeBar = null;
    this.mapRenderer = null;
    this.sceneOverlay = null;
    this.gateModal = null;
    this.endGameModal = null;
  }

  translate(keyPath, params = {}) {
    const keys = keyPath.split('.');
    
    let current = this.locale;
    for (const key of keys) {
      if (current && typeof current === 'object' && key in current) {
        current = current[key];
      } else {
        return keyPath;
      }
    }

    if (typeof current === 'string') {
      let str = current;
      for (const [k, v] of Object.entries(params)) {
        str = str.replace(`{${k}}`, v);
      }
      return str;
    }

    return current || keyPath;
  }

  init() {
    const headerContainer = document.getElementById('headerMount');
    const mapContainer = document.getElementById('mapMount');

    // Restore saved progress if available
    const saved = StorageManager.loadState();
    if (saved) {
      this.energyMeter.setEnergy(saved.energy);
      this.stepManager.restoreState({
        currentIndex: saved.currentIndex,
        unlockedIndex: saved.unlockedIndex,
        completedSteps: saved.completedSteps
      });
      this.badgeManager.restoreBadges(saved.unlockedBadges);
    }

    // Subscribe to state changes for automatic progress persistence
    this.energyMeter.subscribe((event) => {
      this.saveProgress();
      if (event.isDepleted) {
        if (this.sceneOverlay) this.sceneOverlay.close();
        if (this.gateModal) this.gateModal.close();
        this.handleGameOver();
      }
    });
    this.stepManager.subscribe(() => this.saveProgress());
    this.badgeManager.subscribe(() => this.saveProgress());

    // Create Energy Bar (Always Visible)
    this.energyBar = new EnergyBar({
      container: headerContainer,
      energyMeter: this.energyMeter,
      soundSystem: this.soundSystem,
      t: this.t,
      onRestart: () => this.restartGame()
    });
    this.energyBar.render();

    // Create Badge Tray Bar inside header mount
    const badgeMount = document.getElementById('badgeBarMount');
    if (badgeMount) {
      this.badgeBar = new BadgeBar({
        container: badgeMount,
        badgeManager: this.badgeManager,
        soundSystem: this.soundSystem
      });
      this.badgeBar.render();
    }

    // Create Gate Modal for energy gating & bonus eco-missions
    this.gateModal = new GateModal({
      soundSystem: this.soundSystem,
      onReplayLevel: (levelIndex) => this.openStepScene(levelIndex),
      onEarnBonusEnergy: (amount, targetLevelIndex) => {
        this.energyMeter.applyDelta(amount);
        this.particleSystem.showEnergyFloatingDelta(window.innerWidth / 2, window.innerHeight * 0.35, `+${amount}`);
        this.openStepScene(targetLevelIndex);
      }
    });

    // Create Map Renderer
    this.mapRenderer = new MapRenderer({
      container: mapContainer,
      stepManager: this.stepManager,
      energyMeter: this.energyMeter,
      soundSystem: this.soundSystem,
      onSelectStep: (index) => this.openStepScene(index),
      onGateLocked: (gateInfo) => this.gateModal.show(gateInfo),
      t: this.t
    });
    this.mapRenderer.render();

    // Create Scene Overlay
    this.sceneOverlay = new SceneOverlay({
      container: document.body,
      energyMeter: this.energyMeter,
      stepManager: this.stepManager,
      badgeManager: this.badgeManager,
      soundSystem: this.soundSystem,
      particleSystem: this.particleSystem,
      t: this.t,
      onStepCompleted: (nextIndex) => this.handleStepCompleted(nextIndex),
      onGameOver: () => this.handleGameOver(),
      onGameWon: () => this.handleGameWon()
    });

    // Create End Game Modal
    this.endGameModal = new EndGameModal({
      soundSystem: this.soundSystem,
      particleSystem: this.particleSystem,
      t: this.t,
      onRestart: () => this.restartGame(),
      onReplayLevel: (levelIndex) => this.openStepScene(levelIndex)
    });

    // Audio gesture init
    document.addEventListener('click', () => {
      this.soundSystem.init();
    }, { once: true });

    // Check URL parameters for reviewer deep-linking
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const openStep = urlParams.get('openStep');
      if (openStep !== null) {
        const stepIdx = parseInt(openStep, 10);
        setTimeout(() => this.openStepScene(stepIdx), 50);
      }

      const state = urlParams.get('state');
      if (state === 'win') {
        setTimeout(() => this.handleGameWon(), 50);
      } else if (state === 'depleted') {
        setTimeout(() => this.handleGameOver(), 50);
      }
    } catch (e) {
      console.warn('URL param error:', e);
    }
  }

  openStepScene(index) {
    const step = this.stepManager.getStep(index);
    if (!step) return;

    this.sceneOverlay.open(step);
  }

  handleStepCompleted(nextIndex) {
    this.soundSystem.playUnlock();
    this.mapRenderer.updateState('happy');

    // Return mascot avatar to neutral after brief cheer
    setTimeout(() => {
      this.mapRenderer.updateState('neutral');
    }, 1200);
  }

  handleGameOver() {
    this.endGameModal.showDepleted(this.stepManager.getStats());
  }

  handleGameWon() {
    this.endGameModal.showWin(this.stepManager.getStats(), this.energyMeter.getEnergy(), this.badgeManager);
  }

  saveProgress() {
    if (this.isRestarting) return;
    StorageManager.saveState({
      energy: this.energyMeter.getEnergy(),
      currentIndex: this.stepManager.getCurrentIndex(),
      unlockedIndex: this.stepManager.getUnlockedIndex(),
      completedSteps: this.stepManager.completedSteps,
      unlockedBadges: this.badgeManager.unlockedBadges
    });
  }

  restartGame() {
    this.isRestarting = true;
    this.energyMeter.reset();
    this.stepManager.reset();
    this.badgeManager.reset();
    this.isRestarting = false;
    StorageManager.clearState();
    if (this.badgeBar) this.badgeBar.update();
    if (this.sceneOverlay) this.sceneOverlay.close();
    if (this.gateModal) this.gateModal.close();
    if (this.endGameModal) this.endGameModal.close();
    this.mapRenderer.updateState('neutral');
  }
}

// Bootstrap once DOM is ready
window.addEventListener('DOMContentLoaded', () => {
  const app = new DestinationRaceApp();
  app.init();
  window.__destinationRace = app;
  window.game = app;
});
