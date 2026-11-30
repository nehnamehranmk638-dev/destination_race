import { BADGE_DEFINITIONS } from '../engine/BadgeManager.js';
import { getSvgIcon } from '../assets/svgIcons.js';

export class BadgeBar {
  constructor({ container, badgeManager, soundSystem }) {
    this.container = container;
    this.badgeManager = badgeManager;
    this.soundSystem = soundSystem;
    this.activePopover = null;

    this.badgeManager.subscribe(() => this.update());
  }

  render() {
    this.container.innerHTML = `
      <div class="badges-tray-bar" role="region" aria-label="Collectible Eco Badges">
        <div class="tray-label-group">
          <span class="tray-title">Eco Badges:</span>
          <span class="badge-count-pill" id="badgeCountPill">0 / 7</span>
        </div>
        <div class="badges-icon-row" id="badgesIconRow">
          ${BADGE_DEFINITIONS.map(b => {
            const isUnlocked = this.badgeManager.hasBadge(b.id);
            return `
              <div class="badge-mini-slot ${isUnlocked ? 'badge-slot-unlocked' : 'badge-slot-locked'}" 
                   id="slot_${b.id}"
                   data-badge-id="${b.id}"
                   title="${b.title}: ${b.desc}"
                   role="button"
                   tabindex="0"
                   aria-label="${b.title}">
                <div class="badge-svg-wrap">${getSvgIcon(b.iconName || b.id, { size: 20 })}</div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    this.attachEvents();
  }

  attachEvents() {
    const slots = this.container.querySelectorAll('.badge-mini-slot');
    slots.forEach(slot => {
      slot.addEventListener('click', () => {
        const id = slot.dataset.badgeId;
        const b = BADGE_DEFINITIONS.find(item => item.id === id);
        if (!b) return;

        this.soundSystem.playClick();
        const isUnlocked = this.badgeManager.hasBadge(id);
        this.showBadgePopover(b, isUnlocked);
      });
    });
  }

  showBadgePopover(badge, isUnlocked) {
    if (this.activePopover) {
      this.activePopover.remove();
      this.activePopover = null;
    }

    const backdrop = document.createElement('div');
    backdrop.className = 'badge-popover-backdrop modal-fade-in';
    backdrop.id = 'badgePopoverBackdrop';

    backdrop.innerHTML = `
      <div class="badge-popover-card" role="dialog" aria-modal="true">
        <div class="badge-popover-header">
          <div class="badge-hero-icon ${isUnlocked ? 'hero-unlocked' : 'hero-locked'}">
            ${getSvgIcon(badge.iconName || badge.id, { size: 52 })}
          </div>
          <button type="button" class="btn-popover-x" id="btnPopoverX" aria-label="Close">✕</button>
        </div>
        <div class="badge-popover-body">
          <h3 class="badge-popover-title">${badge.title}</h3>
          <p class="badge-popover-desc">${badge.desc}</p>
          <div class="badge-popover-status-badge ${isUnlocked ? 'status-pill-unlocked' : 'status-pill-locked'}">
            ${isUnlocked 
              ? `${getSvgIcon('check', { size: 16 })} Unlocked & Collected!` 
              : `${getSvgIcon('lock', { size: 16 })} Complete Level ${badge.stepIndex + 1} to Unlock`}
          </div>
        </div>
        <div class="badge-popover-footer">
          <button type="button" class="btn-popover-gotit" id="btnPopoverGotIt">Got It!</button>
        </div>
      </div>
    `;

    document.body.appendChild(backdrop);
    this.activePopover = backdrop;

    const close = () => {
      if (this.activePopover) {
        this.activePopover.remove();
        this.activePopover = null;
      }
    };

    backdrop.querySelector('#btnPopoverX').addEventListener('click', () => {
      this.soundSystem.playClick();
      close();
    });

    backdrop.querySelector('#btnPopoverGotIt').addEventListener('click', () => {
      this.soundSystem.playClick();
      close();
    });

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) close();
    });
  }

  update() {
    const unlocked = this.badgeManager.getUnlockedBadges();
    const countPill = this.container.querySelector('#badgeCountPill');
    if (countPill) countPill.textContent = `${unlocked.length} / 7`;

    BADGE_DEFINITIONS.forEach(b => {
      const slot = this.container.querySelector(`#slot_${b.id}`);
      if (slot) {
        const isUnlocked = this.badgeManager.hasBadge(b.id);
        slot.className = `badge-mini-slot ${isUnlocked ? 'badge-slot-unlocked' : 'badge-slot-locked'}`;
      }
    });
  }
}
