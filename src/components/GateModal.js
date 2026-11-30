import { getMascotSvg } from '../assets/mascot.js';
import { GateManager } from '../engine/GateManager.js';
import { getSvgIcon } from '../assets/svgIcons.js';

export class GateModal {
  constructor({ soundSystem, onReplayLevel, onEarnBonusEnergy }) {
    this.soundSystem = soundSystem;
    this.onReplayLevel = onReplayLevel;
    this.onEarnBonusEnergy = onEarnBonusEnergy;
    this.modalEl = null;
    this.bonusActive = false;
  }

  show({ levelIndex, requiredEnergy, currentEnergy, deficit, completedSteps = [] }) {
    this.soundSystem.playGateLocked();
    this.close();

    const modal = document.createElement('div');
    modal.className = 'gate-modal-backdrop gate-opening';
    modal.id = 'gateLockModal';

    modal.innerHTML = `
      <div class="gate-modal-card" role="dialog" aria-modal="true">
        
        <!-- Animated Gate Graphics -->
        <div class="locked-gate-header">
          <div class="gate-bars-graphic">
            <span class="gate-bar bar-1"></span>
            <span class="gate-bar bar-2"></span>
            <span class="gate-bar bar-3"></span>
            <div class="giant-padlock-icon" id="gatePadlock">
              ${getSvgIcon('lock', { size: 48 })}
            </div>
          </div>
          <div class="mascot-gate-concerned">
            ${getMascotSvg('sad', { size: 100 })}
          </div>
        </div>

        <div class="gate-modal-body">
          <h3 class="gate-title">Energy Checkpoint Locked</h3>
          <p class="gate-subhead">
            This checkpoint requires <strong>${requiredEnergy}⚡ Energy</strong>, but you currently have <strong>${currentEnergy}⚡</strong> (Need +${deficit}⚡).
          </p>

          <!-- Recovery Options Container -->
          <div class="gate-recovery-options" id="gateRecoveryOptions">
            
            <!-- Quick Bonus Eco-Mission Button -->
            <div class="recovery-option-card option-bonus">
              <div class="option-header">
                <span class="opt-icon-wrap">${getSvgIcon('bolt', { size: 24 })}</span>
                <div class="opt-text">
                  <strong>Play Bonus Eco-Mission!</strong>
                  <span>Catch 3 dripping water droplets to earn instant +3⚡!</span>
                </div>
              </div>
              <button type="button" class="btn-play-bonus" id="btnStartBonusMission">
                Start Eco-Mission (+3⚡)
              </button>
            </div>

            <!-- Replay Option -->
            ${completedSteps.length > 0 ? `
              <div class="recovery-option-card option-replay">
                <div class="option-header">
                  <span class="opt-icon-wrap">${getSvgIcon('restart', { size: 24 })}</span>
                  <div class="opt-text">
                    <strong>Replay a Previous Level</strong>
                    <span>Practice and earn bonus mastery energy!</span>
                  </div>
                </div>
                <div class="replay-level-pills">
                  ${completedSteps.map((step, idx) => `
                    <button type="button" class="btn-replay-pill" data-level-idx="${idx}">
                      Level ${idx + 1}
                    </button>
                  `).join('')}
                </div>
              </div>
            ` : ''}

          </div>

          <!-- Interactive Bonus Mission Stage (Hidden initially) -->
          <div class="bonus-mission-stage" id="bonusMissionStage" style="display: none;">
            <div class="bonus-stage-banner">
              <strong>Tap all 3 water drops to seal the leaks!</strong>
              <span id="bonusProgressTxt">Tapped: 0/3</span>
            </div>
            <div class="bonus-tap-arena" id="bonusTapArena">
              <!-- Animated drops will be injected here -->
            </div>
          </div>

          <div class="gate-actions-footer">
            <button type="button" class="btn-gate-close" id="btnCloseGateModal">
              Back to Map
            </button>
          </div>

        </div>

      </div>
    `;

    document.body.appendChild(modal);
    this.modalEl = modal;

    this.attachEvents({ levelIndex });
  }

  attachEvents({ levelIndex }) {
    const closeBtn = this.modalEl.querySelector('#btnCloseGateModal');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        this.soundSystem.playClick();
        this.close();
      });
    }

    const startBonusBtn = this.modalEl.querySelector('#btnStartBonusMission');
    if (startBonusBtn) {
      startBonusBtn.addEventListener('click', () => this.runBonusMission(levelIndex));
    }

    const replayBtns = this.modalEl.querySelectorAll('.btn-replay-pill');
    replayBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.levelIdx, 10);
        this.soundSystem.playClick();
        this.close();
        if (this.onReplayLevel) this.onReplayLevel(idx);
      });
    });
  }

  runBonusMission(targetLevelIndex) {
    this.soundSystem.playClick();
    const options = this.modalEl.querySelector('#gateRecoveryOptions');
    const stage = this.modalEl.querySelector('#bonusMissionStage');
    const arena = this.modalEl.querySelector('#bonusTapArena');
    const progressTxt = this.modalEl.querySelector('#bonusProgressTxt');

    if (options) options.style.display = 'none';
    if (stage) stage.style.display = 'block';

    let tapped = 0;
    const targetCount = 3;

    // Create 3 floating dripping droplets in the arena
    for (let i = 0; i < targetCount; i++) {
      const drop = document.createElement('div');
      drop.className = 'interactive-bonus-drop';
      drop.innerHTML = getSvgIcon('water_saver', { size: 36 });
      drop.style.left = `${20 + i * 30}%`;
      drop.style.top = `${30 + (i % 2) * 20}%`;

      drop.addEventListener('click', () => {
        if (drop.classList.contains('drop-popped')) return;
        drop.classList.add('drop-popped');
        this.soundSystem.playClick();
        tapped++;
        if (progressTxt) progressTxt.textContent = `Tapped: ${tapped}/3`;

        // Fly away
        drop.style.transform = 'scale(1.4)';
        drop.style.opacity = '0';
        setTimeout(() => drop.remove(), 300);

        if (tapped >= targetCount) {
          // Mission Accomplished!
          this.soundSystem.playPositive();
          this.soundSystem.playUnlock();

          if (progressTxt) progressTxt.innerHTML = 'Super! Earned +3⚡ Energy!';

          // Unlock padlock animation
          const padlock = this.modalEl.querySelector('#gatePadlock');
          if (padlock) padlock.innerHTML = getSvgIcon('unlock', { size: 48 });

          setTimeout(() => {
            this.close();
            if (this.onEarnBonusEnergy) {
              this.onEarnBonusEnergy(3, targetLevelIndex);
            }
          }, 900);
        }
      });

      arena.appendChild(drop);
    }
  }

  close() {
    if (this.modalEl) {
      this.modalEl.remove();
      this.modalEl = null;
    }
  }
}
