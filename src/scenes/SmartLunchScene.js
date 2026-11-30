import { getMascotSvg } from '../assets/mascot.js';
import { getSvgIcon } from '../assets/svgIcons.js';

export class SmartLunchScene {
  constructor({ container, soundSystem, onActionSuccess, onActionMistake, onComplete }) {
    this.container = container;
    this.soundSystem = soundSystem;
    this.onActionSuccess = onActionSuccess;
    this.onActionMistake = onActionMistake;
    this.onComplete = onComplete;

    this.portionCount = 0;
    this.isMealFinished = false;
  }

  mount() {
    this.container.innerHTML = `
      <div class="interactive-scene scene-smart-lunch">
        <div class="scene-header-prompt">
          <span class="prompt-badge">Level 4 • Smart Lunch</span>
          <h3 class="scene-instruction" id="lunchInstruction">
            Use the serving ladle to plate a sensible portion of food for lunch!
          </h3>
        </div>

        <div class="interactive-stage stage-canteen">
          <!-- Cafeteria Counter and Pots -->
          <div class="canteen-counter-station">
            
            <!-- Food Pot: Steaming Rice & Curry -->
            <div class="steaming-food-pot">
              <div class="pot-steam-clouds">
                <span class="steam-puff puff-1">${getSvgIcon('steaming_pot', { size: 28 })}</span>
              </div>
              <div class="pot-body-steel">
                <span class="pot-name">Nutritious Mid-Day Meal</span>
              </div>
              <!-- Interactive Ladle Scoop -->
              <button type="button" class="interactive-ladle-btn" id="btnScoopFood" title="Click to scoop a portion">
                <span class="ladle-icon-wrap">${getSvgIcon('ladle', { size: 18 })}</span>
                <span class="ladle-lbl">Scoop Portion</span>
              </button>
            </div>

            <!-- Lunch Tray and Plate -->
            <div class="canteen-tray-area">
              <div class="tray-surface">
                <div class="plate-compartment" id="mealPlate">
                  <div class="empty-plate-glow" id="plateGlow">Empty Plate</div>
                  <div class="food-mound" id="foodMound" style="display: none;"></div>
                </div>
              </div>
              <div class="portion-counter-pill" id="portionCounterPill">Portions Plated: 0</div>
            </div>

            <!-- Kiran Dining Avatar -->
            <div class="kiran-dining-avatar">
              <div class="mascot-dining-wrap" id="diningMascotWrap">
                ${getMascotSvg('neutral', { size: 125 })}
              </div>
              <div class="character-speech-bubble" id="diningSpeech">
                "Smells delicious! How much should I take?"
              </div>
            </div>

          </div>

          <!-- Cafeteria Action Buttons -->
          <div class="canteen-action-bar">
            <button type="button" class="btn-eat-meal" id="btnEatMeal" disabled>
              <span>Eat Lunch</span>
            </button>
          </div>

          <!-- Biobin Scrape Area (Visible on excess) -->
          <div class="biobin-scrape-station" id="biobinScrapeStation" style="display: none;">
            <div class="scrape-bin-card" id="scrapeBiobin" data-target="canteen_biobin">
              <span class="scrape-icon-wrap">${getSvgIcon('biobin', { size: 28 })}</span>
              <strong>Cafeteria Bio-Bin</strong>
              <span>Scrape leftovers here for composting</span>
            </div>
            <button type="button" class="btn-scrape-leftover" id="btnScrapeLeftover">
              Scrape Leftovers into Bio-Bin
            </button>
          </div>

          <!-- Alert / Feedback Banners -->
          <div class="scene-alert-banner alert-warning" id="lunchAlertBanner" style="display: none;"></div>
          <div class="scene-alert-banner alert-success" id="lunchSuccessBanner" style="display: none;"></div>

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
    const scoopBtn = this.container.querySelector('#btnScoopFood');
    const eatBtn = this.container.querySelector('#btnEatMeal');
    const scrapeBtn = this.container.querySelector('#btnScrapeLeftover');
    const nextBtn = this.container.querySelector('#btnNextLevel');

    if (scoopBtn) {
      scoopBtn.addEventListener('click', () => this.handleScoop());
    }

    if (eatBtn) {
      eatBtn.addEventListener('click', () => this.handleEat());
    }

    if (scrapeBtn) {
      scrapeBtn.addEventListener('click', () => this.handleScrape());
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        this.soundSystem.playClick();
        if (this.onComplete) this.onComplete();
      });
    }
  }

  handleScoop() {
    if (this.isMealFinished) return;
    this.portionCount++;

    this.soundSystem.playClick();

    const mound = this.container.querySelector('#foodMound');
    const plateGlow = this.container.querySelector('#plateGlow');
    const counter = this.container.querySelector('#portionCounterPill');
    const eatBtn = this.container.querySelector('#btnEatMeal');
    const speech = this.container.querySelector('#diningSpeech');

    if (plateGlow) plateGlow.style.display = 'none';
    if (mound) {
      mound.style.display = 'block';
      if (this.portionCount === 1) {
        mound.className = 'food-mound portion-small';
      } else if (this.portionCount === 2) {
        mound.className = 'food-mound portion-medium';
      } else {
        mound.className = 'food-mound portion-excess';
      }
    }

    if (counter) counter.textContent = `Portions Plated: ${this.portionCount}`;
    if (eatBtn) eatBtn.disabled = false;

    if (this.portionCount <= 2) {
      if (speech) speech.textContent = "Looks like a sensible meal! Ready to eat?";
    } else {
      if (speech) speech.textContent = "Whoa, that plate is overflowing! Are you sure you can finish all of that?";
    }
  }

  handleEat() {
    if (this.isMealFinished) return;
    this.isMealFinished = true;

    const scoopBtn = this.container.querySelector('#btnScoopFood');
    const eatBtn = this.container.querySelector('#btnEatMeal');
    const mound = this.container.querySelector('#foodMound');
    const speech = this.container.querySelector('#diningSpeech');
    const avatar = this.container.querySelector('#diningMascotWrap');
    const successBanner = this.container.querySelector('#lunchSuccessBanner');
    const warnBanner = this.container.querySelector('#lunchAlertBanner');
    const scrapeStation = this.container.querySelector('#biobinScrapeStation');
    const actions = this.container.querySelector('#completeActions');

    if (scoopBtn) scoopBtn.disabled = true;
    if (eatBtn) eatBtn.disabled = true;

    if (this.portionCount <= 2) {
      // SENSIBLE MEAL: NO FOOD WASTE
      this.soundSystem.playPositive();
      if (avatar) avatar.innerHTML = getMascotSvg('happy', { size: 125 });
      if (speech) speech.textContent = "Delicious and healthy! Clean plate with zero food waste!";

      if (mound) mound.className = 'food-mound portion-eaten-clean';

      if (successBanner) {
        successBanner.textContent = "Waste-free champion! Sensible portioning left zero food waste on your plate! (+8⚡)";
        successBanner.style.display = 'flex';
      }

      if (actions) actions.style.display = 'flex';

      if (this.onActionSuccess) {
        this.onActionSuccess(8, 'lunch_champion');
      }

    } else {
      // OVERFLOWING EXCESS: LEFTOVER FOOD WASTE
      this.soundSystem.playNegative();
      if (avatar) avatar.innerHTML = getMascotSvg('sad', { size: 125 });
      if (speech) speech.textContent = "My tummy is too full! I took more than I could finish...";

      if (mound) mound.className = 'food-mound portion-leftover-waste';

      if (warnBanner) {
        warnBanner.textContent = "Food waste alert! Heaping excess food wastes farmer labor, water, and fuel. (-10⚡)";
        warnBanner.style.display = 'block';
      }

      // Show scrape station to clean up properly
      if (scrapeStation) scrapeStation.style.display = 'flex';

      if (this.onActionMistake) this.onActionMistake(-10);
    }
  }

  handleScrape() {
    this.soundSystem.playBinChomp();
    const mound = this.container.querySelector('#foodMound');
    if (mound) mound.style.display = 'none';

    const scrapeStation = this.container.querySelector('#biobinScrapeStation');
    if (scrapeStation) scrapeStation.style.display = 'none';

    const speech = this.container.querySelector('#diningSpeech');
    if (speech) speech.textContent = "Leftovers sorted into bio-bin for compost. Next time, take only what you need!";

    const actions = this.container.querySelector('#completeActions');
    if (actions) actions.style.display = 'flex';

    if (this.onActionSuccess) {
      this.onActionSuccess(8, 'lunch_champion');
    }
  }

  destroy() {}
}
