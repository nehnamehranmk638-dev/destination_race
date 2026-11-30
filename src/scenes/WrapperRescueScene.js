import { getMascotSvg } from '../assets/mascot.js';
import { getSvgIcon } from '../assets/svgIcons.js';

export class WrapperRescueScene {
  constructor({ container, soundSystem, onActionSuccess, onActionMistake, onComplete }) {
    this.container = container;
    this.soundSystem = soundSystem;
    this.onActionSuccess = onActionSuccess;
    this.onActionMistake = onActionMistake;
    this.onComplete = onComplete;

    this.stage = 'on_bus'; // 'on_bus' | 'at_school'
    this.isWrapperPocketed = false;
    this.isWrapperRecycled = false;
  }

  mount() {
    this.container.innerHTML = `
      <div class="interactive-scene scene-wrapper-rescue">
        <div class="scene-header-prompt">
          <span class="prompt-badge">Level 3 • Wrapper Rescue</span>
          <h3 class="scene-instruction" id="wrapperInstruction">
            You finished a chocolate snack on the bus! What will you do with the wrapper?
          </h3>
        </div>

        <div class="interactive-stage stage-bus" id="busStageContainer">
          
          <!-- Moving Bus Window & Outdoor Parallax -->
          <div class="bus-window-frame">
            <div class="window-glass">
              <div class="scrolling-road-bg"></div>
              <div class="scrolling-trees">
                <span class="tree-svg">${getSvgIcon('sprout', { size: 28 })}</span>
                <span class="tree-svg">${getSvgIcon('sprout', { size: 32 })}</span>
                <span class="tree-svg">${getSvgIcon('sprout', { size: 26 })}</span>
              </div>
            </div>
            <!-- Interactive Open Window Dropzone -->
            <div class="window-litter-dropzone" id="dropzoneWindow" data-target="window" title="Throw out the window?">
              <span class="window-breeze-icon">
                <svg viewBox="0 0 24 24" width="22" height="22">
                  <path d="M 3 8 L 15 8 A 3 3 0 0 1 18 11" fill="none" stroke="#60A5FA" stroke-width="2.5" stroke-linecap="round"/>
                  <path d="M 5 14 L 19 14 A 2.5 2.5 0 0 0 21.5 11.5" fill="none" stroke="#60A5FA" stroke-width="2" stroke-linecap="round"/>
                </svg>
              </span>
              <span class="window-drop-lbl">Open Window</span>
            </div>
          </div>

          <!-- Bus Interior & Character Seat -->
          <div class="bus-interior-cabin">
            
            <!-- Kiran on Bus Seat -->
            <div class="kiran-bus-seat">
              <div class="mascot-bus-wrap" id="busMascotWrap">
                ${getMascotSvg('neutral', { size: 130 })}
              </div>
              <div class="character-speech-bubble" id="kiranBusSpeech">
                "Delicious chocolate! Now holding the empty plastic wrapper..."
              </div>
            </div>

            <!-- The Draggable Chocolate Wrapper -->
            <div class="wrapper-in-hand-anchor" id="wrapperAnchor">
              <div class="draggable-wrapper-prop" 
                   id="chocolateWrapperProp" 
                   draggable="true" 
                   tabindex="0"
                   role="button"
                   title="Drag wrapper to your backpack pocket or tap to pick up">
                <div class="wrapper-foil-graphic">
                  ${getSvgIcon('wrapper', { size: 28 })}
                  <span class="foil-badge">CHOC-O</span>
                </div>
                <span class="wrapper-drag-hint">Drag or Tap Me!</span>
              </div>
            </div>

            <!-- School Backpack with Side Pocket Dropzone -->
            <div class="backpack-seat-station" id="dropzonePocket" data-target="pocket" title="Slip wrapper into backpack pocket">
              <div class="backpack-bag-graphic">
                <div class="bag-body">${getSvgIcon('backpack', { size: 38 })}</div>
                <div class="bag-pocket-target" id="bagPocketTarget">
                  <span class="pocket-label">Pocket It!</span>
                  <div class="pocket-opening-line"></div>
                </div>
              </div>
            </div>

          </div>

          <!-- School Arrival Scene (Hidden initially) -->
          <div class="school-arrival-overlay" id="schoolArrivalOverlay" style="display: none;">
            <div class="school-gate-backdrop">
              <span class="school-flag">Green Valley School</span>
            </div>
            <div class="school-bin-station" id="dropzoneSchoolBin" data-target="school_bin">
              <div class="recycle-bin-blue">
                <div class="bin-recycling-logo">${getSvgIcon('wrapper_guardian', { size: 36 })}</div>
                <strong class="bin-name">Dry Waste Bin</strong>
                <span class="bin-desc">Plastics & Wrappers</span>
              </div>
              <div class="bin-drop-indicator">Drop Wrapper Here!</div>
            </div>
          </div>

          <!-- Alert / Feedback Banners -->
          <div class="scene-alert-banner alert-warning" id="wrapperAlertBanner" style="display: none;"></div>
          <div class="scene-alert-banner alert-success" id="wrapperSuccessBanner" style="display: none;"></div>

          <!-- Complete Actions -->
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
  }

  attachEvents() {
    const wrapper = this.container.querySelector('#chocolateWrapperProp');
    const windowZone = this.container.querySelector('#dropzoneWindow');
    const pocketZone = this.container.querySelector('#dropzonePocket');
    const schoolBinZone = this.container.querySelector('#dropzoneSchoolBin');

    if (wrapper) {
      wrapper.addEventListener('dragstart', (e) => {
        wrapper.classList.add('item-dragging');
        e.dataTransfer.setData('text/plain', 'chocolate_wrapper');
      });

      wrapper.addEventListener('dragend', () => {
        wrapper.classList.remove('item-dragging');
      });

      // Tap fallback
      wrapper.addEventListener('click', () => {
        this.soundSystem.playClick();
        wrapper.classList.toggle('item-selected');
        const speech = this.container.querySelector('#kiranBusSpeech');
        if (speech) {
          speech.innerHTML = "Wrapper held! Tap <strong>Pocket It!</strong> on the backpack.";
        }
      });
    }

    if (windowZone) {
      windowZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        windowZone.classList.add('zone-hover');
      });
      windowZone.addEventListener('dragleave', () => windowZone.classList.remove('zone-hover'));
      windowZone.addEventListener('drop', (e) => {
        e.preventDefault();
        windowZone.classList.remove('zone-hover');
        this.handleThrowWindow();
      });
      windowZone.addEventListener('click', () => {
        this.handleThrowWindow();
      });
    }

    if (pocketZone) {
      pocketZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        pocketZone.classList.add('zone-hover');
      });
      pocketZone.addEventListener('dragleave', () => pocketZone.classList.remove('zone-hover'));
      pocketZone.addEventListener('drop', (e) => {
        e.preventDefault();
        pocketZone.classList.remove('zone-hover');
        this.handlePocketWrapper();
      });
      pocketZone.addEventListener('click', () => {
        this.handlePocketWrapper();
      });
    }

    if (schoolBinZone) {
      schoolBinZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        schoolBinZone.classList.add('zone-hover');
      });
      schoolBinZone.addEventListener('dragleave', () => schoolBinZone.classList.remove('zone-hover'));
      schoolBinZone.addEventListener('drop', (e) => {
        e.preventDefault();
        schoolBinZone.classList.remove('zone-hover');
        this.handleRecycleAtSchool();
      });
      schoolBinZone.addEventListener('click', () => {
        this.handleRecycleAtSchool();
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

  handleThrowWindow() {
    // MISTAKE: Littering outside window
    this.soundSystem.playNegative();

    const avatar = this.container.querySelector('#busMascotWrap');
    const speech = this.container.querySelector('#kiranBusSpeech');
    const warnBanner = this.container.querySelector('#wrapperAlertBanner');

    if (avatar) avatar.innerHTML = getMascotSvg('sad', { size: 130 });
    if (speech) speech.textContent = "Wait, don't throw it outside! Road litter chokes gutters and pollutes the city!";

    if (warnBanner) {
      warnBanner.textContent = "Litter alert! Roadside plastic clogs drains and harms animals. Keep it in your pocket! (-10⚡)";
      warnBanner.style.display = 'block';
    }

    if (this.onActionMistake) this.onActionMistake(-10);
  }

  handlePocketWrapper() {
    if (this.isWrapperPocketed) return;
    this.isWrapperPocketed = true;

    this.soundSystem.playWrapperCrinkle();

    const wrapper = this.container.querySelector('#chocolateWrapperProp');
    const warnBanner = this.container.querySelector('#wrapperAlertBanner');
    const pocketZone = this.container.querySelector('#dropzonePocket');
    const avatar = this.container.querySelector('#busMascotWrap');
    const speech = this.container.querySelector('#kiranBusSpeech');

    if (warnBanner) warnBanner.style.display = 'none';

    // Animation: Wrapper slides smoothly into pocket
    if (wrapper) {
      wrapper.classList.add('wrapper-pocketed-anim');
      setTimeout(() => wrapper.remove(), 400);
    }

    if (pocketZone) {
      pocketZone.classList.add('pocket-filled');
      pocketZone.querySelector('.pocket-label').textContent = "Stored Safely!";
    }

    if (avatar) avatar.innerHTML = getMascotSvg('happy', { size: 130 });
    if (speech) speech.textContent = "Smart move! Safely kept in the backpack until we reach school!";

    // Transition to Stage 2: Arrival at School after brief delay
    setTimeout(() => {
      this.arriveAtSchool();
    }, 1200);
  }

  arriveAtSchool() {
    this.stage = 'at_school';
    this.soundSystem.playUnlock();

    const busCabin = this.container.querySelector('.bus-interior-cabin');
    const windowFrame = this.container.querySelector('.bus-window-frame');
    const schoolOverlay = this.container.querySelector('#schoolArrivalOverlay');
    const instruction = this.container.querySelector('#wrapperInstruction');
    const speech = this.container.querySelector('#kiranBusSpeech');

    if (windowFrame) windowFrame.style.display = 'none';
    if (busCabin) busCabin.style.display = 'none';

    if (schoolOverlay) {
      schoolOverlay.style.display = 'flex';
      schoolOverlay.classList.add('scene-slide-fade');
    }

    if (instruction) {
      instruction.textContent = "You arrived at school! Drop the saved chocolate wrapper into the Dry Waste Bin!";
    }

    // Re-create draggable wrapper for disposal
    const station = this.container.querySelector('.school-bin-station');
    if (station && !document.getElementById('savedWrapperProp')) {
      const savedWrap = document.createElement('div');
      savedWrap.id = 'savedWrapperProp';
      savedWrap.className = 'draggable-wrapper-prop wrapper-at-school';
      savedWrap.draggable = true;
      savedWrap.innerHTML = `
        <div class="wrapper-foil-graphic">
          ${getSvgIcon('wrapper', { size: 24 })}
          <span class="foil-badge">CHOC-O</span>
        </div>
        <span class="wrapper-drag-hint">Drag into Bin</span>
      `;
      savedWrap.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', 'saved_wrapper');
      });
      savedWrap.addEventListener('click', () => {
        this.handleRecycleAtSchool();
      });
      station.parentNode.insertBefore(savedWrap, station);
    }
  }

  handleRecycleAtSchool() {
    if (this.isWrapperRecycled) return;
    this.isWrapperRecycled = true;

    this.soundSystem.playBinChomp();
    this.soundSystem.playPositive();

    const savedWrap = this.container.querySelector('#savedWrapperProp');
    if (savedWrap) savedWrap.remove();

    const bin = this.container.querySelector('.recycle-bin-blue');
    if (bin) {
      bin.classList.add('bin-chomping-anim');
      setTimeout(() => bin.classList.remove('bin-chomping-anim'), 500);
    }

    const successBanner = this.container.querySelector('#wrapperSuccessBanner');
    if (successBanner) {
      successBanner.textContent = "Wrapper safely binned at school! Zero litter on the road! (+8⚡)";
      successBanner.style.display = 'flex';
    }

    const actions = this.container.querySelector('#completeActions');
    if (actions) actions.style.display = 'flex';

    if (this.onActionSuccess) {
      this.onActionSuccess(8, 'wrapper_guardian');
    }
  }

  destroy() {}
}
