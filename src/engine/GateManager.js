/**
 * GateManager - Manages minimum energy gate thresholds and bonus eco-missions
 */
export const GATE_THRESHOLDS = [
  50, // Level 1 (Starts with 50)
  52, // Level 2
  55, // Level 3
  58, // Level 4
  61, // Level 5
  64, // Level 6
  67  // Level 7
];

export class GateManager {
  static getRequiredEnergy(levelIndex) {
    return GATE_THRESHOLDS[levelIndex] || 50;
  }

  static checkGate(levelIndex, currentEnergy) {
    const required = GateManager.getRequiredEnergy(levelIndex);
    const isLocked = currentEnergy < required;
    return {
      isLocked,
      requiredEnergy: required,
      currentEnergy,
      deficit: Math.max(0, required - currentEnergy)
    };
  }

  static getBonusMissions() {
    return [
      {
        id: 'tap_catch',
        title: 'Turn Off Dripping Taps!',
        desc: 'Quick! 3 leaky faucets are dripping clean water. Click all 3 drops to tighten the seals!',
        reward: 3,
        icon: 'water_saver',
        targetCount: 3
      },
      {
        id: 'leaf_compost',
        title: 'Compost Leaf Sweep!',
        desc: 'Autumn leaves are falling! Tap the 3 dry leaves to sweep them into the compost pile!',
        reward: 3,
        icon: 'bio_compost',
        targetCount: 3
      },
      {
        id: 'wrapper_catch',
        title: 'Litter Patrol!',
        desc: 'Wind blew 3 snack wrappers towards the street drain! Tap them to catch them safely!',
        reward: 3,
        icon: 'wrapper_candy',
        targetCount: 3
      }
    ];
  }
}
