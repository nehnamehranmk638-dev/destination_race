import { getSvgIcon } from '../assets/svgIcons.js';

export class EnergyBar {
  constructor({ container, energyMeter, soundSystem, t, onRestart }) {
    this.container = container;
    this.energyMeter = energyMeter;
    this.soundSystem = soundSystem;
    this.t = t;
    this.onRestart = onRestart;
    this.barElement = null;

    // Subscribe to energy changes
    this.unsubscribe = this.energyMeter.subscribe((event) => this.update(event));
  }

  render() {
    const energy = this.energyMeter.getEnergy();
    const percentage = this.energyMeter.getPercentage();
    const isMuted = this.soundSystem.isMuted();
    const isBgmMuted = this.soundSystem.isBgmMuted();

    this.container.innerHTML = `
      <header class="app-top-header" role="banner">
        
        <!-- Left: Logo & Campaign Badge -->
        <div class="header-branding">
          <div class="app-logo-badge">
            <span class="logo-icon-svg-wrap">${getSvgIcon('sprout', { size: 28 })}</span>
            <div class="logo-texts">
              <h1 class="app-title">${this.t('app.title')}</h1>
              <span class="campaign-pill">Become an Eco Hero!</span>
            </div>
          </div>
        </div>

        <!-- Center: Always Visible Energy Meter -->
        <div class="header-energy-meter" id="headerEnergyMeter" role="status" aria-label="Energy status">
          <div class="energy-info-row">
            <div class="energy-label-group">
              <span class="energy-icon-bolt">${getSvgIcon('bolt', { size: 16 })}</span>
              <span class="energy-title">${this.t('app.energy')}:</span>
              <strong class="energy-val-display" id="energyValueDisplay">${energy}</strong>
              <span class="energy-max-txt">/ 100</span>
            </div>
            <div class="energy-status-badge" id="energyStatusBadge">
              ${this.getStatusBadgeText(energy)}
            </div>
          </div>

          <div class="energy-track-bar">
            <div class="energy-fill-progress ${this.getFillColorClass(energy)}" 
                 id="energyFillProgress" 
                 style="width: ${percentage}%;">
              <span class="energy-fill-glow"></span>
            </div>
          </div>
        </div>

        <!-- Right: Utility Controls (Music, Sound, Restart) -->
        <div class="header-actions">
          
          <!-- Background Music Toggle -->
          <button type="button" 
                  class="btn-util-icon ${isBgmMuted ? 'btn-bgm-muted' : ''}" 
                  id="btnBgmToggle" 
                  aria-label="${isBgmMuted ? 'Turn Music On' : 'Turn Music Off'}"
                  title="${isBgmMuted ? 'Background Music: Off' : 'Background Music: On'}">
            <span class="bgm-icon-wrap">${getSvgIcon(isBgmMuted ? 'music_off' : 'music_on', { size: 18 })}</span>
          </button>

          <!-- Sound SFX Mute Toggle -->
          <button type="button" 
                  class="btn-util-icon ${isMuted ? 'btn-sound-muted' : ''}" 
                  id="btnSoundToggle" 
                  aria-label="${isMuted ? this.t('app.soundOff') : this.t('app.soundOn')}"
                  title="${isMuted ? this.t('app.soundOff') : this.t('app.soundOn')}">
            <span class="sound-icon-wrap">${getSvgIcon(isMuted ? 'sound_off' : 'sound_on', { size: 18 })}</span>
          </button>

          <!-- Restart Button -->
          <button type="button" 
                  class="btn-util-icon btn-restart-day" 
                  id="btnRestartDay" 
                  aria-label="${this.t('app.restart')}"
                  title="${this.t('app.restart')}">
            <span class="restart-icon-wrap">${getSvgIcon('restart', { size: 18 })}</span>
          </button>

        </div>

      </header>

      <!-- Badge Bar Mount Container -->
      <div id="badgeBarMount" class="badge-bar-mount"></div>
    `;

    this.barElement = this.container.querySelector('#headerEnergyMeter');
    this.attachEvents();
  }

  attachEvents() {
    const bgmBtn = this.container.querySelector('#btnBgmToggle');
    if (bgmBtn) {
      bgmBtn.addEventListener('click', () => {
        const isPlaying = this.soundSystem.toggleBgm();
        bgmBtn.classList.toggle('btn-bgm-muted', !isPlaying);
        const iconWrap = bgmBtn.querySelector('.bgm-icon-wrap');
        if (iconWrap) {
          iconWrap.innerHTML = getSvgIcon(isPlaying ? 'music_on' : 'music_off', { size: 18 });
        }
      });
    }

    const soundBtn = this.container.querySelector('#btnSoundToggle');
    if (soundBtn) {
      soundBtn.addEventListener('click', () => {
        const isMuted = this.soundSystem.toggleMute();
        soundBtn.classList.toggle('btn-sound-muted', isMuted);
        const iconWrap = soundBtn.querySelector('.sound-icon-wrap');
        if (iconWrap) {
          iconWrap.innerHTML = getSvgIcon(isMuted ? 'sound_off' : 'sound_on', { size: 18 });
        }
        if (!isMuted) {
          this.soundSystem.playClick();
        }
      });
    }

    const restartBtn = this.container.querySelector('#btnRestartDay');
    if (restartBtn) {
      restartBtn.addEventListener('click', () => {
        this.soundSystem.playClick();
        this.showRestartConfirmModal();
      });
    }
  }

  showRestartConfirmModal() {
    const existing = document.getElementById('restartConfirmModal');
    if (existing) existing.remove();

    const modal = document.createElement('div');
    modal.className = 'confirm-modal-backdrop modal-fade-in';
    modal.id = 'restartConfirmModal';

    modal.innerHTML = `
      <div class="confirm-modal-card" role="dialog" aria-modal="true">
        <div class="confirm-icon-box">
          ${getSvgIcon('restart', { size: 44, className: 'confirm-icon-svg' })}
        </div>
        <h3 class="confirm-modal-title">Restart Your Day?</h3>
        <p class="confirm-modal-desc">
          Are you sure you want to start fresh? Your current energy score, checkpoint progress, and collected badges for today will be reset.
        </p>
        <div class="confirm-modal-actions">
          <button type="button" class="btn-confirm-cancel" id="btnCancelRestart">Keep Playing</button>
          <button type="button" class="btn-confirm-restart" id="btnProceedRestart">Yes, Restart Day</button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    const close = () => {
      modal.remove();
    };

    modal.querySelector('#btnCancelRestart').addEventListener('click', () => {
      this.soundSystem.playClick();
      close();
    });

    modal.querySelector('#btnProceedRestart').addEventListener('click', () => {
      this.soundSystem.playClick();
      close();
      if (this.onRestart) this.onRestart();
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) close();
    });
  }

  update(event) {
    const valDisplay = this.container.querySelector('#energyValueDisplay');
    const fillBar = this.container.querySelector('#energyFillProgress');
    const statusBadge = this.container.querySelector('#energyStatusBadge');

    if (valDisplay) {
      valDisplay.textContent = event.current;
    }

    if (fillBar) {
      fillBar.style.width = `${event.percentage}%`;
      fillBar.className = `energy-fill-progress ${this.getFillColorClass(event.current)}`;

      // Pulse animation
      fillBar.classList.remove('bar-pulse-heal', 'bar-pulse-damage');
      void fillBar.offsetWidth; // Force reflow
      if (event.delta > 0) {
        fillBar.classList.add('bar-pulse-heal');
      } else if (event.delta < 0) {
        fillBar.classList.add('bar-pulse-damage');
      }
    }

    if (statusBadge) {
      statusBadge.textContent = this.getStatusBadgeText(event.current);
    }
  }

  getFillColorClass(energy) {
    if (energy >= 60) return 'fill-healthy';
    if (energy >= 30) return 'fill-moderate';
    return 'fill-critical';
  }

  getStatusBadgeText(energy) {
    if (energy >= 80) return 'Super Charged!';
    if (energy >= 50) return 'Energized';
    if (energy >= 20) return 'Caution';
    return 'Recharge Needed!';
  }

  updateLocalization(t, lang) {
    this.t = t;
    this.render(lang);
  }

  destroy() {
    if (this.unsubscribe) {
      this.unsubscribe();
    }
  }
}
