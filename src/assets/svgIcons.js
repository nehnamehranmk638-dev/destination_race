/**
 * svgIcons.js - Bespoke flat-vector SVG icon system for Destination Race.
 * Matches the map and mascot illustration style: flat colors, rounded geometry,
 * clean silhouettes, and zero native emoji rendering discrepancies.
 */

export const ICONS = {
  // Brand & Utility
  sprout: (size, cls) => `
    <svg viewBox="0 0 40 40" width="${size}" height="${size}" class="${cls}">
      <path d="M 6 34 Q 20 28 34 34 L 34 37 Q 20 33 6 37 Z" fill="#8D6E63"/>
      <path d="M 20 33 C 20 22 20 16 20 12" stroke="#4CAF50" stroke-width="3.5" stroke-linecap="round" fill="none"/>
      <path d="M 20 18 C 14 18 8 13 8 8 C 13 8 18 12 20 18 Z" fill="#2ECC71"/>
      <path d="M 20 14 C 26 14 32 9 32 4 C 27 4 22 8 20 14 Z" fill="#58D68D"/>
    </svg>`,

  bolt: (size, cls) => `
    <svg viewBox="0 0 32 32" width="${size}" height="${size}" class="${cls}">
      <polygon points="18,2 6,17 15,17 12,30 26,14 17,14" fill="#F1C40F" stroke="#D4AC0D" stroke-width="1.5" stroke-linejoin="round"/>
    </svg>`,

  music_on: (size, cls) => `
    <svg viewBox="0 0 32 32" width="${size}" height="${size}" class="${cls}">
      <circle cx="10" cy="22" r="5" fill="#3B82F6"/>
      <circle cx="23" cy="18" r="5" fill="#3B82F6"/>
      <path d="M 15 22 L 15 8 L 28 4 L 28 18" stroke="#1D4ED8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <polygon points="15,8 28,4 28,9 15,13" fill="#1D4ED8"/>
    </svg>`,

  music_off: (size, cls) => `
    <svg viewBox="0 0 32 32" width="${size}" height="${size}" class="${cls}">
      <circle cx="10" cy="22" r="5" fill="#94A3B8"/>
      <circle cx="23" cy="18" r="5" fill="#94A3B8"/>
      <path d="M 15 22 L 15 8 L 28 4 L 28 18" stroke="#64748B" stroke-width="3" stroke-linecap="round" fill="none"/>
      <line x1="4" y1="4" x2="28" y2="28" stroke="#EF4444" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`,

  sound_on: (size, cls) => `
    <svg viewBox="0 0 32 32" width="${size}" height="${size}" class="${cls}">
      <polygon points="6,12 12,12 19,6 19,26 12,20 6,20" fill="#3B82F6" stroke="#1D4ED8" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M 23 10 C 26 13 26 19 23 22" stroke="#1D4ED8" stroke-width="2.5" stroke-linecap="round" fill="none"/>
      <path d="M 26 6 C 31 11 31 21 26 26" stroke="#1D4ED8" stroke-width="2.5" stroke-linecap="round" fill="none"/>
    </svg>`,

  sound_off: (size, cls) => `
    <svg viewBox="0 0 32 32" width="${size}" height="${size}" class="${cls}">
      <polygon points="6,12 12,12 19,6 19,26 12,20 6,20" fill="#94A3B8" stroke="#64748B" stroke-width="1.5" stroke-linejoin="round"/>
      <line x1="23" y1="12" x2="29" y2="18" stroke="#EF4444" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="29" y1="12" x2="23" y2="18" stroke="#EF4444" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,

  restart: (size, cls) => `
    <svg viewBox="0 0 32 32" width="${size}" height="${size}" class="${cls}">
      <path d="M 16 6 A 10 10 0 1 0 26 16" fill="none" stroke="#2ECC71" stroke-width="3.5" stroke-linecap="round"/>
      <polygon points="16,1 21,6 16,11" fill="#2ECC71"/>
    </svg>`,

  // Badges (7 Collectibles)
  water_saver: (size, cls) => `
    <svg viewBox="0 0 40 40" width="${size}" height="${size}" class="${cls}">
      <circle cx="20" cy="20" r="18" fill="#E0F2FE" stroke="#38BDF8" stroke-width="2"/>
      <path d="M 20 8 C 20 8 11 19 11 25 A 9 9 0 0 0 29 25 C 29 19 20 8 20 8 Z" fill="#0284C7"/>
      <ellipse cx="16" cy="24" rx="2.5" ry="4" fill="#BAE6FD" opacity="0.8"/>
    </svg>`,

  food_hero: (size, cls) => `
    <svg viewBox="0 0 40 40" width="${size}" height="${size}" class="${cls}">
      <circle cx="20" cy="20" r="18" fill="#DCFCE7" stroke="#4ADE80" stroke-width="2"/>
      <path d="M 10 27 Q 20 23 30 27 L 30 31 Q 20 28 10 31 Z" fill="#78350F"/>
      <path d="M 20 27 C 20 18 20 14 20 10" stroke="#16A34A" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M 20 16 C 13 16 9 11 9 7 C 14 7 19 11 20 16 Z" fill="#22C55E"/>
      <path d="M 20 12 C 27 12 31 7 31 3 C 26 3 21 7 20 12 Z" fill="#4ADE80"/>
    </svg>`,

  wrapper_guardian: (size, cls) => `
    <svg viewBox="0 0 40 40" width="${size}" height="${size}" class="${cls}">
      <circle cx="20" cy="20" r="18" fill="#FEF3C7" stroke="#FBBF24" stroke-width="2"/>
      <rect x="13" y="13" width="14" height="14" rx="3" fill="#F59E0B" transform="rotate(45 20 20)"/>
      <polygon points="8,16 13,20 8,24" fill="#D97706"/>
      <polygon points="32,16 27,20 32,24" fill="#D97706"/>
      <circle cx="20" cy="20" r="4" fill="#FFFBEB"/>
    </svg>`,

  lunch_champion: (size, cls) => `
    <svg viewBox="0 0 40 40" width="${size}" height="${size}" class="${cls}">
      <circle cx="20" cy="20" r="18" fill="#FFEDD5" stroke="#FB923C" stroke-width="2"/>
      <rect x="9" y="12" width="22" height="18" rx="4" fill="#EA580C"/>
      <rect x="11" y="14" width="9" height="7" rx="2" fill="#FFFFFF"/>
      <rect x="22" y="14" width="7" height="7" rx="2" fill="#FED7AA"/>
      <rect x="11" y="22" width="18" height="6" rx="2" fill="#FED7AA"/>
    </svg>`,

  paper_guardian: (size, cls) => `
    <svg viewBox="0 0 40 40" width="${size}" height="${size}" class="${cls}">
      <circle cx="20" cy="20" r="18" fill="#E0F2FE" stroke="#38BDF8" stroke-width="2"/>
      <polygon points="7,23 33,23 27,29 13,29" fill="#0284C7"/>
      <polygon points="20,9 20,23 10,23" fill="#38BDF8"/>
      <polygon points="20,12 28,23 20,23" fill="#BAE6FD"/>
    </svg>`,

  reuse_champion: (size, cls) => `
    <svg viewBox="0 0 40 40" width="${size}" height="${size}" class="${cls}">
      <circle cx="20" cy="20" r="18" fill="#F3E8FF" stroke="#C084FC" stroke-width="2"/>
      <path d="M 13 13 L 17 9 L 23 9 L 27 13 L 29 16 L 25 18 L 24 16 L 24 29 L 16 29 L 16 16 L 15 18 L 11 16 Z" fill="#9333EA"/>
      <path d="M 17 9 Q 20 13 23 9" fill="#F3E8FF"/>
    </svg>`,

  swap_hero: (size, cls) => `
    <svg viewBox="0 0 40 40" width="${size}" height="${size}" class="${cls}">
      <circle cx="20" cy="20" r="18" fill="#ECFDF5" stroke="#34D399" stroke-width="2"/>
      <path d="M 10 22 L 17 15 L 23 19 L 20 23 Z" fill="#059669"/>
      <path d="M 30 22 L 23 15 L 17 19 L 20 23 Z" fill="#10B981"/>
      <circle cx="20" cy="18" r="4" fill="#FDE047"/>
    </svg>`,

  // Scene Item Icons
  banana: (size, cls) => `
    <svg viewBox="0 0 32 32" width="${size}" height="${size}" class="${cls}">
      <path d="M 7 11 C 9 22 20 27 27 25 C 24 23 17 21 14 14 C 11 11 9 7 7 11 Z" fill="#FACC15" stroke="#CA8A04" stroke-width="1.5"/>
      <polygon points="7,9 9,11 6,12" fill="#713F12"/>
    </svg>`,

  eggshell: (size, cls) => `
    <svg viewBox="0 0 32 32" width="${size}" height="${size}" class="${cls}">
      <path d="M 8 20 Q 8 26 16 26 Q 24 26 24 20 L 22 17 L 19 20 L 16 16 L 13 20 L 10 17 Z" fill="#FEF3C7" stroke="#D97706" stroke-width="1.5"/>
      <path d="M 10 13 L 13 16 L 16 12 L 19 16 L 22 13 Q 23 7 16 7 Q 9 7 10 13 Z" fill="#FFFBEB" stroke="#D97706" stroke-width="1.5"/>
    </svg>`,

  apple_core: (size, cls) => `
    <svg viewBox="0 0 32 32" width="${size}" height="${size}" class="${cls}">
      <path d="M 12 8 C 8 8 7 14 11 17 C 8 20 9 25 12 25 L 20 25 C 23 25 24 20 21 17 C 25 14 24 8 20 8 Z" fill="#86EFAC" stroke="#16A34A" stroke-width="1.5"/>
      <line x1="16" y1="8" x2="16" y2="4" stroke="#78350F" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="14" cy="14" rx="1.5" ry="2.5" fill="#78350F"/>
      <ellipse cx="18" cy="18" rx="1.5" ry="2.5" fill="#78350F"/>
    </svg>`,

  biobin: (size, cls) => `
    <svg viewBox="0 0 32 32" width="${size}" height="${size}" class="${cls}">
      <rect x="7" y="10" width="18" height="18" rx="3" fill="#22C55E" stroke="#15803D" stroke-width="1.5"/>
      <rect x="5" y="7" width="22" height="4" rx="2" fill="#15803D"/>
      <path d="M 16 14 C 13 14 11 17 11 20 C 13 20 16 18 16 14 Z" fill="#86EFAC"/>
      <path d="M 16 17 C 19 17 21 19 21 22 C 19 22 16 20 16 17 Z" fill="#BBF7D0"/>
    </svg>`,

  compound_trash: (size, cls) => `
    <svg viewBox="0 0 32 32" width="${size}" height="${size}" class="${cls}">
      <ellipse cx="16" cy="22" rx="12" ry="6" fill="#A8A29E"/>
      <polygon points="8,22 14,14 18,17 24,19 19,25" fill="#78716C"/>
      <circle cx="9" cy="11" r="1.5" fill="#DC2626"/>
      <circle cx="23" cy="10" r="1.5" fill="#DC2626"/>
    </svg>`,

  chocolate: (size, cls) => `
    <svg viewBox="0 0 32 32" width="${size}" height="${size}" class="${cls}">
      <rect x="6" y="8" width="20" height="16" rx="2" fill="#78350F" stroke="#451A03" stroke-width="1.5"/>
      <line x1="16" y1="8" x2="16" y2="24" stroke="#451A03" stroke-width="1.5"/>
      <line x1="6" y1="16" x2="26" y2="16" stroke="#451A03" stroke-width="1.5"/>
      <polygon points="6,8 14,8 6,16" fill="#F59E0B" opacity="0.8"/>
    </svg>`,

  wrapper: (size, cls) => `
    <svg viewBox="0 0 32 32" width="${size}" height="${size}" class="${cls}">
      <polygon points="5,11 10,16 5,21" fill="#EA580C"/>
      <polygon points="27,11 22,16 27,21" fill="#EA580C"/>
      <rect x="10" y="10" width="12" height="12" rx="2" fill="#F97316" stroke="#C2410C" stroke-width="1.5"/>
      <circle cx="16" cy="16" r="3" fill="#FEF08A"/>
    </svg>`,

  backpack: (size, cls) => `
    <svg viewBox="0 0 32 32" width="${size}" height="${size}" class="${cls}">
      <path d="M 8 12 Q 16 6 24 12 L 25 26 Q 16 28 7 26 Z" fill="#EC4899" stroke="#BE185D" stroke-width="1.5"/>
      <path d="M 11 6 Q 16 2 21 6" stroke="#BE185D" stroke-width="2" fill="none" stroke-linecap="round"/>
      <rect x="10" y="16" width="12" height="9" rx="2" fill="#F472B6" stroke="#BE185D" stroke-width="1"/>
      <circle cx="16" cy="18" r="1.5" fill="#FFFFFF"/>
    </svg>`,

  ladle: (size, cls) => `
    <svg viewBox="0 0 32 32" width="${size}" height="${size}" class="${cls}">
      <line x1="26" y1="6" x2="14" y2="20" stroke="#64748B" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="10" cy="22" rx="6" ry="5" fill="#94A3B8" stroke="#475569" stroke-width="1.5"/>
    </svg>`,

  steaming_pot: (size, cls) => `
    <svg viewBox="0 0 32 32" width="${size}" height="${size}" class="${cls}">
      <rect x="6" y="14" width="20" height="12" rx="3" fill="#94A3B8" stroke="#475569" stroke-width="1.5"/>
      <line x1="4" y1="14" x2="28" y2="14" stroke="#475569" stroke-width="2" stroke-linecap="round"/>
      <path d="M 12 11 Q 13 8 12 5" stroke="#CBD5E1" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M 20 11 Q 21 8 20 5" stroke="#CBD5E1" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`,

  notebook: (size, cls) => `
    <svg viewBox="0 0 32 32" width="${size}" height="${size}" class="${cls}">
      <rect x="8" y="5" width="18" height="22" rx="2" fill="#EF4444" stroke="#B91C1C" stroke-width="1.5"/>
      <line x1="6" y1="9" x2="10" y2="9" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
      <line x1="6" y1="15" x2="10" y2="15" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
      <line x1="6" y1="21" x2="10" y2="21" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
      <rect x="12" y="9" width="10" height="7" rx="1" fill="#FFFFFF"/>
    </svg>`,

  scrap_paper: (size, cls) => `
    <svg viewBox="0 0 32 32" width="${size}" height="${size}" class="${cls}">
      <polygon points="7,5 21,5 25,9 25,27 7,27" fill="#FEF08A" stroke="#CA8A04" stroke-width="1.5"/>
      <polygon points="21,5 21,9 25,9" fill="#FDE047"/>
      <line x1="10" y1="13" x2="18" y2="13" stroke="#854D0E" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="10" y1="17" x2="22" y2="17" stroke="#854D0E" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="10" y1="21" x2="16" y2="21" stroke="#854D0E" stroke-width="1.5" stroke-linecap="round"/>
    </svg>`,

  paper_boat: (size, cls) => `
    <svg viewBox="0 0 32 32" width="${size}" height="${size}" class="${cls}">
      <polygon points="4,20 28,20 23,26 9,26" fill="#0284C7"/>
      <polygon points="16,8 16,20 7,20" fill="#38BDF8"/>
      <polygon points="16,11 23,20 16,20" fill="#BAE6FD"/>
    </svg>`,

  faded_shirt: (size, cls) => `
    <svg viewBox="0 0 32 32" width="${size}" height="${size}" class="${cls}">
      <path d="M 9 10 L 13 7 L 19 7 L 23 10 L 25 13 L 21 15 L 20 13 L 20 25 L 12 25 L 12 13 L 11 15 L 7 13 Z" fill="#6EE7B7" stroke="#10B981" stroke-width="1.5"/>
      <path d="M 13 7 Q 16 11 19 7" fill="#FFFFFF"/>
    </svg>`,

  trash_bin: (size, cls) => `
    <svg viewBox="0 0 32 32" width="${size}" height="${size}" class="${cls}">
      <rect x="9" y="10" width="14" height="16" rx="2" fill="#EF4444" stroke="#991B1B" stroke-width="1.5"/>
      <line x1="7" y1="10" x2="25" y2="10" stroke="#991B1B" stroke-width="2" stroke-linecap="round"/>
      <rect x="13" y="7" width="6" height="3" rx="1" fill="#991B1B"/>
    </svg>`,

  sunglasses: (size, cls) => `
    <svg viewBox="0 0 32 32" width="${size}" height="${size}" class="${cls}">
      <path d="M 5 15 Q 10 13 14 15 L 14 18 Q 10 23 5 18 Z" fill="#1E293B"/>
      <path d="M 18 15 Q 22 13 27 15 L 27 18 Q 22 23 18 18 Z" fill="#1E293B"/>
      <line x1="14" y1="16" x2="18" y2="16" stroke="#475569" stroke-width="2"/>
    </svg>`,

  jacket: (size, cls) => `
    <svg viewBox="0 0 32 32" width="${size}" height="${size}" class="${cls}">
      <path d="M 7 11 L 12 7 L 20 7 L 25 11 L 27 15 L 22 17 L 21 14 L 21 26 L 11 26 L 11 14 L 10 17 L 5 15 Z" fill="#2563EB" stroke="#1D4ED8" stroke-width="1.5"/>
      <line x1="16" y1="11" x2="16" y2="26" stroke="#93C5FD" stroke-width="1.5"/>
    </svg>`,

  torn_rag: (size, cls) => `
    <svg viewBox="0 0 32 32" width="${size}" height="${size}" class="${cls}">
      <path d="M 8 9 L 24 9 L 23 18 L 25 24 L 20 22 L 17 25 L 14 21 L 11 24 L 7 18 Z" fill="#FB923C" stroke="#C2410C" stroke-width="1.5"/>
      <line x1="12" y1="12" x2="15" y2="16" stroke="#7C2D12" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="19" y1="14" x2="17" y2="18" stroke="#7C2D12" stroke-width="1.5" stroke-linecap="round"/>
    </svg>`,

  swap_box: (size, cls) => `
    <svg viewBox="0 0 32 32" width="${size}" height="${size}" class="${cls}">
      <path d="M 6 12 L 16 6 L 26 12 L 26 23 L 16 28 L 6 23 Z" fill="#10B981" stroke="#047857" stroke-width="1.5"/>
      <polyline points="6,12 16,17 26,12" stroke="#047857" stroke-width="1.5" fill="none"/>
      <line x1="16" y1="17" x2="16" y2="28" stroke="#047857" stroke-width="1.5"/>
      <path d="M 16 11 C 15 9 13 9 12 10.5 C 11 12 16 15 16 15 C 16 15 21 12 20 10.5 C 19 9 17 9 16 11 Z" fill="#EF4444"/>
    </svg>`,

  folding_board: (size, cls) => `
    <svg viewBox="0 0 32 32" width="${size}" height="${size}" class="${cls}">
      <rect x="6" y="6" width="20" height="22" rx="2" fill="#FEF3C7" stroke="#D97706" stroke-width="1.5"/>
      <rect x="11" y="4" width="10" height="4" rx="1" fill="#78350F"/>
      <line x1="10" y1="13" x2="22" y2="13" stroke="#D97706" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="10" y1="18" x2="22" y2="18" stroke="#D97706" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="10" y1="23" x2="18" y2="23" stroke="#D97706" stroke-width="1.5" stroke-linecap="round"/>
    </svg>`,

  magnifier: (size, cls) => `
    <svg viewBox="0 0 32 32" width="${size}" height="${size}" class="${cls}">
      <circle cx="13" cy="13" r="7" stroke="#2563EB" stroke-width="2.5" fill="#DBEAFE"/>
      <line x1="18" y1="18" x2="26" y2="26" stroke="#1D4ED8" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`,

  // UI States & Status
  lock: (size, cls) => `
    <svg viewBox="0 0 32 32" width="${size}" height="${size}" class="${cls}">
      <rect x="8" y="14" width="16" height="13" rx="3" fill="#F59E0B" stroke="#B45309" stroke-width="1.5"/>
      <path d="M 11 14 L 11 10 C 11 6.5 13.5 5 16 5 C 18.5 5 21 6.5 21 10 L 21 14" stroke="#78350F" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <circle cx="16" cy="20" r="2" fill="#78350F"/>
    </svg>`,

  unlock: (size, cls) => `
    <svg viewBox="0 0 32 32" width="${size}" height="${size}" class="${cls}">
      <rect x="8" y="14" width="16" height="13" rx="3" fill="#10B981" stroke="#047857" stroke-width="1.5"/>
      <path d="M 11 11 L 11 8 C 11 4.5 13.5 3 16 3 C 18.5 3 21 4.5 21 8" stroke="#065F46" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <circle cx="16" cy="20" r="2" fill="#065F46"/>
    </svg>`,

  trophy: (size, cls) => `
    <svg viewBox="0 0 40 40" width="${size}" height="${size}" class="${cls}">
      <path d="M 12 8 L 28 8 L 28 18 C 28 23 23 27 20 27 C 17 27 12 23 12 18 Z" fill="#F1C40F" stroke="#D4AC0D" stroke-width="2"/>
      <path d="M 12 11 L 7 11 Q 6 17 12 18" stroke="#D4AC0D" stroke-width="2" fill="none"/>
      <path d="M 28 11 L 33 11 Q 34 17 28 18" stroke="#D4AC0D" stroke-width="2" fill="none"/>
      <rect x="18" y="27" width="4" height="6" fill="#D4AC0D"/>
      <rect x="13" y="33" width="14" height="4" rx="2" fill="#78350F"/>
    </svg>`,

  battery_empty: (size, cls) => `
    <svg viewBox="0 0 32 32" width="${size}" height="${size}" class="${cls}">
      <rect x="5" y="10" width="20" height="12" rx="2" fill="none" stroke="#EF4444" stroke-width="2"/>
      <rect x="25" y="13" width="2" height="6" rx="1" fill="#EF4444"/>
      <rect x="7" y="12" width="4" height="8" rx="1" fill="#EF4444"/>
    </svg>`,

  check: (size, cls) => `
    <svg viewBox="0 0 24 24" width="${size}" height="${size}" class="${cls}">
      <circle cx="12" cy="12" r="10" fill="#2ECC71"/>
      <path d="M 7 12 L 10 15 L 17 8" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,

  moon: (size, cls) => `
    <svg viewBox="0 0 32 32" width="${size}" height="${size}" class="${cls}">
      <path d="M 21 8 A 10 10 0 0 0 23 22 A 11 11 0 1 1 21 8 Z" fill="#F1C40F" stroke="#D4AC0D" stroke-width="1.5"/>
    </svg>`,

  sparkle: (size, cls) => `
    <svg viewBox="0 0 24 24" width="${size}" height="${size}" class="${cls}">
      <polygon points="12,2 14,9 21,12 14,15 12,22 10,15 3,12 10,9" fill="#F1C40F"/>
    </svg>`
};

export function getSvgIcon(iconName, { size = 24, className = '' } = {}) {
  const renderer = ICONS[iconName];
  if (renderer) {
    return renderer(size, className);
  }
  return '';
}
