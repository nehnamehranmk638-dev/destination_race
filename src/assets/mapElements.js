/**
 * mapElements.js - Duolingo-style illustrated winding map path and landmark decorations.
 * Defines the 7 marker coordinates, SVG scenery, landmarks, and node states.
 */

export const MAP_NODES = [
  {
    stepIndex: 0,
    id: "step_1",
    x: 160,
    y: 840,
    labelKey: "step1.title",
    locationKey: "step1.location",
    iconType: "tap",
    landmark: "home_morning"
  },
  {
    stepIndex: 1,
    id: "step_2",
    x: 340,
    y: 720,
    labelKey: "step2.title",
    locationKey: "step2.location",
    iconType: "biobin",
    landmark: "kitchen_yard"
  },
  {
    stepIndex: 2,
    id: "step_3",
    x: 210,
    y: 580,
    labelKey: "step3.title",
    locationKey: "step3.location",
    iconType: "bus",
    landmark: "bus_stop"
  },
  {
    stepIndex: 3,
    id: "step_4",
    x: 420,
    y: 450,
    labelKey: "step4.title",
    locationKey: "step4.location",
    iconType: "canteen",
    landmark: "school_canteen"
  },
  {
    stepIndex: 4,
    id: "step_5",
    x: 260,
    y: 320,
    labelKey: "step5.title",
    locationKey: "step5.location",
    iconType: "origami",
    landmark: "school_class"
  },
  {
    stepIndex: 5,
    id: "step_6",
    x: 150,
    y: 200,
    labelKey: "step6.title",
    locationKey: "step6.location",
    iconType: "shirt",
    landmark: "home_evening"
  },
  {
    stepIndex: 6,
    id: "step_7",
    x: 370,
    y: 85,
    labelKey: "step7.title",
    locationKey: "step7.location",
    iconType: "swapshop",
    landmark: "swap_shop"
  }
];

export function getMapScenerySvg() {
  return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 960" class="map-svg-canvas" preserveAspectRatio="xMidYMid meet">
      <defs>
        <!-- Map terrain gradient -->
        <linearGradient id="mapBgGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#E8F8F5"/>
          <stop offset="35%" stop-color="#D4EFDF"/>
          <stop offset="70%" stop-color="#D5F5E3"/>
          <stop offset="100%" stop-color="#EAFAF1"/>
        </linearGradient>

        <!-- Path ribbon 3D gradient -->
        <linearGradient id="pathFill" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#F9E79F"/>
          <stop offset="100%" stop-color="#F5CBA7"/>
        </linearGradient>

        <filter id="mapShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#145A32" flood-opacity="0.12" />
        </filter>
      </defs>

      <!-- Lush green background base -->
      <rect x="0" y="0" width="540" height="960" fill="url(#mapBgGrad)"/>

      <!-- Organic landscape fields / color patches -->
      <path d="M 0 120 Q 140 80 280 140 Q 420 200 540 110 L 540 0 L 0 0 Z" fill="#D4EFDF" opacity="0.6"/>
      <path d="M 0 450 Q 180 400 360 480 Q 480 520 540 460 L 540 320 L 0 320 Z" fill="#A9DFBF" opacity="0.35"/>
      <path d="M 0 760 Q 220 720 380 790 Q 480 830 540 780 L 540 600 L 0 600 Z" fill="#D4EFDF" opacity="0.6"/>

      <!-- Floating friendly clouds -->
      <g class="map-cloud cloud-1" opacity="0.8">
        <path d="M 40 60 Q 60 40 85 55 Q 110 40 130 60 Q 140 75 125 90 L 45 90 Q 25 75 40 60 Z" fill="#FFFFFF"/>
      </g>
      <g class="map-cloud cloud-2" opacity="0.8">
        <path d="M 410 220 Q 430 200 455 215 Q 480 200 500 220 Q 510 235 495 250 L 415 250 Q 395 235 410 220 Z" fill="#FFFFFF"/>
      </g>

      <!-- Scenery Trees & Bushes dotted along terrain -->
      <!-- Bottom Home Trees -->
      <circle cx="50" cy="870" r="28" fill="#2ECC71"/>
      <circle cx="70" cy="850" r="22" fill="#27AE60"/>
      <circle cx="280" cy="890" r="20" fill="#2ECC71"/>

      <!-- Compound / Garden Bushes -->
      <circle cx="470" cy="750" r="32" fill="#27AE60"/>
      <circle cx="450" cy="720" r="26" fill="#2ECC71"/>

      <!-- Bus Stop Road Trees -->
      <circle cx="50" cy="560" r="30" fill="#2ECC71"/>
      <circle cx="75" cy="540" r="24" fill="#2ECC71"/>

      <!-- School Campus Garden Trees -->
      <circle cx="480" cy="390" r="35" fill="#2ECC71"/>
      <circle cx="450" cy="360" r="28" fill="#27AE60"/>
      <circle cx="100" cy="340" r="26" fill="#2ECC71"/>

      <!-- Evening Home & Swap Shop Trees -->
      <circle cx="60" cy="150" r="30" fill="#2ECC71"/>
      <circle cx="470" cy="115" r="34" fill="#2ECC71"/>
      <circle cx="490" cy="85" r="26" fill="#27AE60"/>

      <!-- ================= THE DUOLINGO WINDING PATH ================= -->
      <!-- Shadow under main path -->
      <path d="M 160 840
               C 240 820, 310 780, 340 720
               C 365 660, 260 630, 210 580
               C 160 530, 350 500, 420 450
               C 470 405, 330 360, 260 320
               C 190 280, 110 250, 150 200
               C 180 155, 300 125, 370 85"
            fill="none" stroke="#D4AC0D" stroke-width="36" stroke-linecap="round" stroke-linejoin="round" opacity="0.3"/>

      <!-- Main Cobblestone Path Ribbon -->
      <path d="M 160 840
               C 240 820, 310 780, 340 720
               C 365 660, 260 630, 210 580
               C 160 530, 350 500, 420 450
               C 470 405, 330 360, 260 320
               C 190 280, 110 250, 150 200
               C 180 155, 300 125, 370 85"
            fill="none" stroke="url(#pathFill)" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"/>

      <!-- Cobblestone dash / stepping stone pattern -->
      <path d="M 160 840
               C 240 820, 310 780, 340 720
               C 365 660, 260 630, 210 580
               C 160 530, 350 500, 420 450
               C 470 405, 330 360, 260 320
               C 190 280, 110 250, 150 200
               C 180 155, 300 125, 370 85"
            fill="none" stroke="#FFFFFF" stroke-width="5" stroke-dasharray="14,24" stroke-linecap="round" opacity="0.85"/>

      <!-- ================= LANDMARK MINI ILLUSTRATIONS ================= -->
      
      <!-- Landmark 1: Home (Morning) -->
      <g id="landmark_0" transform="translate(60, 780)" filter="url(#mapShadow)">
        <polygon points="40,20 10,48 70,48" fill="#E74C3C"/>
        <rect x="18" y="48" width="44" height="36" fill="#FAD7A0" stroke="#D35400" stroke-width="1.5"/>
        <rect x="34" y="60" width="12" height="24" fill="#A04000"/>
        <rect x="23" y="52" width="9" height="9" fill="#85C1E9"/>
        <rect x="48" y="52" width="9" height="9" fill="#85C1E9"/>
      </g>

      <!-- Landmark 2: Garden / Bio-Compost Bed -->
      <g id="landmark_1" transform="translate(390, 680)">
        <ellipse cx="30" cy="30" rx="36" ry="16" fill="#7D6608" opacity="0.3"/>
        <rect x="8" y="14" width="44" height="24" rx="6" fill="#2ECC71" stroke="#1E8449" stroke-width="2"/>
        <text x="30" y="30" font-family="'Fredoka', sans-serif" font-weight="bold" font-size="9" fill="#FFF" text-anchor="middle">BIO-COMPOST</text>
      </g>

      <!-- Landmark 3: Yellow School Bus & Bus Stop Sign -->
      <g id="landmark_2" transform="translate(70, 570)">
        <!-- Bus stop pole & sign -->
        <line x1="20" y1="35" x2="20" y2="70" stroke="#7F8C8D" stroke-width="3"/>
        <circle cx="20" cy="35" r="14" fill="#3498DB" stroke="#2980B9" stroke-width="2"/>
        <text x="20" y="39" font-family="'Fredoka', sans-serif" font-weight="bold" font-size="12" fill="#FFF" text-anchor="middle">BUS</text>
        <!-- Mini cute bus -->
        <rect x="35" y="46" width="42" height="24" rx="4" fill="#F1C40F" stroke="#B7950B" stroke-width="2"/>
        <rect x="40" y="50" width="10" height="8" rx="2" fill="#AED6F1"/>
        <rect x="54" y="50" width="10" height="8" rx="2" fill="#AED6F1"/>
        <circle cx="44" cy="70" r="5" fill="#2C3E50"/>
        <circle cx="68" cy="70" r="5" fill="#2C3E50"/>
      </g>

      <!-- Landmark 4 & 5: School Building & Flagpole -->
      <g id="landmark_3_4" transform="translate(340, 270)" filter="url(#mapShadow)">
        <!-- School Main Building -->
        <rect x="20" y="30" width="100" height="50" fill="#E74C3C" stroke="#922B21" stroke-width="2"/>
        <!-- School Roof / Clock Tower -->
        <polygon points="70,5 45,30 95,30" fill="#C0392B"/>
        <circle cx="70" cy="22" r="6" fill="#FFF" stroke="#922B21" stroke-width="1"/>
        <!-- School entrance & windows -->
        <rect x="62" y="60" width="16" height="20" rx="2" fill="#34495E"/>
        <rect x="30" y="42" width="12" height="12" rx="2" fill="#AED6F1"/>
        <rect x="46" y="42" width="12" height="12" rx="2" fill="#AED6F1"/>
        <rect x="82" y="42" width="12" height="12" rx="2" fill="#AED6F1"/>
        <rect x="98" y="42" width="12" height="12" rx="2" fill="#AED6F1"/>
        <!-- Little School Bell Tower banner -->
        <rect x="35" y="30" width="70" height="8" fill="#F1C40F"/>
        <text x="70" y="37" font-family="'Fredoka', sans-serif" font-weight="bold" font-size="6" fill="#784212" text-anchor="middle">SCHOOL</text>
      </g>

      <!-- Landmark 6: Back Home (Evening) - Same house with dusk aura & crescent moon -->
      <g id="landmark_5" transform="translate(40, 170)" filter="url(#mapShadow)">
        <!-- Warmer dusk evening sky patch behind house -->
        <ellipse cx="40" cy="46" rx="42" ry="38" fill="#FDEBD0" opacity="0.65"/>
        <!-- Same House Body as Landmark 1 -->
        <polygon points="40,20 10,48 70,48" fill="#E74C3C"/>
        <rect x="18" y="48" width="44" height="36" fill="#FAD7A0" stroke="#D35400" stroke-width="1.5"/>
        <rect x="34" y="60" width="12" height="24" fill="#A04000"/>
        <!-- Cozy evening lit windows -->
        <rect x="23" y="52" width="9" height="9" fill="#F9E79F"/>
        <rect x="48" y="52" width="9" height="9" fill="#F9E79F"/>
        <!-- Evening crescent moon -->
        <path d="M 68 18 A 8 8 0 0 0 76 10 A 10 10 0 1 1 68 18 Z" fill="#F1C40F" stroke="#D4AC0D" stroke-width="0.75"/>
      </g>

      <!-- Landmark 7: Swap Shop Pavilion & Celebration Finish Arch -->
      <g id="landmark_6" transform="translate(260, 20)" filter="url(#mapShadow)">
        <!-- Colorful Arch -->
        <path d="M 20 80 Q 75 25 130 80" stroke="#2ECC71" stroke-width="10" stroke-linecap="round" fill="none"/>
        <path d="M 20 80 Q 75 25 130 80" stroke="#F1C40F" stroke-width="4" stroke-dasharray="8,8" stroke-linecap="round" fill="none"/>
        <!-- Star at top of arch -->
        <polygon points="75,25 78,35 88,38 78,41 75,51 72,41 62,38 72,35" fill="#F39C12"/>
        <!-- Banner -->
        <rect x="35" y="45" width="80" height="20" rx="4" fill="#FFFFFF" stroke="#27AE60" stroke-width="2"/>
        <text x="75" y="59" font-family="'Fredoka', sans-serif" font-weight="bold" font-size="9" fill="#27AE60" text-anchor="middle">SWAP SHOP</text>
      </g>
    </svg>
  `;
}

/**
 * Returns SVG icon inside map checkpoint button
 */
export function getNodeIconSvg(iconType, status) {
  if (status === 'completed') {
    return `
      <!-- Golden Star / Green checkmark for completed -->
      <svg viewBox="0 0 40 40" width="28" height="28" class="node-icon-completed">
        <circle cx="20" cy="20" r="18" fill="#2ECC71"/>
        <path d="M 12 20 L 18 26 L 28 14" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `;
  }

  if (status === 'locked') {
    return `
      <!-- Lock icon for locked future steps -->
      <svg viewBox="0 0 40 40" width="24" height="24" class="node-icon-locked">
        <rect x="11" y="17" width="18" height="14" rx="3" fill="#BDC3C7"/>
        <path d="M 15 17 L 15 12 C 15 8.5 17.5 7 20 7 C 22.5 7 25 8.5 25 12 L 25 17" fill="none" stroke="#7F8C8D" stroke-width="3" stroke-linecap="round"/>
        <circle cx="20" cy="23" r="2.5" fill="#7F8C8D"/>
      </svg>
    `;
  }

  // Active / Unlocked icon
  return `
    <svg viewBox="0 0 40 40" width="28" height="28" class="node-icon-active">
      <circle cx="20" cy="20" r="18" fill="#F1C40F"/>
      <!-- Shining active star -->
      <polygon points="20,8 23,15 31,17 25,23 27,31 20,27 13,31 15,23 9,17 17,15" fill="#FFFFFF"/>
    </svg>
  `;
}
