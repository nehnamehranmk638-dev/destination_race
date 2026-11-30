/**
 * StorageManager - Handles local progress persistence for Destination Race.
 * Saves and restores energy, checkpoints, choices, and earned badges across reloads.
 */

const STORAGE_KEY = 'destination_race_save_v2';

export class StorageManager {
  static saveState({ energy, currentIndex, unlockedIndex, completedSteps, unlockedBadges }) {
    try {
      const data = {
        energy,
        currentIndex,
        unlockedIndex,
        completedSteps: completedSteps instanceof Map ? Array.from(completedSteps.entries()) : Object.entries(completedSteps || {}),
        unlockedBadges: unlockedBadges instanceof Set ? Array.from(unlockedBadges) : Array.from(unlockedBadges || []),
        savedAt: Date.now()
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (err) {
      console.warn('StorageManager: Unable to save state', err);
    }
  }

  static loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (typeof parsed.energy === 'number' && typeof parsed.unlockedIndex === 'number') {
        return {
          energy: parsed.energy,
          currentIndex: parsed.currentIndex ?? parsed.unlockedIndex,
          unlockedIndex: parsed.unlockedIndex,
          completedSteps: new Map(parsed.completedSteps || []),
          unlockedBadges: new Set(parsed.unlockedBadges || [])
        };
      }
    } catch (err) {
      console.warn('StorageManager: Unable to load state', err);
    }
    return null;
  }

  static clearState() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (err) {
      console.warn('StorageManager: Unable to clear state', err);
    }
  }
}
