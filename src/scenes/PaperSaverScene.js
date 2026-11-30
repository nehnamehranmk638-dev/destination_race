import { getMascotSvg } from '../assets/mascot.js';
import { getSvgIcon } from '../assets/svgIcons.js';

export class PaperSaverScene {
  constructor({ container, soundSystem, onActionSuccess, onActionMistake, onComplete }) {
    this.container = container;
    this.soundSystem = soundSystem;
    this.onActionSuccess = onActionSuccess;
    this.onActionMistake = onActionMistake;
    this.onComplete = onComplete;

    this.foldingStage = 0;
    this.isBoatFinished = false;
  }

  mount() {
    this.container.innerHTML = `
      <div class="interactive-scene scene-paper-saver">
        <div class="scene-header-prompt">
          <span class="prompt-badge">Level 5 • Paper Saver</span>
          <h3 class="scene-instruction" id="paperInstruction">
            It's free period! Choose paper from the desk to fold an origami paper boat!
          </h3>
        </div>

        <div class="interactive-stage stage-classroom">
          
          <!-- Character Desk Guide -->
          <div class="kiran-classroom-avatar">
            <div class="mascot-desk-wrap" id="paperMascotWrap">
              ${getMascotSvg('neutral', { size: 120 })}
            </div>
            <div class="character-speech-bubble" id="paperSpeech">
              "Let's make an awesome paper boat! Which paper should we use?"
            </div>
          </div>

          <!-- Classroom Desk Play Area -->
          <div class="classroom-desk-surface">
            
            <!-- Paper Selection Row -->
            <div class="paper-selection-row" id="paperSelectionRow">
              
              <!-- Paper Option 1: Fresh Clean Notebook (INCORRECT) -->
              <div class="paper-choice-card paper-fresh-card" id="paperFresh" tabindex="0" role="button" title="Tear page from new notebook">
                <div class="notebook-cover">
                  <div class="notebook-svg-wrap">
                    ${getSvgIcon('notebook', { size: 44 })}
                  </div>
                  <div class="notebook-label">
                    <strong>New Notebook</strong>
                    <span>Clean blank sheets</span>
                  </div>
                </div>
                <button type="button" class="btn-tear-page" id="btnTearPage">
                  Tear New Page
                </button>
              </div>

              <!-- Paper Option 2: Used Scrap Rough Paper (CORRECT) -->
              <div class="paper-choice-card paper-scrap-card" id="paperScrap" tabindex="0" role="button" title="Use rough scrap sheet">
                <div class="scrap-sheet-body">
                  <div class="scrap-svg-wrap">
                    ${getSvgIcon('scrap_paper', { size: 44 })}
                  </div>
                  <div class="scrap-label">
                    <strong>Used Rough Paper</strong>
                    <span>One-sided scratch sheet</span>
                  </div>
                </div>
                <button type="button" class="btn-use-scrap" id="btnUseScrap">
                  Use Scrap Sheet
                </button>
              </div>

            </div>

            <!-- Origami Crafting Board (Activated when scrap chosen) -->
            <div class="origami-crafting-mat" id="origamiMat" style="display: none;">
              <span class="mat-label">Origami Crafting Board</span>

              <!-- Interactive Folding Canvas -->
              <div class="folding-paper-visual" id="foldingPaperVisual">
                <!-- Stage 0: Flat Scrap Paper -->
                <div class="fold-stage stage-flat active" id="stageFlat">
                  <div class="paper-fold-centerline"></div>
                  <span class="tap-fold-hint">Tap "Fold in Half" below to start!</span>
                </div>

                <!-- Stage 1: Folded Triangle -->
                <div class="fold-stage stage-triangle" id="stageTriangle" style="display: none;">
                  <div class="triangle-crease"></div>
                </div>

                <!-- Stage 2: Finished Paper Boat -->
                <div class="fold-stage stage-boat" id="stageBoat" style="display: none;">
                  <div class="origami-boat-hero">
                    ${getSvgIcon('paper_boat', { size: 68 })}
                  </div>
                  <div class="boat-water-ripples">
                    <span></span><span></span><span></span>
                  </div>
                </div>
              </div>

              <div class="origami-step-controls" id="origamiControls">
                <button type="button" class="btn-fold-step" id="btnNextFold">
                  Fold Crease (1/3)
                </button>
              </div>
            </div>

          </div>

          <!-- Alert / Feedback Banners -->
          <div class="scene-alert-banner alert-warning" id="paperAlertBanner" style="display: none;"></div>
          <div class="scene-alert-banner alert-success" id="paperSuccessBanner" style="display: none;"></div>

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
    const tearBtn = this.container.querySelector('#btnTearPage');
    const freshCard = this.container.querySelector('#paperFresh');
    const useScrapBtn = this.container.querySelector('#btnUseScrap');
    const scrapCard = this.container.querySelector('#paperScrap');
    const nextFoldBtn = this.container.querySelector('#btnNextFold');
    const nextBtn = this.container.querySelector('#btnNextLevel');

    if (tearBtn) tearBtn.addEventListener('click', (e) => { e.stopPropagation(); this.handleTearFresh(); });
    if (freshCard) freshCard.addEventListener('click', () => this.handleTearFresh());

    if (useScrapBtn) useScrapBtn.addEventListener('click', (e) => { e.stopPropagation(); this.handleSelectScrap(); });
    if (scrapCard) scrapCard.addEventListener('click', () => this.handleSelectScrap());

    if (nextFoldBtn) nextFoldBtn.addEventListener('click', () => this.handleAdvanceFold());

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        this.soundSystem.playClick();
        if (this.onComplete) this.onComplete();
      });
    }
  }

  handleTearFresh() {
    // MISTAKE: Tearing fresh paper for fun
    this.soundSystem.playNegative();

    const avatar = this.container.querySelector('#paperMascotWrap');
    const speech = this.container.querySelector('#paperSpeech');
    const warnBanner = this.container.querySelector('#paperAlertBanner');
    const freshCard = this.container.querySelector('#paperFresh');

    if (freshCard) {
      freshCard.classList.add('item-shake-rejected');
      setTimeout(() => freshCard.classList.remove('item-shake-rejected'), 600);
    }

    if (avatar) avatar.innerHTML = getMascotSvg('sad', { size: 120 });
    if (speech) speech.textContent = "Wait! Fresh pages took trees and water to make. Save notebooks for studies!";

    if (warnBanner) {
      warnBanner.textContent = "Paper waste warning! Tearing crisp notebook pages for doodle crafts wastes valuable study paper. (-10⚡)";
      warnBanner.style.display = 'block';
    }

    if (this.onActionMistake) this.onActionMistake(-10);
  }

  handleSelectScrap() {
    this.soundSystem.playPaperFold();

    const selectionRow = this.container.querySelector('#paperSelectionRow');
    const origamiMat = this.container.querySelector('#origamiMat');
    const warnBanner = this.container.querySelector('#paperAlertBanner');
    const speech = this.container.querySelector('#paperSpeech');
    const avatar = this.container.querySelector('#paperMascotWrap');
    const instruction = this.container.querySelector('#paperInstruction');

    if (warnBanner) warnBanner.style.display = 'none';
    if (selectionRow) selectionRow.style.display = 'none';
    if (origamiMat) {
      origamiMat.style.display = 'flex';
      origamiMat.classList.add('drawer-slide-up');
    }

    if (instruction) instruction.textContent = "Now fold the scrap paper step-by-step to craft your boat!";
    if (avatar) avatar.innerHTML = getMascotSvg('happy', { size: 120 });
    if (speech) speech.textContent = "Awesome choice! Scrap paper makes the most epic origami boats!";
  }

  handleAdvanceFold() {
    this.foldingStage++;
    this.soundSystem.playPaperFold();

    const foldBtn = this.container.querySelector('#btnNextFold');
    const flat = this.container.querySelector('#stageFlat');
    const triangle = this.container.querySelector('#stageTriangle');
    const boat = this.container.querySelector('#stageBoat');
    const speech = this.container.querySelector('#paperSpeech');
    const successBanner = this.container.querySelector('#paperSuccessBanner');
    const actions = this.container.querySelector('#completeActions');

    if (this.foldingStage === 1) {
      if (flat) flat.style.display = 'none';
      if (triangle) {
        triangle.style.display = 'flex';
        triangle.classList.add('crease-pop');
      }
      if (foldBtn) foldBtn.textContent = "Fold Sails (2/3)";
      if (speech) speech.textContent = "Nice fold! Now pulling up the side wings...";
    } else if (this.foldingStage === 2) {
      if (triangle) triangle.style.display = 'none';
      if (boat) {
        boat.style.display = 'flex';
        boat.classList.add('boat-sail-animation');
      }
      if (foldBtn) foldBtn.style.display = 'none';

      // Boat Complete!
      this.soundSystem.playPositive();
      if (speech) speech.textContent = "Look at that paper boat sail! Zero virgin paper wasted!";

      if (successBanner) {
        successBanner.textContent = "Creative reuse champion! Origami boat crafted from scrap paper! (+8⚡)";
        successBanner.style.display = 'flex';
      }

      if (actions) actions.style.display = 'flex';

      if (this.onActionSuccess) {
        this.onActionSuccess(8, 'paper_guardian');
      }
    }
  }

  destroy() {}
}
