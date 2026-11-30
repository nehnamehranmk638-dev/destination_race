import { MAP_NODES, getMapScenerySvg, getNodeIconSvg } from '../assets/mapElements.js';
import { getAvatarPinSvg } from '../assets/mascot.js';
import { GateManager } from '../engine/GateManager.js';

export class MapRenderer {
  constructor({ container, stepManager, energyMeter, soundSystem, onSelectStep, onGateLocked, t }) {
    this.container = container;
    this.stepManager = stepManager;
    this.energyMeter = energyMeter;
    this.soundSystem = soundSystem;
    this.onSelectStep = onSelectStep;
    this.onGateLocked = onGateLocked;
    this.t = t; // Localization function
    this.avatarElement = null;
    this.nodeElements = new Map();
  }

  render() {
    this.container.innerHTML = `
      <div class="map-view-wrapper">
        <div class="map-board-card">
          <!-- Background SVG scenery & winding path -->
          <div class="map-scenery-container">
            ${getMapScenerySvg()}
          </div>

          <!-- Interactive checkpoints overlay -->
          <div class="map-nodes-layer" id="mapNodesLayer">
            ${this.renderNodesHtml()}
            <!-- Dynamic Avatar token sitting on path -->
            <div class="map-avatar-container" id="mapAvatarContainer">
              ${getAvatarPinSvg('neutral')}
            </div>
          </div>
        </div>
      </div>
    `;

    this.avatarElement = this.container.querySelector('#mapAvatarContainer');
    this.attachEvents();
    this.updateState();
  }

  renderNodesHtml() {
    const totalW = 540;
    const totalH = 960;
    const currentEnergy = this.energyMeter ? this.energyMeter.getEnergy() : 50;

    return MAP_NODES.map((node, index) => {
      const leftPercent = ((node.x / totalW) * 100).toFixed(2);
      const topPercent = ((node.y / totalH) * 100).toFixed(2);
      const status = this.stepManager.getStepStatus(index);
      const stepNumber = index + 1;
      const title = this.t(node.labelKey);
      const location = this.t(node.locationKey);

      // Check if sequence-unlocked but energy-gated
      const reqEnergy = GateManager.getRequiredEnergy(index);
      const isCompleted = this.stepManager.completedSteps.has(node.id);
      const isGated = !isCompleted && status !== 'locked' && currentEnergy < reqEnergy;

      return `
        <div class="map-node-wrapper node-${status} ${isGated ? 'node-energy-gated' : ''}" 
             data-index="${index}" 
             data-id="${node.id}"
             style="left: ${leftPercent}%; top: ${topPercent}%;">
          
          <!-- Node Button -->
          <button type="button" 
                  class="map-node-btn node-btn-${status} ${isGated ? 'btn-energy-gated' : ''}" 
                  aria-label="${title}"
                  data-index="${index}">
            <span class="node-number-badge">${stepNumber}</span>
            <div class="node-icon-inner">
              ${getNodeIconSvg(node.iconType, status)}
            </div>
            ${status === 'current' ? '<span class="pulse-beacon"></span>' : ''}
            ${isGated ? `<span class="node-gate-req-pill">Need ${reqEnergy}⚡</span>` : ''}
          </button>

          <!-- Node Location Pill -->
          <div class="node-label-pill">
            <span class="node-loc-name">${location}</span>
          </div>
        </div>
      `;
    }).join('');
  }

  attachEvents() {
    const nodeButtons = this.container.querySelectorAll('.map-node-btn');
    nodeButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const index = parseInt(btn.dataset.index, 10);
        this.handleNodeClick(index, btn);
      });
    });
  }

  handleNodeClick(index, buttonElement) {
    const status = this.stepManager.getStepStatus(index);
    const step = this.stepManager.getStep(index);
    const isCompleted = step ? this.stepManager.completedSteps.has(step.id) : false;

    if (status === 'locked') {
      this.soundSystem.playGateLocked();
      buttonElement.classList.add('node-shake-locked');
      setTimeout(() => buttonElement.classList.remove('node-shake-locked'), 450);
      return;
    }

    // Gate threshold check (if not previously completed)
    if (!isCompleted && this.energyMeter) {
      const currentEnergy = this.energyMeter.getEnergy();
      const gateCheck = GateManager.checkGate(index, currentEnergy);
      if (gateCheck.isLocked) {
        this.soundSystem.playGateLocked();
        if (this.onGateLocked) {
          const completedStepObjs = [];
          this.stepManager.steps.forEach((s) => {
            if (this.stepManager.completedSteps.has(s.id)) {
              completedStepObjs.push(s);
            }
          });
          this.onGateLocked({
            levelIndex: index,
            requiredEnergy: gateCheck.requiredEnergy,
            currentEnergy: gateCheck.currentEnergy,
            deficit: gateCheck.deficit,
            completedSteps: completedStepObjs
          });
        }
        return;
      }
    }

    // Play click sound
    this.soundSystem.playClick();

    // Trigger step selection
    if (this.onSelectStep) {
      this.onSelectStep(index);
    }
  }

  updateState(avatarMood = 'neutral') {
    const totalW = 540;
    const totalH = 960;
    const currentIndex = this.stepManager.getCurrentIndex();
    const currentNode = MAP_NODES[currentIndex] || MAP_NODES[0];

    // Update avatar position smoothly
    if (this.avatarElement) {
      const leftPercent = ((currentNode.x / totalW) * 100).toFixed(2);
      const topPercent = ((currentNode.y / totalH) * 100).toFixed(2);
      
      this.avatarElement.style.left = `${leftPercent}%`;
      this.avatarElement.style.top = `${topPercent}%`;

      // Update avatar graphic if mood changed
      this.avatarElement.innerHTML = getAvatarPinSvg(avatarMood);

      // Update speech bubble text
      const speechBubble = this.avatarElement.querySelector('.bubble-text');
      if (speechBubble) {
        if (currentIndex === 0 && this.stepManager.completedSteps.size === 0) {
          speechBubble.textContent = this.t('app.tapToOpen') || 'Tap to play!';
        } else if (this.stepManager.isDayFinished()) {
          speechBubble.textContent = 'Day Complete!';
        } else {
          speechBubble.textContent = `Step ${currentIndex + 1}`;
        }
      }
    }

    const currentEnergy = this.energyMeter ? this.energyMeter.getEnergy() : 50;

    // Update all node visual states
    MAP_NODES.forEach((node, idx) => {
      const wrapper = this.container.querySelector(`.map-node-wrapper[data-index="${idx}"]`);
      if (wrapper) {
        const status = this.stepManager.getStepStatus(idx);
        const reqEnergy = GateManager.getRequiredEnergy(idx);
        const isCompleted = this.stepManager.completedSteps.has(node.id);
        const isGated = !isCompleted && status !== 'locked' && currentEnergy < reqEnergy;

        wrapper.className = `map-node-wrapper node-${status} ${isGated ? 'node-energy-gated' : ''}`;
        
        const btn = wrapper.querySelector('.map-node-btn');
        if (btn) {
          btn.className = `map-node-btn node-btn-${status} ${isGated ? 'btn-energy-gated' : ''}`;
          
          const iconInner = btn.querySelector('.node-icon-inner');
          if (iconInner) {
            iconInner.innerHTML = getNodeIconSvg(node.iconType, status);
          }

          const existingPulse = btn.querySelector('.pulse-beacon');
          if (status === 'current' && !existingPulse) {
            const pulse = document.createElement('span');
            pulse.className = 'pulse-beacon';
            btn.appendChild(pulse);
          } else if (status !== 'current' && existingPulse) {
            existingPulse.remove();
          }

          // Dynamic Gate Requirement Pill
          let reqPill = btn.querySelector('.node-gate-req-pill');
          if (isGated) {
            if (!reqPill) {
              reqPill = document.createElement('span');
              reqPill.className = 'node-gate-req-pill';
              btn.appendChild(reqPill);
            }
            reqPill.textContent = `Need ${reqEnergy}⚡`;
          } else if (reqPill) {
            reqPill.remove();
          }
        }
      }
    });
  }

  // Called when localized language switches
  updateLocalization(t) {
    this.t = t;
    this.render();
  }
}
