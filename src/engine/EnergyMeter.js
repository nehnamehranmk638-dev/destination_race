/**
 * EnergyMeter - Manages player energy state (0 - 100, starts at 50)
 * Decoupled from rendering and DOM.
 */
export class EnergyMeter {
  constructor(initialEnergy = 50, maxEnergy = 100, minEnergy = 0) {
    this.initialEnergy = initialEnergy;
    this.maxEnergy = maxEnergy;
    this.minEnergy = minEnergy;
    this.current = initialEnergy;
    this.listeners = new Set();
  }

  getEnergy() {
    return this.current;
  }

  getPercentage() {
    return Math.round((this.current / this.maxEnergy) * 100);
  }

  isDepleted() {
    return this.current <= this.minEnergy;
  }

  isMax() {
    return this.current >= this.maxEnergy;
  }

  applyDelta(delta) {
    const previous = this.current;
    this.current = Math.min(this.maxEnergy, Math.max(this.minEnergy, this.current + delta));
    const effectiveDelta = this.current - previous;

    this.notify({
      current: this.current,
      previous,
      delta: effectiveDelta,
      requestedDelta: delta,
      percentage: this.getPercentage(),
      isDepleted: this.isDepleted()
    });

    return {
      current: this.current,
      delta: effectiveDelta,
      isDepleted: this.isDepleted()
    };
  }

  reset() {
    this.current = this.initialEnergy;
    this.notify({
      current: this.current,
      previous: this.current,
      delta: 0,
      percentage: this.getPercentage(),
      isDepleted: false,
      isReset: true
    });
  }

  setEnergy(value) {
    const previous = this.current;
    this.current = Math.min(this.maxEnergy, Math.max(this.minEnergy, value));
    this.notify({
      current: this.current,
      previous,
      delta: this.current - previous,
      percentage: this.getPercentage(),
      isDepleted: this.isDepleted()
    });
  }

  subscribe(callback) {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }

  notify(event) {
    for (const listener of this.listeners) {
      try {
        listener(event);
      } catch (err) {
        console.error('Error in EnergyMeter subscriber:', err);
      }
    }
  }
}
