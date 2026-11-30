import { getMascotSvg } from '../assets/mascot.js';
import { getSvgIcon } from '../assets/svgIcons.js';

export class SwapShopScene {
  constructor({ container, soundSystem, onActionSuccess, onActionMistake, onComplete }) {
    this.container = container;
    this.soundSystem = soundSystem;
    this.onActionSuccess = onActionSuccess;
    this.onActionMistake = onActionMistake;
    this.onComplete = onComplete;

    this.clothes = [
      { id: 'cloth_jacket', name: 'Blue Denim Jacket', status: 'wearable', iconName: 'jacket', conditionText: 'Clean, intact seams & buttons (Wearable)', sorted: false },
      { id: 'cloth_torn', name: 'Torn Shredded Rag', status: 'torn', iconName: 'torn_rag', conditionText: 'Heavily ripped & stained (Unwearable)', sorted: false },
      { id: 'cloth_shirt', name: 'Cotton T-Shirt', status: 'wearable', iconName: 'faded_shirt', conditionText: 'Clean & intact seams (Wearable)', sorted: false }
    ];

    this.selectedCloth = null;
    this.draggedCloth = null;
    this.foldedCount = 0;
  }

  mount() {
    this.container.innerHTML = `
      <div class="interactive-scene scene-swap-shop">
        <div class="scene-header-prompt">
          <span class="prompt-badge">Level 7 • Swap Shop Hero</span>
          <h3 class="scene-instruction" id="swapInstruction">
            Inspect incoming clothes! Fold wearable items for the donation box, and reject torn rags!
          </h3>
        </div>

        <div class="interactive-stage stage-swapshop">
          
          <!-- Volunteer Mascot -->
          <div class="swap-volunteer-guide">
            <div class="mascot-swap-wrap" id="swapMascotWrap">
              ${getMascotSvg('neutral', { size: 125 })}
            </div>
            <div class="character-speech-bubble" id="swapSpeech">
              "Welcome to the Swap Shop! Remember: donate only wearable clothes with dignity!"
            </div>
          </div>

          <!-- Swap Shop Sorting Arena -->
          <div class="swap-sorting-arena">
            
            <!-- Left: Incoming Clothes Rack -->
            <div class="incoming-clothes-rack">
              <span class="rack-header">Incoming Donations (Tap to Inspect)</span>
              
              <div class="clothes-items-container" id="clothesContainer">
                ${this.clothes.map(c => `
                  <div class="draggable-cloth-card" 
                       id="${c.id}" 
                       data-id="${c.id}" 
                       draggable="true" 
                       tabindex="0"
                       role="button">
                    <span class="cloth-icon-wrap">${getSvgIcon(c.iconName, { size: 24 })}</span>
                    <strong class="cloth-name">${c.name}</strong>
                    <button type="button" class="btn-inspect-cloth" data-inspect-id="${c.id}">
                      ${getSvgIcon('magnifier', { size: 14 })}
                      <span>Inspect</span>
                    </button>
                    <span class="inspect-tag-badge" id="tag_${c.id}" style="display: none;">${c.conditionText}</span>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- Right: Drop Target Areas -->
            <div class="swap-target-areas">
              
              <!-- Folding Board (For Wearables) -->
              <div class="swap-dropzone-box folding-board-zone" id="zoneFoldingBoard" data-target="folding_board">
                <span class="zone-icon-wrap">${getSvgIcon('folding_board', { size: 28 })}</span>
                <strong class="zone-name">Inspection & Folding Board</strong>
                <span class="zone-sub">Fold clean wearable items neatly</span>
                <div class="folded-stack-display" id="foldedStackDisplay" style="display: none;">
                  <span class="stack-count">Items Folded: 0</span>
                </div>
              </div>

              <!-- Community Donation Swap Box -->
              <div class="swap-dropzone-box swap-donation-box" id="zoneSwapBox" data-target="swap_box">
                <div class="box-heart-icon-wrap">${getSvgIcon('swap_box', { size: 36 })}</div>
                <strong class="zone-name">Community Swap Box</strong>
                <span class="zone-sub">Place only folded, wearable donations here</span>
                <div class="box-sparkle-halo"></div>
              </div>

            </div>

          </div>

          <!-- Alert / Feedback Banners -->
          <div class="scene-alert-banner alert-warning" id="swapAlertBanner" style="display: none;"></div>
          <div class="scene-alert-banner alert-success" id="swapSuccessBanner" style="display: none;"></div>

          <!-- Complete Actions -->
          <div class="scene-complete-actions" id="completeActions" style="display: none;">
            <button type="button" class="btn-scene-next" id="btnNextLevel">
              <span>View Victory Celebration!</span>
              <span class="btn-arrow">→</span>
            </button>
          </div>

        </div>
      </div>
    `;

    this.attachEvents();
  }

  attachEvents() {
    const cards = this.container.querySelectorAll('.draggable-cloth-card');
    const inspectBtns = this.container.querySelectorAll('.btn-inspect-cloth');
    const foldingZone = this.container.querySelector('#zoneFoldingBoard');
    const swapBoxZone = this.container.querySelector('#zoneSwapBox');
    const nextBtn = this.container.querySelector('#btnNextLevel');

    // Inspect buttons
    inspectBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.dataset.inspectId;
        this.inspectItem(id);
      });
    });

    // Draggable cards
    cards.forEach(card => {
      card.addEventListener('dragstart', (e) => {
        this.draggedCloth = card.dataset.id;
        card.classList.add('item-dragging');
        e.dataTransfer.setData('text/plain', card.dataset.id);
      });

      card.addEventListener('dragend', () => {
        card.classList.remove('item-dragging');
      });

      // Tap select
      card.addEventListener('click', () => {
        this.selectCloth(card.dataset.id);
      });
    });

    // Dropzones
    [foldingZone, swapBoxZone].forEach(zone => {
      zone.addEventListener('dragover', (e) => {
        e.preventDefault();
        zone.classList.add('zone-hover');
      });

      zone.addEventListener('dragleave', () => zone.classList.remove('zone-hover'));

      zone.addEventListener('drop', (e) => {
        e.preventDefault();
        zone.classList.remove('zone-hover');
        const id = e.dataTransfer.getData('text/plain') || this.draggedCloth;
        if (id) {
          this.handleDrop(id, zone.dataset.target);
        }
      });

      // Tap zone to drop selected item
      zone.addEventListener('click', () => {
        if (this.selectedCloth) {
          this.handleDrop(this.selectedCloth, zone.dataset.target);
        }
      });
    });

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        this.soundSystem.playClick();
        if (this.onComplete) this.onComplete();
      });
    }
  }

  inspectItem(clothId) {
    this.soundSystem.playClick();
    const cloth = this.clothes.find(c => c.id === clothId);
    if (!cloth) return;

    const tag = this.container.querySelector(`#tag_${clothId}`);
    if (tag) {
      tag.style.display = 'block';
      tag.className = `inspect-tag-badge ${cloth.status === 'wearable' ? 'tag-wearable' : 'tag-torn'}`;
    }

    const speech = this.container.querySelector('#swapSpeech');
    if (speech) {
      if (cloth.status === 'wearable') {
        speech.innerHTML = `Checked <strong>${cloth.name}</strong>: It's clean and wearable! Drag or tap the <strong>Inspection Board</strong> to fold it!`;
      } else {
        speech.innerHTML = `Alert on <strong>${cloth.name}</strong>: It's heavily torn! Torn rags must not be dumped into donation boxes!`;
      }
    }
  }

  selectCloth(clothId) {
    const cloth = this.clothes.find(c => c.id === clothId);
    if (!cloth || cloth.sorted) return;

    this.soundSystem.playClick();
    this.selectedCloth = clothId;

    const allCards = this.container.querySelectorAll('.draggable-cloth-card');
    allCards.forEach(c => c.classList.toggle('item-selected', c.dataset.id === clothId));

    // Auto-inspect on select
    this.inspectItem(clothId);
  }

  handleDrop(clothId, targetZone) {
    const cloth = this.clothes.find(c => c.id === clothId);
    if (!cloth || cloth.sorted) return;

    const clothEl = this.container.querySelector(`#${clothId}`);
    const speech = this.container.querySelector('#swapSpeech');
    const avatar = this.container.querySelector('#swapMascotWrap');
    const warnBanner = this.container.querySelector('#swapAlertBanner');
    const successBanner = this.container.querySelector('#swapSuccessBanner');

    // Case 1: Player attempts to donate TORN rag
    if (cloth.status === 'torn') {
      this.soundSystem.playNegative();

      if (clothEl) {
        clothEl.classList.add('item-shake-rejected');
        setTimeout(() => clothEl.classList.remove('item-shake-rejected'), 600);
      }

      if (avatar) avatar.innerHTML = getMascotSvg('sad', { size: 125 });
      if (speech) speech.textContent = "Stop! Don't donate torn rags to Swap Shops!";

      if (warnBanner) {
        warnBanner.textContent = "Swap shops are for wearable clothes only! Torn items burden volunteers. Mend or downcycle them! (-10⚡)";
        warnBanner.style.display = 'block';
      }

      if (this.onActionMistake) this.onActionMistake(-10);
      return;
    }

    // Case 2: Player folds and donates WEARABLE clothes
    if (cloth.status === 'wearable') {
      cloth.sorted = true;
      this.soundSystem.playClothFold();

      if (warnBanner) warnBanner.style.display = 'none';

      // Animate folding & depositing
      if (clothEl) {
        clothEl.classList.add('cloth-folding-animation');
        setTimeout(() => clothEl.remove(), 400);
      }

      this.foldedCount++;
      const stackDisplay = this.container.querySelector('#foldedStackDisplay');
      if (stackDisplay) {
        stackDisplay.style.display = 'block';
        stackDisplay.querySelector('.stack-count').textContent = `Wearables Folded & Donated: ${this.foldedCount}/2`;
      }

      const boxHalo = this.container.querySelector('.box-sparkle-halo');
      if (boxHalo) {
        boxHalo.classList.add('box-pulse-sparkle');
        setTimeout(() => boxHalo.classList.remove('box-pulse-sparkle'), 500);
      }

      if (this.foldedCount < 2) {
        if (speech) speech.textContent = "Neatly folded and donated! Check the remaining items!";
      } else {
        // All wearable clothes donated properly!
        this.soundSystem.playPositive();
        if (avatar) avatar.innerHTML = getMascotSvg('happy', { size: 125 });
        if (speech) speech.textContent = "Outstanding! Clean, wearable clothes shared with dignity!";

        if (successBanner) {
          successBanner.textContent = "Swap Shop Hero! Checked, folded, and shared wearable items! (+8⚡)";
          successBanner.style.display = 'flex';
        }

        const actions = this.container.querySelector('#completeActions');
        if (actions) actions.style.display = 'flex';

        if (this.onActionSuccess) {
          this.onActionSuccess(8, 'swap_hero');
        }
      }
    }
  }

  destroy() {}
}
