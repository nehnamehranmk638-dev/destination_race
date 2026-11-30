/**
 * scenes.js - High-quality flat vector SVG illustrations for all 7 game scenes.
 * Designed with a consistent Duolingo-inspired palette:
 * Bright greens (#2ECC71, #27AE60), warm yellows (#F1C40F), sky blues (#3498DB),
 * friendly corals (#E74C3C), clean slates (#2C3E50), rounded shapes and 3D bevels.
 */

export function getSceneSvg(sceneId, options = {}) {
  const { width = '100%', height = '100%' } = options;

  switch (sceneId) {
    case 'scene_bathroom':
      return `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360" width="${width}" height="${height}" class="scene-illustration">
          <defs>
            <linearGradient id="wallGrad1" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#E8F8F5"/>
              <stop offset="100%" stop-color="#D1F2EB"/>
            </linearGradient>
            <linearGradient id="tileGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#A3E4D7"/>
              <stop offset="100%" stop-color="#76D7C4"/>
            </linearGradient>
            <linearGradient id="mirrorGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#EBF5FB"/>
              <stop offset="100%" stop-color="#AED6F1"/>
            </linearGradient>
            <linearGradient id="waterFlow" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#5DADE2"/>
              <stop offset="100%" stop-color="#2E86C1"/>
            </linearGradient>
          </defs>

          <!-- Bathroom wall -->
          <rect x="0" y="0" width="600" height="280" fill="url(#wallGrad1)"/>
          
          <!-- Mint tile pattern -->
          <g opacity="0.35">
            <line x1="0" y1="70" x2="600" y2="70" stroke="#16A085" stroke-width="1.5" stroke-dasharray="10,10"/>
            <line x1="0" y1="140" x2="600" y2="140" stroke="#16A085" stroke-width="1.5" stroke-dasharray="10,10"/>
            <line x1="0" y1="210" x2="600" y2="210" stroke="#16A085" stroke-width="1.5" stroke-dasharray="10,10"/>
          </g>

          <!-- Countertop floor -->
          <rect x="0" y="270" width="600" height="90" fill="#34495E"/>
          <rect x="0" y="270" width="600" height="15" fill="#5D6D7E"/>

          <!-- Bathroom Mirror -->
          <rect x="220" y="30" width="160" height="130" rx="80" fill="url(#mirrorGrad)" stroke="#BDC3C7" stroke-width="8"/>
          <!-- Mirror reflection glare -->
          <path d="M 260 45 L 340 45 L 310 120 L 240 120 Z" fill="#FFF" opacity="0.25"/>

          <!-- Sink basin -->
          <path d="M 170 230 C 170 295 430 295 430 230 Z" fill="#FFFFFF" stroke="#BDC3C7" stroke-width="5"/>
          <ellipse cx="300" cy="230" rx="130" ry="18" fill="#ECF0F1" stroke="#BDC3C7" stroke-width="4"/>
          <!-- Drain hole -->
          <ellipse cx="300" cy="265" rx="14" ry="7" fill="#7F8C8D"/>
          <ellipse cx="300" cy="265" rx="9" ry="4" fill="#34495E"/>

          <!-- Chrome Faucet Tap -->
          <path d="M 288 230 L 288 160 C 288 135 312 135 312 160 L 312 175" fill="none" stroke="#95A5A6" stroke-width="16" stroke-linecap="round"/>
          <path d="M 288 230 L 288 160 C 288 135 312 135 312 160 L 312 175" fill="none" stroke="#BDC3C7" stroke-width="8" stroke-linecap="round"/>
          <!-- Tap knob handles -->
          <rect x="278" y="215" width="44" height="10" rx="4" fill="#7F8C8D"/>
          <circle cx="282" cy="180" r="7" fill="#3498DB"/>
          <circle cx="318" cy="180" r="7" fill="#E74C3C"/>

          <!-- Water stream with droplets (animatable) -->
          <g class="faucet-water-stream">
            <path d="M 312 175 Q 312 215 304 265" stroke="url(#waterFlow)" stroke-width="7" stroke-linecap="round" fill="none" opacity="0.85"/>
            <!-- Water splash ripples -->
            <ellipse cx="304" cy="265" rx="22" ry="6" fill="#AED6F1" opacity="0.7"/>
            <circle cx="295" cy="250" r="3.5" fill="#5DADE2"/>
            <circle cx="318" cy="255" r="2.5" fill="#5DADE2"/>
            <circle cx="308" cy="235" r="3" fill="#AED6F1"/>
          </g>

          <!-- Toothbrush & Cup on Counter -->
          <rect x="430" y="220" width="35" height="50" rx="6" fill="#F39C12"/>
          <rect x="432" y="222" width="31" height="8" rx="2" fill="#F5B041"/>
          <!-- Toothbrush handle -->
          <line x1="447" y1="230" x2="435" y2="175" stroke="#3498DB" stroke-width="6" stroke-linecap="round"/>
          <!-- Bristles with paste -->
          <rect x="430" y="170" width="10" height="7" rx="2" fill="#FFF"/>
          <path d="M 430 170 Q 435 165 440 170" fill="#2ECC71"/>

          <!-- Soap Bar on Dish -->
          <ellipse cx="140" cy="268" rx="30" ry="8" fill="#BDC3C7"/>
          <ellipse cx="140" cy="264" rx="24" ry="11" fill="#FF7675"/>
          <ellipse cx="140" cy="261" rx="16" ry="6" fill="#FF8A80"/>

          <!-- Floating Clean Morning Bubbles -->
          <circle cx="100" cy="120" r="14" fill="#AED6F1" opacity="0.45" stroke="#FFF" stroke-width="1.5"/>
          <circle cx="95" cy="116" r="4" fill="#FFF" opacity="0.8"/>
          <circle cx="130" cy="90" r="9" fill="#AED6F1" opacity="0.4" stroke="#FFF" stroke-width="1"/>
          <circle cx="480" cy="130" r="16" fill="#AED6F1" opacity="0.45" stroke="#FFF" stroke-width="1.5"/>
          <circle cx="510" cy="95" r="10" fill="#AED6F1" opacity="0.35" stroke="#FFF" stroke-width="1"/>
        </svg>
      `;

    case 'scene_kitchen':
      return `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360" width="${width}" height="${height}" class="scene-illustration">
          <defs>
            <linearGradient id="kitchenSky" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#FCF3CF"/>
              <stop offset="100%" stop-color="#FEF9E7"/>
            </linearGradient>
            <linearGradient id="bioBinGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#27AE60"/>
              <stop offset="50%" stop-color="#2ECC71"/>
              <stop offset="100%" stop-color="#1E8449"/>
            </linearGradient>
            <linearGradient id="compoundGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#A04000"/>
              <stop offset="100%" stop-color="#6E2C00"/>
            </linearGradient>
          </defs>

          <!-- Sunny kitchen window and yard -->
          <rect x="0" y="0" width="600" height="250" fill="url(#kitchenSky)"/>
          
          <!-- Kitchen backyard fence & bushes -->
          <rect x="0" y="160" width="600" height="90" fill="#E8F8F5"/>
          <circle cx="60" cy="180" r="45" fill="#A9DFBF" opacity="0.7"/>
          <circle cx="140" cy="170" r="55" fill="#52BE80" opacity="0.7"/>
          <circle cx="520" cy="170" r="60" fill="#52BE80" opacity="0.6"/>

          <!-- Window sill / kitchen table surface -->
          <rect x="0" y="240" width="600" height="120" fill="#F5CBA7"/>
          <rect x="0" y="240" width="600" height="16" fill="#EDBB99"/>

          <!-- Left side: Fresh Breakfast Plate (toast, apple slice, egg) -->
          <ellipse cx="140" cy="290" rx="65" ry="32" fill="#FFFFFF" stroke="#BDC3C7" stroke-width="4"/>
          <rect x="110" y="275" width="30" height="25" rx="5" fill="#E59866" stroke="#D35400" stroke-width="2"/>
          <circle cx="150" cy="285" r="12" fill="#F1C40F" stroke="#F39C12" stroke-width="2"/>

          <!-- Organic Food Scraps (Banana peel & eggshells) -->
          <g class="food-scraps-bundle">
            <!-- Banana Peel -->
            <path d="M 230 295 C 245 270 275 275 285 290 C 275 280 255 285 250 300 Z" fill="#F1C40F" stroke="#D4AC0D" stroke-width="2.5"/>
            <path d="M 245 285 C 260 265 290 270 300 285 Z" fill="#F7DC6F" stroke="#D4AC0D" stroke-width="2"/>
            <circle cx="282" cy="288" r="2.5" fill="#7D6608"/>
            <!-- Egg shell halves -->
            <path d="M 270 305 C 270 295 285 295 285 305 Q 278 300 270 305 Z" fill="#FBEEE6" stroke="#E59866" stroke-width="2"/>
            <path d="M 288 308 C 288 298 302 298 302 308 Q 295 303 288 308 Z" fill="#FBEEE6" stroke="#E59866" stroke-width="2"/>
          </g>

          <!-- RIGHT SIDE: The Green Bio-Bin (Prominent Hero Asset) -->
          <g class="hero-bio-bin">
            <!-- Bin Body -->
            <path d="M 410 160 L 420 310 Q 460 325 500 310 L 510 160 Z" fill="url(#bioBinGrad)" stroke="#196F3D" stroke-width="4"/>
            <!-- Bin Lid -->
            <path d="M 395 155 Q 460 140 525 155 L 520 165 Q 460 152 400 165 Z" fill="#1E8449" stroke="#145A32" stroke-width="3"/>
            <!-- Bin Handle -->
            <path d="M 440 142 Q 460 135 480 142" stroke="#145A32" stroke-width="5" stroke-linecap="round" fill="none"/>
            <!-- Bio compost logo (Leaf / 3Rs) on bin front -->
            <circle cx="460" cy="235" r="28" fill="#FFFFFF" opacity="0.95"/>
            <path d="M 450 248 C 445 230 460 220 472 222 C 472 238 462 250 450 248 Z" fill="#27AE60"/>
            <path d="M 452 245 C 458 238 464 230 468 224" stroke="#FFF" stroke-width="2" stroke-linecap="round" fill="none"/>
            <!-- Label text -->
            <text x="460" y="278" font-family="'Fredoka', 'Quicksand', sans-serif" font-weight="bold" font-size="12" fill="#FFFFFF" text-anchor="middle">BIO BIN</text>
          </g>

          <!-- Small comparison icon of bad open dirt pile -->
          <g opacity="0.8" transform="translate(290, 160) scale(0.65)">
            <ellipse cx="60" cy="90" rx="45" ry="18" fill="#784212"/>
            <ellipse cx="60" cy="80" rx="35" ry="14" fill="#935116"/>
            <!-- Little pest fly dots -->
            <circle cx="45" cy="55" r="2.5" fill="#17202A"/>
            <circle cx="75" cy="50" r="2.5" fill="#17202A"/>
            <circle cx="60" cy="40" r="2" fill="#17202A"/>
            <!-- Red slash indicator -->
            <circle cx="60" cy="70" r="32" stroke="#E74C3C" stroke-width="5" fill="none" opacity="0.85"/>
            <line x1="40" y1="50" x2="80" y2="90" stroke="#E74C3C" stroke-width="5" opacity="0.85"/>
          </g>
        </svg>
      `;

    case 'scene_bus':
      return `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360" width="${width}" height="${height}" class="scene-illustration">
          <defs>
            <linearGradient id="busWindowGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#85C1E9"/>
              <stop offset="100%" stop-color="#D4E6F1"/>
            </linearGradient>
            <linearGradient id="busSeatGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#3498DB"/>
              <stop offset="100%" stop-color="#2980B9"/>
            </linearGradient>
          </defs>

          <!-- Inside School Bus Frame -->
          <rect x="0" y="0" width="600" height="360" fill="#F1C40F"/>
          <rect x="0" y="0" width="600" height="30" fill="#D4AC0D"/>

          <!-- Large Rounded Bus Window -->
          <rect x="50" y="40" width="500" height="170" rx="20" fill="url(#busWindowGrad)" stroke="#2C3E50" stroke-width="6"/>

          <!-- Outside scenery zooming by through window -->
          <!-- Distant green hills -->
          <path d="M 50 170 Q 150 110 300 150 Q 450 100 550 160 L 550 210 L 50 210 Z" fill="#82E0AA"/>
          <path d="M 50 185 Q 180 150 340 180 Q 460 140 550 175 L 550 210 L 50 210 Z" fill="#2ECC71"/>

          <!-- Passing road trees -->
          <g>
            <rect x="140" y="120" width="12" height="60" fill="#784212"/>
            <circle cx="146" cy="110" r="28" fill="#27AE60"/>
            <rect x="420" y="115" width="12" height="65" fill="#784212"/>
            <circle cx="426" cy="105" r="32" fill="#27AE60"/>
          </g>

          <!-- Speed motion wind lines -->
          <line x1="220" y1="80" x2="310" y2="80" stroke="#FFF" stroke-width="3" stroke-linecap="round" opacity="0.6"/>
          <line x1="260" y1="100" x2="380" y2="100" stroke="#FFF" stroke-width="3.5" stroke-linecap="round" opacity="0.7"/>

          <!-- Bus window center dividing pillar -->
          <rect x="290" y="40" width="20" height="170" fill="#F1C40F" stroke="#2C3E50" stroke-width="5"/>

          <!-- Bus Interior Grab Handrail -->
          <rect x="30" y="25" width="540" height="8" rx="4" fill="#BDC3C7" stroke="#7F8C8D" stroke-width="1.5"/>
          <circle cx="160" cy="29" r="6" fill="#E67E22"/>
          <circle cx="440" cy="29" r="6" fill="#E67E22"/>

          <!-- Bus Seats (Forefront) -->
          <path d="M 40 210 L 260 210 L 250 360 L 40 360 Z" fill="url(#busSeatGrad)" stroke="#1F618D" stroke-width="5"/>
          <path d="M 340 210 L 560 210 L 560 360 L 350 360 Z" fill="url(#busSeatGrad)" stroke="#1F618D" stroke-width="5"/>
          <rect x="30" y="195" width="240" height="24" rx="10" fill="#2471A3"/>
          <rect x="330" y="195" width="240" height="24" rx="10" fill="#2471A3"/>

          <!-- School Bag on Seat with open pocket -->
          <path d="M 100 235 L 170 235 L 180 320 L 90 320 Z" fill="#E74C3C" stroke="#922B21" stroke-width="4"/>
          <!-- Bag flap & buckle -->
          <path d="M 95 235 Q 135 270 175 235" fill="#C0392B" stroke="#922B21" stroke-width="3"/>
          <rect x="127" y="255" width="16" height="12" rx="2" fill="#F1C40F"/>
          <!-- Bag side pocket (open, ready for wrapper) -->
          <path d="M 172 260 L 195 260 L 190 310 L 172 310 Z" fill="#C0392B" stroke="#922B21" stroke-width="2.5"/>

          <!-- Shiny Chocolate Bar & Foil Wrapper (The decision object) -->
          <g transform="translate(230, 240)">
            <!-- Wrapper Foil -->
            <rect x="10" y="10" width="85" height="42" rx="6" fill="#9B59B6" stroke="#2C3E50" stroke-width="3"/>
            <!-- Silver foil crimped edges -->
            <path d="M 5 10 L 10 15 L 5 20 L 10 25 L 5 30 L 10 35 L 5 40 L 10 45 L 10 10 Z" fill="#BDC3C7"/>
            <path d="M 95 10 L 90 15 L 95 20 L 90 25 L 95 30 L 90 35 L 95 40 L 90 45 L 90 10 Z" fill="#BDC3C7"/>
            <!-- Wrapper branding -->
            <rect x="25" y="18" width="55" height="15" rx="3" fill="#F1C40F"/>
            <text x="52" y="30" font-family="'Fredoka', sans-serif" font-weight="bold" font-size="10" fill="#6C3483" text-anchor="middle">CHOC-O</text>
            <circle cx="75" cy="25" r="4" fill="#E67E22"/>
          </g>
        </svg>
      `;

    case 'scene_canteen':
      return `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360" width="${width}" height="${height}" class="scene-illustration">
          <defs>
            <linearGradient id="canteenWall" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#FEF5E7"/>
              <stop offset="100%" stop-color="#FDEBD0"/>
            </linearGradient>
            <linearGradient id="curryGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#E67E22"/>
              <stop offset="100%" stop-color="#D35400"/>
            </linearGradient>
          </defs>

          <!-- Dining Hall Canteen Wall -->
          <rect x="0" y="0" width="600" height="230" fill="url(#canteenWall)"/>
          
          <!-- Cheerful Nutrition Poster on Wall -->
          <rect x="60" y="25" width="130" height="95" rx="8" fill="#FFFFFF" stroke="#BDC3C7" stroke-width="3"/>
          <text x="125" y="48" font-family="'Fredoka', sans-serif" font-weight="bold" font-size="11" fill="#27AE60" text-anchor="middle">MID-DAY MEAL</text>
          <!-- Fruit and veg icons on poster -->
          <circle cx="95" cy="75" r="14" fill="#E74C3C"/>
          <circle cx="125" cy="75" r="14" fill="#F1C40F"/>
          <circle cx="155" cy="75" r="14" fill="#2ECC71"/>
          <text x="125" y="105" font-family="'Fredoka', sans-serif" font-size="9" fill="#7F8C8D" text-anchor="middle">Zero Food Waste!</text>

          <!-- Stainless steel canteen service counter -->
          <rect x="0" y="210" width="600" height="150" fill="#BDC3C7"/>
          <rect x="0" y="210" width="600" height="20" fill="#E5E8E8"/>
          <rect x="0" y="228" width="600" height="8" fill="#95A5A6"/>

          <!-- Large Steam Pot 1 (Fresh Steamed Rice) -->
          <path d="M 230 150 L 330 150 L 320 230 L 240 230 Z" fill="#95A5A6" stroke="#7F8C8D" stroke-width="3"/>
          <ellipse cx="280" cy="150" rx="50" ry="14" fill="#BDC3C7" stroke="#7F8C8D" stroke-width="2.5"/>
          <ellipse cx="280" cy="150" rx="42" ry="10" fill="#FFFFFF"/>
          <!-- Pot handles -->
          <path d="M 220 160 Q 230 170 232 180" stroke="#7F8C8D" stroke-width="5" stroke-linecap="round" fill="none"/>
          <path d="M 340 160 Q 330 170 328 180" stroke="#7F8C8D" stroke-width="5" stroke-linecap="round" fill="none"/>
          <!-- Rising warm steam waves -->
          <path d="M 265 135 Q 270 120 265 105" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.75"/>
          <path d="M 285 130 Q 290 115 285 98" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" fill="none" opacity="0.8"/>
          <path d="M 300 135 Q 305 120 300 105" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.75"/>

          <!-- Pot 2 (Nutritious Veggie Sambar / Dal) -->
          <path d="M 360 160 L 450 160 L 442 230 L 368 230 Z" fill="#95A5A6" stroke="#7F8C8D" stroke-width="3"/>
          <ellipse cx="405" cy="160" rx="45" ry="12" fill="#BDC3C7" stroke="#7F8C8D" stroke-width="2"/>
          <ellipse cx="405" cy="160" rx="38" ry="9" fill="url(#curryGrad)"/>
          <!-- Ladle handle -->
          <line x1="420" y1="160" x2="455" y2="105" stroke="#7F8C8D" stroke-width="6" stroke-linecap="round"/>

          <!-- Front Plate (Clean, sufficient portion) -->
          <ellipse cx="140" cy="290" rx="85" ry="38" fill="#ECF0F1" stroke="#95A5A6" stroke-width="4"/>
          <ellipse cx="140" cy="290" rx="72" ry="30" fill="#FFFFFF"/>
          <!-- Perfect portion: Rice mound + Curry + Salad -->
          <ellipse cx="120" cy="290" rx="35" ry="20" fill="#FDFEFE" stroke="#E5E8E8" stroke-width="1.5"/>
          <ellipse cx="165" cy="285" rx="22" ry="14" fill="#E67E22"/>
          <circle cx="160" cy="305" r="7" fill="#2ECC71"/>
          <circle cx="172" cy="303" r="5" fill="#E74C3C"/>
          <text x="140" y="340" font-family="'Fredoka', sans-serif" font-weight="bold" font-size="11" fill="#27AE60" text-anchor="middle">Sufficient Portion</text>

          <!-- Comparison Overfilled wasted plate outline -->
          <g opacity="0.6" transform="translate(430, 240)">
            <ellipse cx="60" cy="50" rx="55" ry="24" fill="#EAEDED" stroke="#95A5A6" stroke-width="2"/>
            <path d="M 25 50 Q 60 10 95 50 Z" fill="#D35400"/>
            <!-- Scrap spillover dripping off -->
            <path d="M 90 55 Q 100 65 95 75" stroke="#D35400" stroke-width="3" fill="none"/>
            <circle cx="60" cy="45" r="28" stroke="#E74C3C" stroke-width="4" fill="none"/>
            <line x1="40" y1="25" x2="80" y2="65" stroke="#E74C3C" stroke-width="4"/>
          </g>
        </svg>
      `;

    case 'scene_classroom':
      return `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360" width="${width}" height="${height}" class="scene-illustration">
          <defs>
            <linearGradient id="chalkboardGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#145A32"/>
              <stop offset="100%" stop-color="#196F3D"/>
            </linearGradient>
            <linearGradient id="deskWood" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#D35400"/>
              <stop offset="100%" stop-color="#BA4A00"/>
            </linearGradient>
          </defs>

          <!-- Classroom wall with sunny daylight -->
          <rect x="0" y="0" width="600" height="230" fill="#E8F6F3"/>
          
          <!-- Big Classroom Green Chalkboard -->
          <rect x="50" y="25" width="500" height="150" rx="10" fill="url(#chalkboardGrad)" stroke="#784212" stroke-width="8"/>
          <!-- Chalk writings and doodles -->
          <text x="80" y="65" font-family="'Fredoka', sans-serif" font-size="18" fill="#FFF" opacity="0.85">Math & Science Fun!</text>
          <text x="80" y="95" font-family="'Fredoka', sans-serif" font-size="14" fill="#A9DFBF" opacity="0.9">E = mc²   •   2 + 2 = 4</text>
          <!-- Cute chalk boat doodle on board -->
          <path d="M 430 110 L 490 110 L 480 130 L 440 130 Z" fill="#FFF" opacity="0.5"/>
          <polygon points="460,80 460,105 480,105" fill="#FFF" opacity="0.6"/>

          <!-- Classroom Wooden Student Desk Surface -->
          <rect x="0" y="200" width="600" height="160" fill="url(#deskWood)"/>
          <rect x="0" y="200" width="600" height="16" fill="#E59866"/>

          <!-- Left side: Fresh New Notebook (Clean, blue cover, pristine ruled pages) -->
          <g transform="translate(60, 220)">
            <rect x="0" y="0" width="130" height="110" rx="8" fill="#2980B9" stroke="#1B4F72" stroke-width="3"/>
            <!-- Notebook spiral ring binding -->
            <rect x="0" y="0" width="18" height="110" rx="4" fill="#1A5276"/>
            <circle cx="9" cy="20" r="3" fill="#FFF"/>
            <circle cx="9" cy="40" r="3" fill="#FFF"/>
            <circle cx="9" cy="60" r="3" fill="#FFF"/>
            <circle cx="9" cy="80" r="3" fill="#FFF"/>
            <circle cx="9" cy="100" r="3" fill="#FFF"/>
            <!-- Notebook label -->
            <rect x="30" y="30" width="85" height="45" rx="4" fill="#FFFFFF"/>
            <text x="72" y="52" font-family="'Fredoka', sans-serif" font-weight="bold" font-size="10" fill="#2C3E50" text-anchor="middle">NEW NOTEBOOK</text>
            <text x="72" y="66" font-family="'Fredoka', sans-serif" font-size="8" fill="#7F8C8D" text-anchor="middle">Save for studies!</text>
          </g>

          <!-- Center-Right: Used Scrap Rough Paper Sheet with math calculations -->
          <g transform="translate(240, 225) rotate(-5)">
            <rect x="0" y="0" width="120" height="100" rx="4" fill="#FDFEFE" stroke="#BDC3C7" stroke-width="2"/>
            <!-- Rough math scribbles -->
            <line x1="15" y1="20" x2="105" y2="20" stroke="#BDC3C7" stroke-width="1.5"/>
            <line x1="15" y1="35" x2="80" y2="35" stroke="#BDC3C7" stroke-width="1.5"/>
            <text x="20" y="30" font-family="'Fredoka', sans-serif" font-size="9" fill="#95A5A6">24 x 5 = 120</text>
            <text x="20" y="55" font-family="'Fredoka', sans-serif" font-size="9" fill="#95A5A6">Rough Sheet</text>
            <!-- Badge: perfect for craft! -->
            <rect x="15" y="70" width="90" height="18" rx="4" fill="#E8F8F5"/>
            <text x="60" y="82" font-family="'Fredoka', sans-serif" font-weight="bold" font-size="8" fill="#16A085" text-anchor="middle">REUSABLE SCRAP</text>
          </g>

          <!-- HERO CRAFT: Beautiful Folded Origami Paper Boat made from scrap paper -->
          <g class="hero-origami-boat" transform="translate(390, 215)">
            <!-- Boat Hull -->
            <polygon points="20,70 120,70 105,95 35,95" fill="#3498DB" stroke="#2C3E50" stroke-width="3"/>
            <!-- Boat Sail Main -->
            <polygon points="70,18 70,68 115,68" fill="#F1C40F" stroke="#2C3E50" stroke-width="3"/>
            <!-- Boat Sail Left -->
            <polygon points="70,25 70,68 25,68" fill="#E74C3C" stroke="#2C3E50" stroke-width="3"/>
            <!-- Tiny mast flag -->
            <polygon points="70,18 70,8 85,13" fill="#2ECC71"/>
            <!-- Sparkles around the craft -->
            <circle cx="125" cy="30" r="3" fill="#F1C40F"/>
            <circle cx="20" cy="40" r="2.5" fill="#2ECC71"/>
          </g>

          <!-- Colored pencils in wooden tray -->
          <rect x="420" y="318" width="140" height="16" rx="4" fill="#873600"/>
          <line x1="430" y1="324" x2="470" y2="324" stroke="#E74C3C" stroke-width="5" stroke-linecap="round"/>
          <line x1="480" y1="324" x2="520" y2="324" stroke="#2ECC71" stroke-width="5" stroke-linecap="round"/>
          <line x1="530" y1="324" x2="550" y2="324" stroke="#3498DB" stroke-width="5" stroke-linecap="round"/>
        </svg>
      `;

    case 'scene_wardrobe':
      return `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360" width="${width}" height="${height}" class="scene-illustration">
          <defs>
            <linearGradient id="wardrobeWood" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#A04000"/>
              <stop offset="100%" stop-color="#6E2C00"/>
            </linearGradient>
            <linearGradient id="shirtFaded" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#85C1E9"/>
              <stop offset="100%" stop-color="#A9CCE3"/>
            </linearGradient>
          </defs>

          <!-- Cozy Bedroom Wallpaper -->
          <rect x="0" y="0" width="600" height="300" fill="#FEF9E7"/>
          
          <!-- Pastel decorative bunting in bedroom -->
          <path d="M 0 30 Q 150 60 300 30 Q 450 60 600 30" fill="none" stroke="#F5B041" stroke-width="2"/>
          <polygon points="40,38 60,38 50,60" fill="#FF7675"/>
          <polygon points="120,45 140,45 130,68" fill="#74B9FF"/>
          <polygon points="200,45 220,45 210,68" fill="#55EFC4"/>
          <polygon points="360,45 380,45 370,68" fill="#FEEAA7"/>
          <polygon points="460,45 480,45 470,68" fill="#FF7675"/>

          <!-- Bedroom Floor -->
          <rect x="0" y="290" width="600" height="70" fill="#D5D8DC"/>
          <rect x="0" y="290" width="600" height="10" fill="#BDC3C7"/>

          <!-- Large Wooden Wardrobe (Open Doors) -->
          <g transform="translate(140, 45)">
            <!-- Wardrobe Outer Frame -->
            <rect x="30" y="0" width="260" height="255" rx="10" fill="url(#wardrobeWood)" stroke="#4A235A" stroke-width="4"/>
            <!-- Interior closet back -->
            <rect x="42" y="15" width="236" height="225" rx="6" fill="#FADBD8" opacity="0.6"/>

            <!-- Hanging Rail -->
            <rect x="42" y="35" width="236" height="8" rx="3" fill="#BDC3C7"/>

            <!-- Clothing Hangers with colorful clothes -->
            <!-- Item 1: Yellow Jacket -->
            <path d="M 70 43 L 80 55 L 60 55 Z" fill="none" stroke="#7F8C8D" stroke-width="2"/>
            <path d="M 55 55 L 95 55 L 100 130 L 50 130 Z" fill="#F1C40F" stroke="#2C3E50" stroke-width="2"/>

            <!-- Item 3: Green Sweater -->
            <path d="M 220 43 L 230 55 L 210 55 Z" fill="none" stroke="#7F8C8D" stroke-width="2"/>
            <path d="M 205 55 L 245 55 L 250 135 L 200 135 Z" fill="#2ECC71" stroke="#2C3E50" stroke-width="2"/>

            <!-- CENTER HERO ITEM: The Faded Favorite Shirt on display -->
            <g class="faded-hero-shirt" transform="translate(110, 45)">
              <!-- Hanger -->
              <path d="M 40 -2 L 50 10 L 30 10 Z" fill="none" stroke="#34495E" stroke-width="2.5"/>
              <!-- T-Shirt Body -->
              <path d="M 15 12 L 35 12 Q 40 22 45 12 L 65 12 L 80 32 L 68 40 L 65 30 L 65 120 L 15 120 L 15 30 L 12 40 L 0 32 Z"
                    fill="url(#shirtFaded)" stroke="#2C3E50" stroke-width="3"/>
              <!-- Gentle worn fade texture highlights -->
              <ellipse cx="40" cy="55" rx="15" ry="10" fill="#EBF5FB" opacity="0.4"/>
              <!-- Cute smile/eco heart patch -->
              <path d="M 36 65 C 36 60 41 58 43 62 C 45 58 50 60 50 65 C 50 72 43 76 43 76 C 43 76 36 72 36 65 Z" fill="#E74C3C"/>
              <text x="40" y="95" font-family="'Fredoka', sans-serif" font-weight="bold" font-size="9" fill="#1B4F72" text-anchor="middle">FAVORITE</text>
            </g>

            <!-- Wardrobe Open Left Door -->
            <path d="M 30 0 L -15 25 L -15 260 L 30 255 Z" fill="#BA4A00" stroke="#562B08" stroke-width="3"/>
            <circle cx="-5" cy="140" r="4" fill="#F1C40F"/>

            <!-- Wardrobe Open Right Door -->
            <path d="M 290 0 L 335 25 L 335 260 L 290 255 Z" fill="#BA4A00" stroke="#562B08" stroke-width="3"/>
            <circle cx="325" cy="140" r="4" fill="#F1C40F"/>
          </g>

          <!-- Laundry / Storage Basket with soft folded blankets -->
          <g transform="translate(470, 240)">
            <ellipse cx="40" cy="45" rx="35" ry="14" fill="#D35400"/>
            <path d="M 5 45 L 15 90 Q 40 100 65 90 L 75 45 Z" fill="#E59866" stroke="#D35400" stroke-width="3"/>
            <!-- Woven pattern marks -->
            <line x1="20" y1="60" x2="60" y2="60" stroke="#BA4A00" stroke-width="2" stroke-dasharray="4,4"/>
            <line x1="22" y1="75" x2="58" y2="75" stroke="#BA4A00" stroke-width="2" stroke-dasharray="4,4"/>
          </g>
        </svg>
      `;

    case 'scene_swapshop':
      return `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360" width="${width}" height="${height}" class="scene-illustration">
          <defs>
            <linearGradient id="tentRoof" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#2ECC71"/>
              <stop offset="100%" stop-color="#27AE60"/>
            </linearGradient>
            <linearGradient id="swapTable" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#F5B041"/>
              <stop offset="100%" stop-color="#EB984E"/>
            </linearGradient>
          </defs>

          <!-- Festive Park Outdoor Background -->
          <rect x="0" y="0" width="600" height="260" fill="#D4EFDF"/>
          
          <!-- Park trees in distance -->
          <circle cx="80" cy="160" r="50" fill="#52BE80" opacity="0.6"/>
          <circle cx="520" cy="160" r="55" fill="#52BE80" opacity="0.6"/>

          <!-- Swap Shop Canopy Marquee Tent -->
          <polygon points="50,110 300,30 550,110" fill="url(#tentRoof)" stroke="#196F3D" stroke-width="4"/>
          <!-- Tent stripes -->
          <polygon points="120,90 300,30 170,105" fill="#FFF" opacity="0.3"/>
          <polygon points="380,90 300,30 430,105" fill="#FFF" opacity="0.3"/>

          <!-- Scalloped Tent Trim -->
          <path d="M 50 110 Q 75 125 100 110 Q 125 125 150 110 Q 175 125 200 110 Q 225 125 250 110 Q 275 125 300 110 Q 325 125 350 110 Q 375 125 400 110 Q 425 125 450 110 Q 475 125 500 110 Q 525 125 550 110"
                fill="#27AE60" stroke="#196F3D" stroke-width="3"/>

          <!-- Big Swap Shop Banner Sign -->
          <rect x="180" y="80" width="240" height="42" rx="8" fill="#FFFFFF" stroke="#F39C12" stroke-width="3"/>
          <text x="300" y="108" font-family="'Fredoka', sans-serif" font-weight="bold" font-size="18" fill="#27AE60" text-anchor="middle">COMMUNITY SWAP SHOP</text>

          <!-- Tent Wooden Support Pillars -->
          <rect x="80" y="110" width="16" height="160" fill="#784212"/>
          <rect x="504" y="110" width="16" height="160" fill="#784212"/>

          <!-- Wooden Display & Sorting Counter -->
          <rect x="60" y="220" width="480" height="140" rx="8" fill="url(#swapTable)" stroke="#B9770E" stroke-width="4"/>
          <rect x="55" y="215" width="490" height="16" rx="4" fill="#F8C471"/>

          <!-- Stacks of Checked, Clean, Folded Wearable Clothes (Right side - Hero Model) -->
          <g class="clean-folded-stack" transform="translate(320, 150)">
            <!-- Folded Shirt 1 (Blue) -->
            <rect x="10" y="45" width="85" height="18" rx="4" fill="#3498DB" stroke="#2C3E50" stroke-width="2.5"/>
            <!-- Folded Shirt 2 (Yellow) -->
            <rect x="8" y="30" width="88" height="18" rx="4" fill="#F1C40F" stroke="#2C3E50" stroke-width="2.5"/>
            <!-- Folded Shirt 3 (Coral Pink) -->
            <rect x="12" y="15" width="82" height="18" rx="4" fill="#FF7675" stroke="#2C3E50" stroke-width="2.5"/>
            <!-- Inspection Tag (Folded & Clean Quality Check) -->
            <rect x="35" y="5" width="36" height="14" rx="3" fill="#2ECC71"/>
            <text x="53" y="15" font-family="'Fredoka', sans-serif" font-weight="bold" font-size="8" fill="#FFF" text-anchor="middle">READY</text>
            <!-- Label beneath -->
            <text x="52" y="78" font-family="'Fredoka', sans-serif" font-weight="bold" font-size="10" fill="#27AE60" text-anchor="middle">Folded & Checked</text>
          </g>

          <!-- Community Donation Box with Heart -->
          <g transform="translate(180, 175)">
            <rect x="0" y="0" width="90" height="55" rx="6" fill="#FFFFFF" stroke="#BDC3C7" stroke-width="3"/>
            <!-- Heart icon on box -->
            <path d="M 40 24 C 40 18 47 16 50 20 C 53 16 60 18 60 24 C 60 32 50 38 50 38 C 50 38 40 32 40 24 Z" fill="#E74C3C"/>
            <text x="45" y="48" font-family="'Fredoka', sans-serif" font-weight="bold" font-size="9" fill="#7F8C8D" text-anchor="middle">DONATE</text>
          </g>

          <!-- Messy uninspected pile with red warning indicator -->
          <g opacity="0.6" transform="translate(80, 170)">
            <path d="M 10 45 Q 35 15 65 45 Q 40 50 10 45 Z" fill="#95A5A6" stroke="#7F8C8D" stroke-width="2"/>
            <!-- Torn rip icon -->
            <line x1="30" y1="28" x2="42" y2="38" stroke="#2C3E50" stroke-width="2"/>
            <circle cx="38" cy="35" r="24" stroke="#E74C3C" stroke-width="3" fill="none"/>
            <line x1="22" y1="19" x2="54" y2="51" stroke="#E74C3C" stroke-width="3"/>
          </g>
        </svg>
      `;

    default:
      return `<div class="scene-placeholder">Scene ${sceneId}</div>`;
  }
}
