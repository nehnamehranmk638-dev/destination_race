import { getMascotSvg } from '../assets/mascot.js';

export class SaveWaterScene {
  constructor({ container, soundSystem, onActionSuccess, onActionMistake, onComplete }) {
    this.container = container;
    this.soundSystem = soundSystem;
    this.onActionSuccess = onActionSuccess;
    this.onActionMistake = onActionMistake;
    this.onComplete = onComplete;

    this.isWaterOff = false;
    this.wastedLiters = 0;
    this.waterTimer = null;
    this.hasMadeMistake = false;
  }

  mount() {
    this.container.innerHTML = `
      <div class="interactive-scene scene-water-challenge">
        <!-- Scene Ambient Atmosphere -->
        <div class="scene-header-prompt">
          <span class="prompt-badge">Level 1 • Save Water</span>
          <h3 class="scene-instruction">Turn off the running tap while brushing!</h3>
        </div>

        <div class="interactive-stage stage-bathroom">
          <!-- Mirror & Tile Scenery -->
          <div class="bathroom-wall">
            <div class="bathroom-mirror">
              <div class="mirror-glare"></div>
            </div>
          </div>

          <!-- Counter and Sink Area -->
          <div class="sink-counter-area">
            
            <!-- Character Kiran brushing teeth -->
            <div class="kiran-brushing-box" id="kiranBrushingBox">
              <div class="kiran-mascot-wrapper">
                ${getMascotSvg('neutral', { size: 140, className: 'mascot-brushing' })}
              </div>
              <!-- Toothbrush in hand moving -->
              <div class="animated-toothbrush" id="animatedToothbrush">
                <div class="toothbrush-handle"></div>
                <div class="toothbrush-head"></div>
                <div class="toothpaste-foam"></div>
              </div>
              <div class="character-speech-bubble" id="kiranSpeech">
                "Brush, brush, brush..."
              </div>
            </div>

            <!-- Faucet and Sink Basin -->
            <div class="sink-faucet-composite">
              <!-- Water Faucet Body -->
              <div class="faucet-pipe-neck"></div>

              <!-- Interactive Rotating Tap Handle -->
              <div class="interactive-tap-handle" id="tapHandleBtn" role="button" tabindex="0" title="Click or drag to turn off tap">
                <div class="handle-arrow-indicator">Turn Off!</div>
                <div class="handle-knob" id="handleKnob">
                  <div class="knob-wing wing-left"></div>
                  <div class="knob-center"></div>
                  <div class="knob-wing wing-right"></div>
                </div>
              </div>

              <!-- Animated Running Water Stream -->
              <div class="flowing-water-stream" id="waterStream">
                <div class="water-column"></div>
                <div class="water-ripples"></div>
                <div class="water-splash-dots">
                  <span></span><span></span><span></span>
                </div>
              </div>

              <!-- Sink Basin -->
              <div class="sink-basin">
                <div class="sink-drain"></div>
                <div class="water-accumulation" id="waterAccumulation"></div>
              </div>

              <!-- Soap dish -->
              <div class="counter-soap-dish">
                <div class="soap-bar"></div>
              </div>
            </div>

          </div>

          <!-- Live Water Waste Gauge -->
          <div class="live-metric-card" id="waterMetricCard">
            <span class="metric-icon">💧</span>
            <span class="metric-label">Water Wasted:</span>
            <strong class="metric-value" id="litersCountDisplay">0 L</strong>
          </div>

          <!-- Action Warning Banner (If ignored) -->
          <div class="scene-alert-banner alert-warning" id="waterAlertBanner" style="display: none;">
            ⚠️ Oops! You're wasting clean drinking water. Tap the handle to turn it off!
          </div>

          <!-- Success Celebration Banner -->
          <div class="scene-alert-banner alert-success" id="waterSuccessBanner" style="display: none;">
            ✨ Tap turned off! You saved 15 liters of drinking water! (+5⚡)
          </div>

          <!-- Next Button -->
          <div class="scene-complete-actions" id="completeActions" style="display: none;">
            <button type="button" class="btn-scene-next" id="btnNextLevel">
              <span>Next Destination</span>
              <span class="btn-arrow">→</span>
            </button>
          </div>
        </div>
      </div>
    `;

    this.attachEvents();
    this.startWaterFlow();
  }

  attachEvents() {
    const tapHandle = this.container.querySelector('#tapHandleBtn');
    if (tapHandle) {
      tapHandle.addEventListener('click', () => this.turnOffTap());
      tapHandle.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') this.turnOffTap();
      });
    }

    const nextBtn = this.container.querySelector('#btnNextLevel');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        this.soundSystem.playClick();
        if (this.onComplete) this.onComplete();
      });
    }
  }

  startWaterFlow() {
    this.waterTimer = setInterval(() => {
      if (this.isWaterOff) return;
      this.wastedLiters += 1;
      const countEl = this.container.querySelector('#litersCountDisplay');
      if (countEl) countEl.textContent = `${this.wastedLiters} L`;

      // Trigger warning if ignored
      if (this.wastedLiters >= 3 && !this.hasMadeMistake) {
        this.hasMadeMistake = true;
        const banner = this.container.querySelector('#waterAlertBanner');
        if (banner) banner.style.display = 'block';
        const speech = this.container.querySelector('#kiranSpeech');
        if (speech) speech.innerHTML = "Hey, the tap is running!";
        this.soundSystem.playNegative();
        if (this.onActionMistake) this.onActionMistake(-10);
      }
    }, 1000);
  }

  turnOffTap() {
    if (this.isWaterOff) return;
    this.isWaterOff = true;
    clearInterval(this.waterTimer);

    // Audio SFX
    this.soundSystem.playTapTurn();
    setTimeout(() => this.soundSystem.playWaterStop(), 120);

    // Rotate handle animation
    const knob = this.container.querySelector('#handleKnob');
    if (knob) knob.classList.add('knob-turned-off');

    // Remove water flow
    const stream = this.container.querySelector('#waterStream');
    if (stream) stream.classList.add('stream-shutoff');

    // Hide arrow
    const arrow = this.container.querySelector('.handle-arrow-indicator');
    if (arrow) arrow.style.display = 'none';

    // Hide warning banner
    const warnBanner = this.container.querySelector('#waterAlertBanner');
    if (warnBanner) warnBanner.style.display = 'none';

    // Show victory reaction
    const speech = this.container.querySelector('#kiranSpeech');
    if (speech) speech.innerHTML = "Awesome! Tap is closed!";

    const kiranBox = this.container.querySelector('.kiran-mascot-wrapper');
    if (kiranBox) {
      kiranBox.innerHTML = getMascotSvg('happy', { size: 140, className: 'mascot-brushing' });
    }

    // Success banner
    const successBanner = this.container.querySelector('#waterSuccessBanner');
    if (successBanner) successBanner.style.display = 'flex';

    // Complete actions button
    const actions = this.container.querySelector('#completeActions');
    if (actions) actions.style.display = 'flex';

    // Points reward
    this.soundSystem.playPositive();
    if (this.onActionSuccess) {
      this.onActionSuccess(8, 'water_saver');
    }
  }

  destroy() {
    if (this.waterTimer) {
      clearInterval(this.waterTimer);
    }
  }
}
