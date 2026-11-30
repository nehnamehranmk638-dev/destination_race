/**
 * mascot.js - Flat vector cartoon mascot "Kiran", the Eco-Guide boy
 * Features 3 distinct emotional states (neutral, happy, sad/stumble)
 * Consistent Duolingo-inspired rounded art style, warm palette and friendly expressions.
 */

export function getMascotSvg(mood = 'neutral', options = {}) {
  const {
    size = 180,
    animate = true,
    className = 'mascot-svg'
  } = options;

  // Shared colors
  const skin = '#FFDFBF';
  const skinShadow = '#F5C6A0';
  const hair = '#3E2723';
  const cap = '#27AE60';
  const capDark = '#1E8449';
  const capBrim = '#2ECC71';
  const shirt = '#F1C40F';
  const shirtTrim = '#27AE60';
  const shirtShadow = '#D4AC0D';
  const cheeks = '#FF9999';

  let mouthSvg = '';
  let eyesSvg = '';
  let armsSvg = '';
  let extrasSvg = '';
  let moodClass = `mascot-${mood}`;

  if (mood === 'happy') {
    // Joyful curved shut eyes (^ _ ^), big open grin with tongue, sparkles, cheering arms
    eyesSvg = `
      <!-- Happy curved eyes -->
      <path d="M 68 85 Q 78 72 88 85" stroke="#2C3E50" stroke-width="4.5" stroke-linecap="round" fill="none" />
      <path d="M 112 85 Q 122 72 132 85" stroke="#2C3E50" stroke-width="4.5" stroke-linecap="round" fill="none" />
      <ellipse cx="66" cy="93" rx="6" ry="4" fill="${cheeks}" opacity="0.75" />
      <ellipse cx="134" cy="93" rx="6" ry="4" fill="${cheeks}" opacity="0.75" />
    `;
    mouthSvg = `
      <!-- Beaming open smile with pink tongue -->
      <path d="M 82 100 Q 100 126 118 100 Z" fill="#C0392B" stroke="#2C3E50" stroke-width="3" />
      <path d="M 88 112 Q 100 125 112 112 Q 100 106 88 112 Z" fill="#FF7675" />
      <path d="M 86 100 Q 100 104 114 100" stroke="#FFF" stroke-width="3" stroke-linecap="round" fill="none" />
    `;
    armsSvg = `
      <!-- Joyful arms raised / victory thumbs up -->
      <path d="M 50 148 Q 28 128 32 108 Q 36 96 48 102 Q 52 114 62 136 Z" fill="${skin}" stroke="#2C3E50" stroke-width="3" />
      <circle cx="34" cy="100" r="8" fill="${skin}" stroke="#2C3E50" stroke-width="2.5" />
      <path d="M 150 148 Q 172 128 168 108 Q 164 96 152 102 Q 148 114 138 136 Z" fill="${skin}" stroke="#2C3E50" stroke-width="3" />
      <circle cx="166" cy="100" r="8" fill="${skin}" stroke="#2C3E50" stroke-width="2.5" />
    `;
    extrasSvg = `
      <!-- Sparkling victory stars -->
      <g class="sparkle-star star-1">
        <polygon points="30,55 33,65 43,68 33,71 30,81 27,71 17,68 27,65" fill="#F1C40F" />
      </g>
      <g class="sparkle-star star-2">
        <polygon points="170,55 173,65 183,68 173,71 170,81 167,71 157,68 167,65" fill="#2ECC71" />
      </g>
      <circle cx="45" cy="45" r="3" fill="#3498DB" />
      <circle cx="155" cy="45" r="3" fill="#E67E22" />
    `;
  } else if (mood === 'sad') {
    // Stumble / concerned expression: tilted mouth, worried eyes, sweat drop, scratching head
    eyesSvg = `
      <!-- Worried tilted eyebrows and wide concerned eyes -->
      <path d="M 68 76 Q 78 82 88 78" stroke="#2C3E50" stroke-width="3.5" stroke-linecap="round" fill="none" />
      <path d="M 112 78 Q 122 82 132 76" stroke="#2C3E50" stroke-width="3.5" stroke-linecap="round" fill="none" />
      <circle cx="78" cy="88" r="7" fill="#2C3E50" />
      <circle cx="76" cy="86" r="2.5" fill="#FFF" />
      <circle cx="122" cy="88" r="7" fill="#2C3E50" />
      <circle cx="120" cy="86" r="2.5" fill="#FFF" />
      <ellipse cx="66" cy="96" rx="5" ry="3" fill="${cheeks}" opacity="0.4" />
      <ellipse cx="134" cy="96" rx="5" ry="3" fill="${cheeks}" opacity="0.4" />
    `;
    mouthSvg = `
      <!-- Worried wavy stumble mouth -->
      <path d="M 86 112 Q 94 104 102 110 Q 110 114 116 108" stroke="#2C3E50" stroke-width="3.5" stroke-linecap="round" fill="none" />
    `;
    armsSvg = `
      <!-- One hand scratching back of cap, other shyly folded -->
      <path d="M 50 148 Q 38 160 52 172 Q 62 172 70 156 Z" fill="${skin}" stroke="#2C3E50" stroke-width="3" />
      <path d="M 150 148 Q 170 128 152 78 Q 142 76 136 86 Q 142 110 138 142 Z" fill="${skin}" stroke="#2C3E50" stroke-width="3" />
      <circle cx="145" cy="74" r="8" fill="${skin}" stroke="#2C3E50" stroke-width="2.5" />
    `;
    extrasSvg = `
      <!-- Cartoon sweat drop -->
      <g class="stumble-sweat">
        <path d="M 148 52 C 148 45 142 38 142 38 C 142 38 136 45 136 52 C 136 57 141 60 144 60 C 147 60 148 57 148 52 Z" fill="#3498DB" />
        <ellipse cx="142" cy="50" rx="1.5" ry="3" fill="#FFF" opacity="0.8" />
      </g>
    `;
  } else {
    // Neutral / friendly guide pose: warm smile, bright curious eyes, waving hand
    eyesSvg = `
      <!-- Bright curious eyes with highlight -->
      <path d="M 68 76 Q 78 72 88 75" stroke="#2C3E50" stroke-width="3.5" stroke-linecap="round" fill="none" />
      <path d="M 112 75 Q 122 72 132 76" stroke="#2C3E50" stroke-width="3.5" stroke-linecap="round" fill="none" />
      <ellipse cx="78" cy="87" rx="7.5" ry="8.5" fill="#2C3E50" />
      <circle cx="76" cy="84" r="3" fill="#FFF" />
      <circle cx="81" cy="90" r="1.5" fill="#FFF" />
      <ellipse cx="122" cy="87" rx="7.5" ry="8.5" fill="#2C3E50" />
      <circle cx="120" cy="84" r="3" fill="#FFF" />
      <circle cx="125" cy="90" r="1.5" fill="#FFF" />
      <ellipse cx="66" cy="95" rx="6" ry="3.5" fill="${cheeks}" opacity="0.6" />
      <ellipse cx="134" cy="95" rx="6" ry="3.5" fill="${cheeks}" opacity="0.6" />
    `;
    mouthSvg = `
      <!-- Warm, friendly smile -->
      <path d="M 88 104 Q 100 118 112 104" stroke="#2C3E50" stroke-width="3.5" stroke-linecap="round" fill="none" />
      <path d="M 92 106 Q 100 114 108 106 Z" fill="#FF7675" opacity="0.5" />
    `;
    armsSvg = `
      <!-- Friendly wave left, rested right -->
      <path d="M 50 148 Q 28 132 30 112 Q 34 102 44 106 Q 48 118 60 140 Z" fill="${skin}" stroke="#2C3E50" stroke-width="3" />
      <circle cx="32" cy="106" r="7.5" fill="${skin}" stroke="#2C3E50" stroke-width="2" />
      <path d="M 150 148 Q 166 160 154 174 Q 144 174 136 156 Z" fill="${skin}" stroke="#2C3E50" stroke-width="3" />
    `;
    extrasSvg = '';
  }

  return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220" width="${size}" height="${size * 1.1}" class="${className} ${moodClass}">
      <defs>
        <radialGradient id="kiranGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#E8F8F5" stop-opacity="0.8"/>
          <stop offset="100%" stop-color="#E8F8F5" stop-opacity="0"/>
        </radialGradient>
        <filter id="softShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="4" stdDeviation="3" flood-color="#2C3E50" flood-opacity="0.15" />
        </filter>
      </defs>

      <!-- Soft aura background -->
      <circle cx="100" cy="110" r="90" fill="url(#kiranGlow)" />

      ${extrasSvg}

      <g filter="url(#softShadow)">
        <!-- Neck -->
        <rect x="91" y="125" width="18" height="15" rx="4" fill="${skinShadow}" />

        <!-- Ears -->
        <circle cx="56" cy="88" r="9" fill="${skin}" stroke="#2C3E50" stroke-width="2.5" />
        <circle cx="56" cy="88" r="4.5" fill="${skinShadow}" />
        <circle cx="144" cy="88" r="9" fill="${skin}" stroke="#2C3E50" stroke-width="2.5" />
        <circle cx="144" cy="88" r="4.5" fill="${skinShadow}" />

        <!-- Head Base -->
        <path d="M 60 85 C 60 55 75 42 100 42 C 125 42 140 55 140 85 C 140 115 125 132 100 132 C 75 132 60 115 60 85 Z"
              fill="${skin}" stroke="#2C3E50" stroke-width="3" />

        <!-- Hair locks peeking below cap -->
        <path d="M 58 75 Q 52 82 58 88" stroke="${hair}" stroke-width="4" stroke-linecap="round" fill="none" />
        <path d="M 142 75 Q 148 82 142 88" stroke="${hair}" stroke-width="4" stroke-linecap="round" fill="none" />
        <path d="M 72 58 Q 80 66 85 58 Q 95 68 105 58 Q 115 66 125 56" fill="${hair}" />

        <!-- Eyes and Face expressions -->
        ${eyesSvg}

        <!-- Cute small nose -->
        <path d="M 98 94 Q 102 97 101 100" stroke="#E59866" stroke-width="2.5" stroke-linecap="round" fill="none" />

        <!-- Mouth -->
        ${mouthSvg}

        <!-- Eco Scout Cap -->
        <!-- Cap dome -->
        <path d="M 58 56 C 58 26 80 18 100 18 C 120 18 142 26 142 56 Z" fill="${cap}" stroke="#2C3E50" stroke-width="3" />
        <path d="M 68 38 C 82 26 118 26 132 38" stroke="${capDark}" stroke-width="4" stroke-linecap="round" fill="none" />

        <!-- Cap Visor / Brim -->
        <path d="M 50 56 C 50 50 75 48 100 48 C 125 48 150 50 150 56 C 150 63 125 66 100 66 C 75 66 50 63 50 56 Z"
              fill="${capBrim}" stroke="#2C3E50" stroke-width="3" />

        <!-- Golden Leaf Eco Badge on Cap -->
        <circle cx="100" cy="36" r="10" fill="#F1C40F" stroke="#B7950B" stroke-width="1.5" />
        <!-- Leaf symbol inside badge -->
        <path d="M 96 39 C 96 33 103 31 104 31 C 104 31 105 38 101 41 Z" fill="${cap}" />

        <!-- Body / Shirt -->
        <path d="M 65 136 L 55 185 L 145 185 L 135 136 Q 100 142 65 136 Z"
              fill="${shirt}" stroke="#2C3E50" stroke-width="3" />

        <!-- Shirt Collar & Green Trim -->
        <path d="M 85 136 L 100 152 L 115 136" fill="${shirtTrim}" stroke="#2C3E50" stroke-width="2.5" />
        <polygon points="90,136 100,150 82,142" fill="${shirtTrim}" />
        <polygon points="110,136 100,150 118,142" fill="${shirtTrim}" />

        <!-- Eco badge on shirt -->
        <circle cx="120" cy="160" r="6" fill="#2ECC71" stroke="#27AE60" stroke-width="1" />
        <path d="M 118 160 L 120 163 L 123 158" stroke="#FFF" stroke-width="1.5" stroke-linecap="round" fill="none" />

        <!-- Arms -->
        ${armsSvg}
      </g>
    </svg>
  `;
}

/**
 * Avatar pin that stands on the interactive map checkpoint
 */
export function getAvatarPinSvg(mood = 'neutral') {
  return `
    <div class="avatar-marker avatar-${mood}">
      <div class="avatar-speech-bubble" id="avatarSpeechBubble">
        <span class="bubble-dot"></span>
        <span class="bubble-text">Ready!</span>
      </div>
      <div class="avatar-character">
        ${getMascotSvg(mood, { size: 76, className: 'map-avatar-svg' })}
      </div>
      <div class="avatar-shadow"></div>
    </div>
  `;
}
