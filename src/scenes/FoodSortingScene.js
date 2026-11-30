import { getMascotSvg } from '../assets/mascot.js';
import { getSvgIcon } from '../assets/svgIcons.js';

export class FoodSortingScene {
  constructor({ container, soundSystem, onActionSuccess, onActionMistake, onComplete }) {
    this.container = container;
    this.soundSystem = soundSystem;
    this.onActionSuccess = onActionSuccess;
    this.onActionMistake = onActionMistake;
    this.onComplete = onComplete;

    this.items = [
      { id: 'item_banana', name: 'Banana Peel', iconName: 'banana', sorted: false },
      { id: 'item_eggshell', name: 'Egg Shells', iconName: 'eggshell', sorted: false },
      { id: 'item_apple', name: 'Apple Core', iconName: 'apple_core', sorted: false }
    ];

    this.draggedItem = null;
    this.selectedItem = null;
    this.mistakesCount = 0;
  }

  mount() {
    this.container.innerHTML = `
      <div class="interactive-scene scene-food-sorting">
        <div class="scene-header-prompt">
          <span class="prompt-badge">Level 2 • Food Waste Sorting</span>
          <h3 class="scene-instruction">Drag leftover breakfast food scraps into the correct disposal bin!</h3>
        </div>

        <div class="interactive-stage stage-kitchen">
          <!-- Mascot Kiran reacting -->
          <div class="kiran-table-guide">
            <div class="kiran-sorting-avatar" id="kiranSortingAvatar">
              ${getMascotSvg('neutral', { size: 120 })}
            </div>
            <div class="character-speech-bubble" id="kiranSortSpeech">
              "Breakfast was yummy! Now, where should organic scraps go?"
            </div>
          </div>

          <!-- Main Sorting Play Area -->
          <div class="sorting-play-grid">
            
            <!-- Left: Table with Organic Waste Items -->
            <div class="breakfast-table-station">
              <div class="table-surface-wood">
                <span class="station-title">Breakfast Table</span>
                <div class="breakfast-plate">
                  <div class="plate-inner"></div>
                </div>

                <!-- Draggable Food Scrap Items -->
                <div class="waste-items-tray" id="wasteItemsTray">
                  ${this.items.map(item => `
                    <div class="draggable-waste-item" 
                         id="${item.id}"
                         data-id="${item.id}" 
                         draggable="true" 
                         tabindex="0"
                         role="button"
                         title="Drag or tap to select ${item.name}">
                      <span class="waste-svg-icon">${getSvgIcon(item.iconName, { size: 24 })}</span>
                      <span class="waste-name">${item.name}</span>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>

            <!-- Right: Drop Zones -->
            <div class="disposal-dropzones-area">
              
              <!-- Zone A: Green Bio-Bin (CORRECT) -->
              <div class="dropzone-card dropzone-biobin" id="dropzoneBiobin" data-target="biobin">
                <div class="bin-lid-cover" id="biobinLid">
                  <div class="lid-handle"></div>
                </div>
                <div class="bin-body-emerald">
                  <div class="bin-emblem">${getSvgIcon('biobin', { size: 30 })}</div>
                  <strong class="bin-label">Green Bio-Bin</strong>
                  <span class="bin-sub">Organic Wet Waste & Composting</span>
                </div>
                <div class="drop-hint-pill">Drop Here!</div>
              </div>

              <!-- Zone B: Open Compound (INCORRECT) -->
              <div class="dropzone-card dropzone-compound" id="dropzoneCompound" data-target="compound">
                <div class="compound-dirt-mound">
                  <div class="dirt-graphic">${getSvgIcon('compound_trash', { size: 32 })}</div>
                </div>
                <div class="compound-info">
                  <strong class="compound-label">Open Compound</strong>
                  <span class="compound-sub">Toss in backyard dirt patch</span>
                </div>
                <div class="drop-warning-tag">Unsegregated</div>
              </div>

            </div>

          </div>

          <!-- Alert / Feedback Banners -->
          <div class="scene-alert-banner alert-warning" id="sortAlertBanner" style="display: none;"></div>
          <div class="scene-alert-banner alert-success" id="sortSuccessBanner" style="display: none;"></div>

          <!-- Next Button -->
          <div class="scene-complete-actions" id="completeActions" style="display: none;">
            <button type="button" class="btn-scene-next" id="btnNextLevel">
              <span>Continue Journey</span>
              <span class="btn-arrow">→</span>
            </button>
          </div>

        </div>
      </div>
    `;

    this.attachEvents();
  }

  attachEvents() {
    const items = this.container.querySelectorAll('.draggable-waste-item');
    const biobin = this.container.querySelector('#dropzoneBiobin');
    const compound = this.container.querySelector('#dropzoneCompound');
    const nextBtn = this.container.querySelector('#btnNextLevel');

    // Drag and Drop (Desktop)
    items.forEach(el => {
      el.addEventListener('dragstart', (e) => {
        this.draggedItem = el.dataset.id;
        el.classList.add('item-dragging');
        e.dataTransfer.setData('text/plain', el.dataset.id);
      });

      el.addEventListener('dragend', () => {
        el.classList.remove('item-dragging');
      });

      // Click/Tap fallback for touch devices
      el.addEventListener('click', () => {
        this.selectItem(el.dataset.id);
      });
    });

    [biobin, compound].forEach(zone => {
      zone.addEventListener('dragover', (e) => {
        e.preventDefault();
        zone.classList.add('zone-hover');
      });

      zone.addEventListener('dragleave', () => {
        zone.classList.remove('zone-hover');
      });

      zone.addEventListener('drop', (e) => {
        e.preventDefault();
        zone.classList.remove('zone-hover');
        const itemId = e.dataTransfer.getData('text/plain') || this.draggedItem;
        if (itemId) {
          this.handleDrop(itemId, zone.dataset.target);
        }
      });

      // Tap zone to drop currently selected item
      zone.addEventListener('click', () => {
        if (this.selectedItem) {
          this.handleDrop(this.selectedItem, zone.dataset.target);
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

  selectItem(itemId) {
    const item = this.items.find(i => i.id === itemId);
    if (!item || item.sorted) return;

    this.soundSystem.playClick();
    this.selectedItem = itemId;

    const allEls = this.container.querySelectorAll('.draggable-waste-item');
    allEls.forEach(el => {
      el.classList.toggle('item-selected', el.dataset.id === itemId);
    });

    const speech = this.container.querySelector('#kiranSortSpeech');
    if (speech) {
      speech.innerHTML = `Selected <strong>${item.name}</strong>. Now tap the correct bin!`;
    }
  }

  handleDrop(itemId, targetZone) {
    const item = this.items.find(i => i.id === itemId);
    if (!item || item.sorted) return;

    const itemEl = this.container.querySelector(`#${itemId}`);
    const speech = this.container.querySelector('#kiranSortSpeech');
    const avatar = this.container.querySelector('#kiranSortingAvatar');
    const warnBanner = this.container.querySelector('#sortAlertBanner');
    const successBanner = this.container.querySelector('#sortSuccessBanner');

    if (targetZone === 'compound') {
      // MISTAKE: Unsegregated dump
      this.soundSystem.playNegative();
      this.mistakesCount++;

      if (avatar) avatar.innerHTML = getMascotSvg('sad', { size: 120 });
      if (speech) speech.textContent = "Oh no! Open compound disposal brings pests and bad smells!";

      if (warnBanner) {
        warnBanner.textContent = "Inappropriate disposal! Food scraps belong in the Green Bio-Bin for composting. (-10⚡)";
        warnBanner.style.display = 'block';
      }

      if (this.onActionMistake) this.onActionMistake(-10);

    } else if (targetZone === 'biobin') {
      // CORRECT DISPOSAL
      item.sorted = true;
      this.soundSystem.playBinChomp();

      // Bin chomp animation
      const lid = this.container.querySelector('#biobinLid');
      if (lid) {
        lid.classList.add('lid-chomping');
        setTimeout(() => lid.classList.remove('lid-chomping'), 400);
      }

      if (itemEl) {
        itemEl.classList.add('item-sorted-success');
        itemEl.style.opacity = '0.35';
        itemEl.style.pointerEvents = 'none';
      }

      this.selectedItem = null;
      if (warnBanner) warnBanner.style.display = 'none';

      // Check remaining
      const remaining = this.items.filter(i => !i.sorted);
      if (remaining.length > 0) {
        this.soundSystem.playPositive();
        if (avatar) avatar.innerHTML = getMascotSvg('happy', { size: 120 });
        if (speech) speech.textContent = "Great sort! Put the remaining food scraps in the bio-bin too!";
      } else {
        // ALL SORTED
        this.soundSystem.playPositive();
        if (avatar) avatar.innerHTML = getMascotSvg('happy', { size: 120 });
        if (speech) speech.textContent = "Awesome job! Breakfast scraps safely sorted for composting!";

        if (successBanner) {
          successBanner.textContent = "Segregation hero! Organic wet waste composted into rich soil! (+8⚡)";
          successBanner.style.display = 'block';
        }

        const actions = this.container.querySelector('#completeActions');
        if (actions) actions.style.display = 'flex';

        if (this.onActionSuccess) {
          this.onActionSuccess(8, 'food_hero');
        }
      }
    }
  }

  destroy() {}
}
