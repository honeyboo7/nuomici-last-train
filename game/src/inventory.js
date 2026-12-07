// inventory.js — the item catalogue and the two real item combinations.
// Items are little hand-drawn SVG cards; the strip at the bottom of the screen
// renders whatever the state machine says the player is carrying.

export const ITEMS = {
  marble: {
    name: '玻璃珠',
    desc: '一颗透亮的玻璃珠，在灯下会发光。',
    svg: `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="17" fill="#bfe6f5" stroke="#5b8fb0" stroke-width="2.5"/><circle cx="18" cy="17" r="5.5" fill="#ffffff" opacity=".9"/><path d="M12 30 Q24 20 36 30" stroke="#7fc7de" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
  },
  umbrella: {
    name: '小伞',
    desc: '一把樱花粉的小伞，刚好够遮住一只小幽灵。',
    svg: `<svg viewBox="0 0 48 48"><path d="M6 22 Q24 4 42 22 Q36 17 30 22 Q24 17 18 22 Q12 17 6 22Z" fill="#f6a8c1" stroke="#c96b8d" stroke-width="2.5" stroke-linejoin="round"/><path d="M24 13 V36 Q24 42 29 40" stroke="#8a5a3b" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
  },
  key: {
    name: '黄铜钥匙',
    desc: '失物招领箱里的黄铜钥匙，柄上刻着一朵樱花。',
    svg: `<svg viewBox="0 0 48 48"><circle cx="15" cy="15" r="8" fill="none" stroke="#d9a441" stroke-width="4"/><path d="M21 21 L38 38 M32 32 L38 27 M36 36 L41 31" stroke="#d9a441" stroke-width="4" stroke-linecap="round"/></svg>`,
  },
  letter: {
    name: '没寄出的信',
    desc: '信封上泛着淡淡的金光，收信人那一行……看不清。',
    svg: `<svg viewBox="0 0 48 48"><rect x="6" y="13" width="36" height="24" rx="3" fill="#fff6df" stroke="#d9a441" stroke-width="2.5"/><path d="M7 15 L24 28 L41 15" stroke="#d9a441" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="37" cy="32" r="4" fill="#f2b8c6"/></svg>`,
  },
  photo: {
    name: '一张合影',
    desc: '两个小小的身影，站在同一棵樱花树下。背面好像有字，怕雨淋。',
    svg: `<svg viewBox="0 0 48 48"><rect x="8" y="10" width="32" height="28" rx="3" fill="#fdfdf8" stroke="#9aa3ad" stroke-width="2.5"/><circle cx="19" cy="22" r="4" fill="#f6a8c1"/><circle cx="30" cy="22" r="4" fill="#cfe8f7"/><path d="M12 34 Q24 27 36 34" stroke="#a8c69f" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
  },
};

// The two combinations the game is built around:
// marble + letter, used at a lamp, refracts the lamplight and reveals the
// hidden line on the envelope; umbrella + photo shields the photo from the
// rain so the writing on its back can be read. Any other pairing answers honestly.
export function combine(a, b) {
  const pair = [a, b].sort().join('+');
  if (pair === 'letter+marble') return 'reveal';
  if (pair === 'photo+umbrella') return 'shield-photo';
  if (pair === 'key+letter') return 'locked-letter';
  if (pair === 'marble+umbrella') return 'pretty';
  return null;
}
