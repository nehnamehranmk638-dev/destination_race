/**
 * BadgeManager - Tracks the 7 collectible Eco-Hero Badges
 */
export const BADGE_DEFINITIONS = [
  { id: 'water_saver', stepIndex: 0, title: 'Water Saver', iconName: 'water_saver', icon: '💧', desc: 'Saved 15L clean water by turning off running taps!' },
  { id: 'food_hero', stepIndex: 1, title: 'Food Hero', iconName: 'food_hero', icon: '🌱', desc: 'Segregated organic food scraps into green bio-bins for compost!' },
  { id: 'wrapper_guardian', stepIndex: 2, title: 'Wrapper Guardian', iconName: 'wrapper_guardian', icon: '🍬', desc: 'Prevented street litter by saving snack wrappers until a dry bin!' },
  { id: 'lunch_champion', stepIndex: 3, title: 'Waste-Free Lunch Champion', iconName: 'lunch_champion', icon: '🍱', desc: 'Portioned sensible meals and wasted zero food on your plate!' },
  { id: 'paper_guardian', stepIndex: 4, title: 'Paper Guardian', iconName: 'paper_guardian', icon: '⛵', desc: 'Saved trees and virgin paper by crafting origami from scrap paper!' },
  { id: 'reuse_champion', stepIndex: 5, title: 'Reuse Champion', iconName: 'reuse_champion', icon: '👕', desc: 'Extended clothing life and stood against fast-fashion waste!' },
  { id: 'swap_hero', stepIndex: 6, title: 'Swap Shop Hero', iconName: 'swap_hero', icon: '🤝', desc: 'Carefully checked, folded, and shared wearable pre-loved clothes!' }
];

export class BadgeManager {
  constructor() {
    this.unlockedBadges = new Set();
    this.listeners = new Set();
  }

  restoreBadges(badges) {
    this.unlockedBadges = new Set(badges || []);
    this.notify({ type: 'restored' });
  }

  unlockBadge(badgeId) {
    const badge = BADGE_DEFINITIONS.find(b => b.id === badgeId);
    if (!badge || this.unlockedBadges.has(badgeId)) return null;

    this.unlockedBadges.add(badgeId);
    this.notify({ type: 'badge_unlocked', badge });
    return badge;
  }

  unlockBadgeForStep(stepIndex) {
    const badge = BADGE_DEFINITIONS.find(b => b.stepIndex === stepIndex);
    if (badge) {
      return this.unlockBadge(badge.id);
    }
    return null;
  }

  hasBadge(badgeId) {
    return this.unlockedBadges.has(badgeId);
  }

  getUnlockedBadges() {
    return BADGE_DEFINITIONS.filter(b => this.unlockedBadges.has(b.id));
  }

  getAllBadges() {
    return BADGE_DEFINITIONS.map(b => ({
      ...b,
      isUnlocked: this.unlockedBadges.has(b.id)
    }));
  }

  isAllBadgesUnlocked() {
    return this.unlockedBadges.size >= BADGE_DEFINITIONS.length;
  }

  reset() {
    this.unlockedBadges.clear();
    this.notify({ type: 'reset' });
  }

  subscribe(cb) {
    this.listeners.add(cb);
    return () => this.listeners.delete(cb);
  }

  notify(event) {
    for (const listener of this.listeners) {
      try {
        listener(event);
      } catch (e) {
        console.error('BadgeManager subscriber error:', e);
      }
    }
  }
}
