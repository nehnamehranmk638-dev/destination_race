import { getMascotSvg } from '../assets/mascot.js';
import { BADGE_DEFINITIONS } from '../engine/BadgeManager.js';
import { getSvgIcon } from '../assets/svgIcons.js';

export class EndGameModal {
  constructor({ container, soundSystem, particleSystem, t, onRestart, onReplayLevel }) {
    this.container = container;
    this.soundSystem = soundSystem;
    this.particleSystem = particleSystem;
    this.t = t;
    this.onRestart = onRestart;
    this.onReplayLevel = onReplayLevel;
    this.modalElement = null;
    this.confettiInterval = null;
  }

  showWin(stats, energyRemaining, badgeManager) {
    this.soundSystem.playWin();
    this.renderWin(stats, energyRemaining, badgeManager);

    // Initial confetti burst
    this.particleSystem.createConfetti(window.innerWidth / 2, window.innerHeight * 0.35, 60);

    // Recurring gentle celebratory confetti
    this.confettiInterval = setInterval(() => {
      this.particleSystem.createConfetti(
        Math.random() * window.innerWidth,
        window.innerHeight * 0.25,
        25
      );
    }, 1800);
  }

  showDepleted(stats) {
    this.soundSystem.playDepleted();
    this.renderDepleted(stats);
  }

  close() {
    if (this.confettiInterval) {
      clearInterval(this.confettiInterval);
      this.confettiInterval = null;
    }
    if (this.modalElement) {
      this.modalElement.classList.add('modal-closing');
      setTimeout(() => {
        if (this.modalElement && this.modalElement.parentNode) {
          this.modalElement.parentNode.removeChild(this.modalElement);
        }
        this.modalElement = null;
      }, 300);
    }
  }

  renderWin(stats, energyRemaining, badgeManager) {
    this.close();

    const modal = document.createElement('div');
    modal.className = 'endgame-backdrop endgame-opening';

    const badges = badgeManager ? badgeManager.getAllBadges() : BADGE_DEFINITIONS.map(b => ({ ...b, isUnlocked: true }));

    modal.innerHTML = `
      <div class="endgame-card card-win" role="dialog" aria-modal="true">
        
        <!-- Victory Badge Header -->
        <div class="win-badge-hero">
          <div class="badge-graphic-container">
            <!-- Golden Eco Champion Medallion -->
            <svg viewBox="0 0 160 160" width="140" height="140" class="svg-champion-badge">
              <defs>
                <radialGradient id="badgeGold" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#F9E79F"/>
                  <stop offset="60%" stop-color="#F1C40F"/>
                  <stop offset="100%" stop-color="#B7950B"/>
                </radialGradient>
                <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stop-color="#2ECC71"/>
                  <stop offset="100%" stop-color="#1E8449"/>
                </linearGradient>
              </defs>

              <path d="M 25 90 C 15 50 45 20 80 15 C 115 20 145 50 135 90 C 130 120 100 145 80 150 C 60 145 30 120 25 90 Z" 
                    fill="none" stroke="#F1C40F" stroke-width="6" stroke-dasharray="8,6"/>

              <circle cx="80" cy="80" r="58" fill="url(#badgeGold)" stroke="#D4AC0D" stroke-width="4"/>
              
              <path d="M 45 55 Q 80 45 115 55 L 115 90 Q 80 122 45 90 Z" fill="url(#shieldGrad)" stroke="#FFFFFF" stroke-width="3"/>
              
              <path d="M 70 95 C 65 75 80 65 92 68 C 92 82 82 96 70 95 Z" fill="#F1C40F"/>
              <circle cx="80" cy="55" r="4" fill="#FFFFFF"/>

              <polygon points="80,24 83,32 91,33 85,38 87,46 80,42 73,46 75,38 69,33 77,32" fill="#F1C40F"/>
            </svg>
          </div>

          <div class="mascot-winner-box">
            ${getMascotSvg('happy', { size: 125, className: 'win-mascot-svg' })}
          </div>
        </div>

        <div class="win-content-body">
          <div class="champion-ribbon-tag">
            <span class="ribbon-icon">${getSvgIcon('trophy', { size: 16 })}</span>
            <span>Destination Race Hero!</span>
          </div>
          <h2 class="endgame-title">You Are An Official Eco Hero!</h2>
          <p class="endgame-subhead">
            You completed all seven animated sustainability challenges, making responsible choices from morning till evening!
          </p>

          <!-- Score Cards -->
          <div class="stats-summary-grid">
            <div class="stat-box box-energy">
              <span class="stat-icon-wrap">${getSvgIcon('bolt', { size: 22 })}</span>
              <strong class="stat-val">${energyRemaining} / 100</strong>
              <span class="stat-lbl">Final Energy Score</span>
            </div>
            <div class="stat-box box-correct">
              <span class="stat-icon-wrap">${getSvgIcon('sparkle', { size: 22 })}</span>
              <strong class="stat-val">7 / 7</strong>
              <span class="stat-lbl">Destinations Reached</span>
            </div>
          </div>

          <!-- Collectible Badges Honor Sash -->
          <div class="badges-honor-grid">
            <h3 class="badges-honor-title">Your Collected Eco Badges</h3>
            <div class="honor-badges-row">
              ${badges.map(b => `
                <div class="honor-badge-card" title="${b.title}: ${b.desc}">
                  <span class="honor-badge-icon">${getSvgIcon(b.iconName || b.id, { size: 22 })}</span>
                  <strong class="honor-badge-name">${b.title}</strong>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Actions -->
          <div class="endgame-actions">
            <button type="button" class="btn-endgame-primary" id="btnPlayAgain">
              <span class="btn-icon-wrap">${getSvgIcon('restart', { size: 20 })}</span>
              <span>Restart Journey</span>
            </button>
          </div>
        </div>

      </div>
    `;

    document.body.appendChild(modal);
    this.modalElement = modal;

    const playAgainBtn = modal.querySelector('#btnPlayAgain');
    if (playAgainBtn) {
      playAgainBtn.addEventListener('click', () => {
        this.soundSystem.playClick();
        this.close();
        if (this.onRestart) this.onRestart();
      });
    }
  }

  renderDepleted(stats) {
    this.close();

    const modal = document.createElement('div');
    modal.className = 'endgame-backdrop endgame-opening';

    modal.innerHTML = `
      <div class="endgame-card card-depleted" role="dialog" aria-modal="true">
        
        <div class="depleted-header">
          <div class="depleted-mascot-box">
            ${getMascotSvg('sad', { size: 120, className: 'depleted-mascot-svg' })}
          </div>
          <div class="depleted-battery-icon">
            ${getSvgIcon('battery_empty', { size: 54 })}
          </div>
        </div>

        <div class="depleted-content-body">
          <h2 class="endgame-title title-depleted">Energy Drained — Let's Recharge!</h2>
          <p class="endgame-subhead">
            A few wasteful actions drained your eco-battery today. Real sustainability is about learning from mistakes and practicing daily!
          </p>

          <div class="depleted-tip-card">
            <h3 class="tip-card-title">Key Takeaway for Tomorrow</h3>
            <p class="tip-card-text">
              Always turn off taps while brushing, compost food scraps in bio-bins, pocket wrappers, and extend the life of clothes!
            </p>
          </div>

          <div class="endgame-actions">
            <button type="button" class="btn-endgame-primary btn-recharge" id="btnRecharge">
              <span class="btn-icon-wrap">${getSvgIcon('bolt', { size: 20 })}</span>
              <span>Recharge & Try Again</span>
            </button>
          </div>
        </div>

      </div>
    `;

    document.body.appendChild(modal);
    this.modalElement = modal;

    const rechargeBtn = modal.querySelector('#btnRecharge');
    if (rechargeBtn) {
      rechargeBtn.addEventListener('click', () => {
        this.soundSystem.playClick();
        this.close();
        if (this.onRestart) this.onRestart();
      });
    }
  }
}
