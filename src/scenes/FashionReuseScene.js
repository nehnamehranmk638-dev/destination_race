import { getMascotSvg } from '../assets/mascot.js';
import { getSvgIcon } from '../assets/svgIcons.js';

export class FashionReuseScene {
  constructor({ container, soundSystem, onActionSuccess, onActionMistake, onComplete }) {
    this.container = container;
    this.soundSystem = soundSystem;
    this.onActionSuccess = onActionSuccess;
    this.onActionMistake = onActionMistake;
    this.onComplete = onComplete;

    this.isStyled = false;
  }

  mount() {
    this.container.innerHTML = `
      <div class="interactive-scene scene-fashion-reuse">
        <div class="scene-header-prompt">
          <span class="prompt-badge">Level 6 • Fashion Without Waste</span>
          <h3 class="scene-instruction" id="fashionInstruction">
            Your favorite comfy cotton shirt has slightly faded color. What will you do?
          </h3>
        </div>

        <div class="interactive-stage stage-wardrobe">
          
          <!-- Bedroom Mirror & Mascot Guide -->
          <div class="kiran-wardrobe-avatar">
            <div class="mascot-bedroom-wrap" id="bedroomMascotWrap">
              ${getMascotSvg('neutral', { size: 130 })}
            </div>
            <div class="character-speech-bubble" id="fashionSpeech">
              "It's my favorite shirt, but the color looks a little bit faded..."
            </div>
          </div>

          <!-- Wardrobe Decision Arena -->
          <div class="wardrobe-decision-grid">
            
            <!-- Option 1: Discard & Buy New (FAST FASHION - INCORRECT) -->
            <div class="wardrobe-choice-card choice-discard" id="cardDiscard" tabindex="0" role="button">
              <div class="card-icon-area">
                ${getSvgIcon('trash_bin', { size: 40 })}
              </div>
              <strong class="choice-title">Discard & Buy New</strong>
              <p class="choice-desc">Throw it in the trash and demand a brand new shirt</p>
              <button type="button" class="btn-fashion-action btn-danger-action" id="btnDiscardShirt">
                Throw Away
              </button>
            </div>

            <!-- Option 2: Rock the Vintage Look & Keep Wearing (CIRCULAR - CORRECT) -->
            <div class="wardrobe-choice-card choice-reuse" id="cardReuse" tabindex="0" role="button">
              <div class="card-icon-area">
                ${getSvgIcon('faded_shirt', { size: 40 })}
              </div>
              <strong class="choice-title">Keep Wearing It!</strong>
              <p class="choice-desc">Still intact, super comfortable, and rocks a vintage vibe</p>
              <button type="button" class="btn-fashion-action btn-success-action" id="btnWearShirt">
                Wear With Pride
              </button>
            </div>

          </div>

          <!-- Styling Mirror Experience (Active when wearing chosen) -->
          <div class="styling-mirror-experience" id="stylingMirrorExp" style="display: none;">
            <div class="full-length-mirror-frame">
              <div class="mirror-avatar-reflection" id="mirrorReflection">
                ${getMascotSvg('happy', { size: 150 })}
                <div class="cool-sunglasses-prop" id="coolGlasses">
                  ${getSvgIcon('sunglasses', { size: 36 })}
                </div>
                <div class="eco-badge-patch-prop">VINTAGE HERO</div>
              </div>
            </div>
            <div class="style-praise-card">
              <h4>Eco Style Icon!</h4>
              <p>Extending a shirt's life by 9 months reduces carbon and water footprint by 30%!</p>
            </div>
          </div>

          <!-- Alert / Feedback Banners -->
          <div class="scene-alert-banner alert-warning" id="fashionAlertBanner" style="display: none;"></div>
          <div class="scene-alert-banner alert-success" id="fashionSuccessBanner" style="display: none;"></div>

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
    const discardBtn = this.container.querySelector('#btnDiscardShirt');
    const wearBtn = this.container.querySelector('#btnWearShirt');
    const nextBtn = this.container.querySelector('#btnNextLevel');

    if (discardBtn) {
      discardBtn.addEventListener('click', () => this.handleDiscard());
    }

    if (wearBtn) {
      wearBtn.addEventListener('click', () => this.handleKeepWearing());
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        this.soundSystem.playClick();
        if (this.onComplete) this.onComplete();
      });
    }
  }

  handleDiscard() {
    this.soundSystem.playNegative();

    const card = this.container.querySelector('#cardDiscard');
    const warnBanner = this.container.querySelector('#fashionAlertBanner');
    const speech = this.container.querySelector('#fashionSpeech');
    const avatar = this.container.querySelector('#bedroomMascotWrap');

    if (card) {
      card.classList.add('item-shake-rejected');
      setTimeout(() => card.classList.remove('item-shake-rejected'), 600);
    }

    if (avatar) avatar.innerHTML = getMascotSvg('sad', { size: 130 });
    if (speech) speech.textContent = "Wait! Fast fashion creates mountains of textile waste!";

    if (warnBanner) {
      warnBanner.textContent = "Fast fashion warning! Making 1 cotton shirt takes 2,700 liters of water. Wear clothes as long as possible! (-10⚡)";
      warnBanner.style.display = 'block';
    }

    if (this.onActionMistake) this.onActionMistake(-10);
  }

  handleKeepWearing() {
    if (this.isStyled) return;
    this.isStyled = true;

    this.soundSystem.playPositive();
    this.soundSystem.playClothFold();

    const decisionGrid = this.container.querySelector('.wardrobe-decision-grid');
    const mirrorExp = this.container.querySelector('#stylingMirrorExp');
    const warnBanner = this.container.querySelector('#fashionAlertBanner');
    const successBanner = this.container.querySelector('#fashionSuccessBanner');
    const speech = this.container.querySelector('#fashionSpeech');
    const avatar = this.container.querySelector('#bedroomMascotWrap');
    const instruction = this.container.querySelector('#fashionInstruction');

    if (warnBanner) warnBanner.style.display = 'none';
    if (decisionGrid) decisionGrid.style.display = 'none';
    if (mirrorExp) {
      mirrorExp.style.display = 'flex';
      mirrorExp.classList.add('drawer-slide-up');
    }

    if (instruction) instruction.textContent = "Looking fresh! Wearing pre-loved clothes saves huge water and carbon resources!";
    if (avatar) avatar.innerHTML = getMascotSvg('happy', { size: 130 });
    if (speech) speech.textContent = "Vintage style rocks! It fits perfectly and keeps textile waste out of landfills!";

    if (successBanner) {
      successBanner.textContent = "Circular fashion hero! Reusing clothes prevents landfill waste! (+8⚡)";
      successBanner.style.display = 'flex';
    }

    const actions = this.container.querySelector('#completeActions');
    if (actions) actions.style.display = 'flex';

    if (this.onActionSuccess) {
      this.onActionSuccess(8, 'reuse_champion');
    }
  }

  destroy() {}
}
