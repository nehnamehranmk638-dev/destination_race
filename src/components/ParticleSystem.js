/**
 * ParticleSystem.js - Lightweight DOM/Canvas particle generator
 * Creates vibrant confetti bursts for correct answers & win screen,
 * floating energy pills (+10 / -10), and screen wobble shakes for stumbles.
 */
export class ParticleSystem {
  constructor(container = document.body) {
    this.container = container;
  }

  createConfetti(x, y, count = 35) {
    const colors = ['#2ECC71', '#F1C40F', '#3498DB', '#E74C3C', '#9B59B6', '#1ABC9C'];
    const originX = x ?? window.innerWidth / 2;
    const originY = y ?? window.innerHeight / 2;

    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      particle.className = 'confetti-particle';
      const color = colors[Math.floor(Math.random() * colors.length)];
      const size = Math.random() * 8 + 6;
      const angle = Math.random() * Math.PI * 2;
      const velocity = Math.random() * 180 + 80;
      const vx = Math.cos(angle) * velocity;
      const vy = Math.sin(angle) * velocity - 60; // Upward bias
      const rot = Math.random() * 360;

      particle.style.cssText = `
        position: fixed;
        left: ${originX}px;
        top: ${originY}px;
        width: ${size}px;
        height: ${size * (Math.random() > 0.5 ? 1.4 : 1)}px;
        background-color: ${color};
        border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
        pointer-events: none;
        z-index: 9999;
        transform: translate(0, 0) rotate(${rot}deg);
        transition: transform 1s cubic-bezier(0.25, 1, 0.5, 1), opacity 1s ease-out;
        opacity: 1;
      `;

      this.container.appendChild(particle);

      // Trigger movement next frame
      requestAnimationFrame(() => {
        particle.style.transform = `translate(${vx}px, ${vy + 120}px) rotate(${rot + 420}deg)`;
        particle.style.opacity = '0';
      });

      // Remove after animation
      setTimeout(() => {
        if (particle.parentNode) {
          particle.parentNode.removeChild(particle);
        }
      }, 1050);
    }
  }

  showEnergyFloatingDelta(x, y, delta) {
    const pill = document.createElement('div');
    const isPositive = delta > 0;
    pill.className = `floating-energy-pill ${isPositive ? 'pill-positive' : 'pill-negative'}`;
    pill.innerHTML = `
      <span class="pill-icon">${isPositive ? '⚡+' : '⚡'}</span>
      <span class="pill-text">${delta}</span>
    `;

    pill.style.cssText = `
      position: fixed;
      left: ${x}px;
      top: ${y}px;
      transform: translate(-50%, -50%);
      pointer-events: none;
      z-index: 10000;
    `;

    this.container.appendChild(pill);

    requestAnimationFrame(() => {
      pill.classList.add('animate-float-fade');
    });

    setTimeout(() => {
      if (pill.parentNode) {
        pill.parentNode.removeChild(pill);
      }
    }, 1400);
  }

  triggerScreenWobble(element = document.querySelector('.scene-modal') || document.body) {
    element.classList.add('stumble-wobble');
    setTimeout(() => {
      element.classList.remove('stumble-wobble');
    }, 600);
  }
}
