// scenes.js — the three hand-drawn SVG scenes and the two characters.
// Everything is drawn in code: wobbly round strokes, low-saturation pink +
// cream against deep night blue, one warm lamp as the visual anchor.
// The three symbols recur in every scene: the 23:59 station clock,
// the last train's light far away, and the letter's faint gold glow.

function rain(n, x0, x1, y0, y1, seed) {
  let s = '', v = seed;
  const rnd = () => (v = (v * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < n; i++) {
    const x = x0 + rnd() * (x1 - x0), y = y0 + rnd() * (y1 - y0), l = 12 + rnd() * 16;
    s += `<line x1="${x.toFixed(0)}" y1="${y.toFixed(0)}" x2="${(x - 4).toFixed(0)}" y2="${(y + l).toFixed(0)}" stroke="#9db8d9" stroke-width="2" opacity="${(0.14 + rnd() * 0.22).toFixed(2)}" stroke-linecap="round"/>`;
  }
  return s;
}

export const CLOCK_FACE = (cx, cy, r) => `
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fdf6e3" stroke="#3a4666" stroke-width="6"/>
  <circle cx="${cx}" cy="${cy}" r="${r - 9}" fill="none" stroke="#d9c9a3" stroke-width="2"/>
  <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - r + 16}" stroke="#2c3550" stroke-width="6" stroke-linecap="round"/>
  <line x1="${cx}" y1="${cy}" x2="${cx + r - 18}" y2="${cy + r - 22}" stroke="#2c3550" stroke-width="5" stroke-linecap="round" transform="rotate(28 ${cx} ${cy})"/>
  <circle cx="${cx}" cy="${cy}" r="6" fill="#c9506b"/>
  <text x="${cx}" y="${cy + r + 26}" text-anchor="middle" font-size="19" fill="#ffe9a8" font-weight="700" letter-spacing="3">23:59</text>`;

export function platformScene(trainHere, showLetterThought) {
  return `<svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-label="雨夜站台">
  <defs>
    <radialGradient id="lampGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ffd98a" stop-opacity=".85"/><stop offset="55%" stop-color="#ffca6a" stop-opacity=".28"/><stop offset="100%" stop-color="#ffca6a" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="skyP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#131c38"/><stop offset=".7" stop-color="#1d2c52"/><stop offset="1" stop-color="#27365e"/></linearGradient>
  </defs>
  <rect width="1280" height="720" fill="url(#skyP)"/>
  <circle cx="1120" cy="86" r="34" fill="#e8eef7" opacity=".8"/><circle cx="1106" cy="78" r="30" fill="#131c38" opacity=".35"/>
  ${rain(90, 0, 1280, 0, 560, 12345)}
  <!-- distant hills + the last train's light, far down the track -->
  <path d="M0 430 Q240 360 520 420 T1280 400 V560 H0Z" fill="#16223f"/>
  ${trainHere ? '' : `
  <!-- the last train, still far down the track: a small front silhouette + headlights + beam -->
  <path d="M1096 388 L1256 372 V478 L1104 476Z" fill="#3a4f7d" stroke="#ffd98a" stroke-width="3"/>
  <rect x="1128" y="396" width="84" height="34" rx="5" fill="#ffe9a8"/>
  <rect x="1226" y="400" width="20" height="30" rx="4" fill="#ffe9a8"/>
  <rect x="1116" y="444" width="120" height="14" rx="7" fill="#22304f"/>
  <circle cx="1136" cy="452" r="9" fill="#ffe9a8"/><circle cx="1226" cy="452" r="9" fill="#ffe9a8"/>
  <circle cx="1136" cy="452" r="22" fill="#ffe9a8" opacity=".3"/><circle cx="1226" cy="452" r="22" fill="#ffe9a8" opacity=".3"/>
  <path d="M1130 458 L1040 540 L1250 540 L1240 458Z" fill="#ffe9a8" opacity=".12"/>`}
  ${trainHere ? '' : `<circle cx="1212" cy="428" r="10" fill="#ffe9a8"/><circle cx="1212" cy="428" r="24" fill="#ffe9a8" opacity=".25"/>
  <circle cx="1176" cy="436" r="6" fill="#ffd98a" opacity=".8"/>`}
  ${showLetterThought ? `
  <!-- the letter, as the ghost's thought: a small gold envelope above it -->
  <circle cx="702" cy="338" r="8" fill="#fdf6e3" opacity=".85"/><circle cx="666" cy="306" r="6" fill="#fdf6e3" opacity=".7"/>
  <g transform="rotate(-8 618 259)"><rect x="576" y="228" width="84" height="62" rx="7" fill="#fff6df" stroke="#d9a441" stroke-width="3"/><path d="M578 232 L618 262 L660 232" stroke="#d9a441" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="648" cy="276" r="7" fill="#f2b8c6"/></g>
  <circle cx="618" cy="259" r="52" fill="#ffd98a" opacity=".12"/>` : ''}
  <!-- station roof -->
  <path d="M-10 118 L660 84 L700 150 L30 178Z" fill="#31456e" stroke="#0f1830" stroke-width="5" stroke-linejoin="round"/>
  <path d="M30 178 L700 150 L706 168 L36 196Z" fill="#f2b8c6" opacity=".85"/>
  <rect x="70" y="190" width="16" height="330" fill="#26355a"/><rect x="620" y="182" width="16" height="338" fill="#26355a"/>
  <!-- hanging sign -->
  <line x1="330" y1="112" x2="330" y2="150" stroke="#0f1830" stroke-width="5"/><line x1="470" y1="106" x2="470" y2="144" stroke="#0f1830" stroke-width="5"/>
  <rect x="286" y="148" width="230" height="58" rx="12" fill="#fdf6e3" stroke="#3a4666" stroke-width="4"/>
  <text x="401" y="188" text-anchor="middle" font-size="30" font-weight="700" fill="#31456e" letter-spacing="6">糯米糍站</text>
  <!-- the big clock, stopped at 23:59 -->
  ${CLOCK_FACE(1052, 168, 56)}
  <line x1="1052" y1="96" x2="1052" y2="112" stroke="#0f1830" stroke-width="6"/>
  <!-- ticket window -->
  <rect x="742" y="238" width="150" height="150" rx="10" fill="#22335a" stroke="#0f1830" stroke-width="4"/>
  <rect x="758" y="254" width="118" height="86" rx="6" fill="#ffe9a8" opacity=".92"/>
  <path d="M758 282 H876 M758 310 H876 M797 254 V340 M837 254 V340" stroke="#b98a3e" stroke-width="3"/>
    <!-- vending machine, cold blue glow -->
  <rect x="928" y="252" width="86" height="168" rx="10" fill="#7fc7de" stroke="#0f1830" stroke-width="4"/>
  <rect x="940" y="264" width="62" height="66" rx="6" fill="#eafaff"/>
  <rect x="946" y="272" width="14" height="22" rx="3" fill="#f2b8c6"/><rect x="964" y="272" width="14" height="22" rx="3" fill="#ffe9a8"/><rect x="982" y="272" width="14" height="22" rx="3" fill="#a8c69f"/>
  <rect x="940" y="342" width="62" height="20" rx="4" fill="#22335a"/><circle cx="995" cy="382" r="7" fill="#ffd98a"/>
  <!-- bench -->
  <g stroke="#5b4632" stroke-width="7" stroke-linecap="round"><line x1="96" y1="452" x2="330" y2="452"/><line x1="96" y1="486" x2="330" y2="486"/></g>
  <path d="M104 420 H322 M104 436 H322" stroke="#7a5f42" stroke-width="9" stroke-linecap="round"/>
  <line x1="118" y1="486" x2="118" y2="528" stroke="#3d2f22" stroke-width="8"/><line x1="308" y1="486" x2="308" y2="528" stroke="#3d2f22" stroke-width="8"/>
  <!-- the one warm lamp + its cone of light -->
  <line x1="430" y1="196" x2="430" y2="252" stroke="#0f1830" stroke-width="6"/>
  <path d="M404 286 L430 246 L456 286Z" fill="#2c3550"/>
  <circle cx="430" cy="292" r="13" fill="#ffe9a8"/>
  <ellipse cx="430" cy="330" rx="330" ry="270" fill="url(#lampGlow)"/>
  <path d="M398 292 L150 560 H710Z" fill="#ffca6a" opacity=".10"/>
  <!-- platform floor + puddles -->
  <path d="M0 520 H1280 V720 H0Z" fill="#2a3a63"/>
  <path d="M0 520 H1280" stroke="#f2b8c6" stroke-width="5" opacity=".5"/>
  <ellipse cx="300" cy="600" rx="130" ry="15" fill="#9db8d9" opacity=".28"/><ellipse cx="880" cy="640" rx="170" ry="17" fill="#9db8d9" opacity=".22"/><ellipse cx="560" cy="566" rx="80" ry="10" fill="#ffe9a8" opacity=".20"/>
  <!-- tracks on the right -->
  <path d="M1010 560 L1280 520 M1010 596 L1280 566" stroke="#0d1526" stroke-width="9"/>
  <path d="M1046 550 L1070 592 M1126 540 L1150 582 M1206 530 L1230 572" stroke="#46587e" stroke-width="7"/>
  ${trainHere ? `
  <!-- the last train, arrived: warm doors open -->
  <rect x="880" y="238" width="400" height="252" rx="18" fill="#31456e" stroke="#0f1830" stroke-width="5"/>
  <rect x="896" y="262" width="86" height="70" rx="8" fill="#ffe9a8"/><rect x="1078" y="262" width="86" height="70" rx="8" fill="#ffe9a8"/><rect x="1180" y="262" width="86" height="70" rx="8" fill="#ffe9a8"/>
  <rect x="992" y="256" width="76" height="234" rx="8" fill="#ffdf9e" stroke="#0f1830" stroke-width="4"/>
  <path d="M1030 256 V490" stroke="#b98a3e" stroke-width="4"/>
  <circle cx="912" cy="452" r="11" fill="#ffe9a8"/><circle cx="1248" cy="452" r="11" fill="#ffe9a8"/>
  <rect x="880" y="490" width="400" height="14" fill="#f2b8c6"/>` : ''}
  ${rain(40, 760, 1280, 60, 480, 777)}
</svg>`;
}

export function waitingScene() {
  return `<svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-label="候车室">
  <defs><radialGradient id="stoveGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#ffb066" stop-opacity=".8"/><stop offset="100%" stop-color="#ffb066" stop-opacity="0"/></radialGradient>
  <linearGradient id="wallW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3b52"/><stop offset="1" stop-color="#5d4356"/></linearGradient></defs>
  <rect width="1280" height="720" fill="url(#wallW)"/>
  <rect x="0" y="520" width="1280" height="200" fill="#3a2c33"/>
  <path d="M0 520 H1280" stroke="#f2b8c6" stroke-width="4" opacity=".4"/>
  <path d="M120 520 L260 720 M420 520 L520 720 M760 520 L820 720 M1060 520 L1100 720" stroke="#2e2129" stroke-width="5"/>
  <!-- rainy window, close-up interior framing -->
  <rect x="856" y="70" width="330" height="330" rx="14" fill="#1d2c52" stroke="#2e2129" stroke-width="8"/>
  <path d="M856 235 H1186 M1021 70 V400" stroke="#2e2129" stroke-width="7"/>
  ${rain(46, 876, 1166, 90, 380, 4242)}
  <circle cx="1128" cy="120" r="22" fill="#e8eef7" opacity=".75"/>
  <circle cx="950" cy="330" r="7" fill="#ffe9a8"/><circle cx="950" cy="330" r="18" fill="#ffe9a8" opacity=".25"/>
    <!-- old poster -->
  <g transform="rotate(-2 300 210)"><rect x="196" y="96" width="212" height="238" rx="8" fill="#fdf6e3" stroke="#2e2129" stroke-width="4"/>
  <circle cx="302" cy="168" r="40" fill="#f6a8c1"/><path d="M222 268 Q302 214 382 268 V318 H222Z" fill="#a8c69f"/>
  <text x="302" y="252" text-anchor="middle" font-size="21" font-weight="700" fill="#31456e">樱花开了的时候</text>
  <text x="302" y="282" text-anchor="middle" font-size="15" fill="#7a6a55">把想说的话 · 亲手交出去</text></g>
  <!-- hanging lamp -->
  <line x1="600" y1="0" x2="600" y2="86" stroke="#2e2129" stroke-width="6"/><path d="M562 122 L600 82 L638 122Z" fill="#2c3550"/><circle cx="600" cy="128" r="11" fill="#ffe9a8"/><ellipse cx="600" cy="180" rx="230" ry="130" fill="#ffca6a" opacity=".13"/>
  <!-- stove with a real fire -->
  <ellipse cx="150" cy="430" rx="150" ry="120" fill="url(#stoveGlow)"/>
  <rect x="86" y="330" width="128" height="150" rx="16" fill="#2c2c38" stroke="#17171f" stroke-width="5"/>
  <rect x="112" y="366" width="76" height="70" rx="10" fill="#17171f"/>
  <path d="M150 428 Q132 398 148 378 Q156 396 164 382 Q176 402 162 428Z" fill="#ffb066"/><path d="M150 428 Q142 410 151 398 Q160 412 156 428Z" fill="#ffe9a8"/>
  <rect x="128" y="292" width="44" height="42" rx="6" fill="#2c2c38" stroke="#17171f" stroke-width="4"/>
  <text x="150" y="512" text-anchor="middle" font-size="17" fill="#e8c9d4">暖炉 · 还温着</text>
  <!-- lost-and-found cabinet -->
  <rect x="470" y="238" width="272" height="252" rx="12" fill="#5d4632" stroke="#2e2129" stroke-width="5"/>
  <rect x="486" y="254" width="240" height="52" rx="8" fill="#fdf6e3"/>
  <text x="606" y="289" text-anchor="middle" font-size="24" font-weight="700" fill="#5d4632" letter-spacing="4">失物招领</text>
  <rect x="486" y="322" width="112" height="150" rx="8" fill="#6d543c" stroke="#2e2129" stroke-width="3"/><rect x="614" y="322" width="112" height="150" rx="8" fill="#6d543c" stroke="#2e2129" stroke-width="3"/>
  <circle cx="586" cy="398" r="7" fill="#ffd98a"/><circle cx="626" cy="398" r="7" fill="#ffd98a"/>
  <path d="M510 350 Q540 338 570 350 M638 350 Q668 338 698 350" stroke="#2e2129" stroke-width="3" fill="none" opacity=".5"/>
  <!-- waiting chairs -->
  <g stroke="#31456e" stroke-width="8" stroke-linecap="round"><line x1="820" y1="470" x2="1150" y2="470"/><line x1="820" y1="506" x2="1150" y2="506"/></g>
  <path d="M836 430 H1134" stroke="#3d5484" stroke-width="10" stroke-linecap="round"/>
  <line x1="856" y1="506" x2="856" y2="548" stroke="#22335a" stroke-width="8"/><line x1="1114" y1="506" x2="1114" y2="548" stroke="#22335a" stroke-width="8"/>
  ${CLOCK_FACE(452, 118, 30)}
</svg>`;
}

export function treeScene() {
  return `<svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-label="樱花树下">
  <defs><linearGradient id="skyT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#101a33"/><stop offset="1" stop-color="#24355c"/></linearGradient>
  <radialGradient id="lanternGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#ffd98a" stop-opacity=".8"/><stop offset="100%" stop-color="#ffd98a" stop-opacity="0"/></radialGradient></defs>
  <rect width="1280" height="720" fill="url(#skyT)"/>
  <circle cx="1080" cy="92" r="38" fill="#e8eef7" opacity=".85"/>
  ${rain(36, 0, 1280, 0, 420, 999)}
  <!-- the great sakura: vertical composition, trunk centre-left, crown overhead -->
  <path d="M470 720 Q452 540 486 420 Q470 300 420 210 M486 420 Q560 330 660 300 M486 420 Q420 340 330 320" stroke="#3a2c33" stroke-width="34" fill="none" stroke-linecap="round"/>
  <path d="M470 720 Q452 540 486 420" stroke="#54404a" stroke-width="20" fill="none" stroke-linecap="round"/>
  <g fill="#f2b8c6">
    <ellipse cx="300" cy="180" rx="150" ry="74"/><ellipse cx="500" cy="120" rx="180" ry="86"/><ellipse cx="700" cy="180" rx="150" ry="70"/>
    <ellipse cx="410" cy="226" rx="130" ry="56"/><ellipse cx="610" cy="240" rx="120" ry="52"/>
  </g>
  <g fill="#f8d3de"><ellipse cx="470" cy="140" rx="120" ry="52"/><ellipse cx="640" cy="150" rx="90" ry="44"/><ellipse cx="330" cy="200" rx="90" ry="40"/></g>
  <g fill="#fdf0f4"><circle cx="380" cy="300" r="7"/><circle cx="560" cy="330" r="6"/><circle cx="680" cy="290" r="7"/><circle cx="250" cy="330" r="5"/><circle cx="480" cy="270" r="5"/></g>
  <!-- ground -->
  <path d="M0 560 Q400 520 760 552 T1280 540 V720 H0Z" fill="#22335a"/>
  <path d="M0 560 Q400 520 760 552" stroke="#f2b8c6" stroke-width="4" fill="none" opacity=".45"/>
  <ellipse cx="480" cy="600" rx="200" ry="20" fill="#f2b8c6" opacity=".20"/>
  <!-- the digging mound, third stone from the trunk -->
  <path d="M560 618 Q640 572 724 618 Q640 640 560 618Z" fill="#31456e" stroke="#16223f" stroke-width="4"/>
  <circle cx="600" cy="586" r="10" fill="#8b98ad"/><circle cx="648" cy="578" r="12" fill="#a7b2c4"/><circle cx="694" cy="588" r="10" fill="#8b98ad"/>
  <!-- stone lantern, the tree scene's lamp -->
  <ellipse cx="916" cy="470" rx="170" ry="150" fill="url(#lanternGlow)"/>
  <rect x="896" y="470" width="40" height="90" fill="#5d6a82"/><rect x="872" y="420" width="88" height="56" rx="8" fill="#74839c"/>
  <rect x="888" y="432" width="56" height="32" rx="5" fill="#ffe9a8"/>
  <path d="M856 420 L916 384 L976 420Z" fill="#46587e"/><rect x="884" y="560" width="64" height="14" fill="#46587e"/>
  <!-- little station silhouette, far right, and its clock -->
  <path d="M1080 470 H1280 V560 H1080Z" fill="#16223f"/><path d="M1064 470 L1140 424 H1280 V470Z" fill="#0f1830"/>
  ${CLOCK_FACE(1172, 496, 24)}
  <circle cx="1030" cy="520" r="6" fill="#ffe9a8"/><circle cx="1030" cy="520" r="16" fill="#ffe9a8" opacity=".25"/>
</svg>`;
}

// The stationmaster: a pink-cheeked mochi cat in a navy cap and red scarf.
// Big and central in every screenshot — never a generic white cat.
export function catSVG() {
  return `<svg viewBox="0 0 240 260">
  <ellipse cx="120" cy="238" rx="86" ry="14" fill="#0d1526" opacity=".35"/>
  <path d="M52 236 Q44 130 78 96 Q120 62 162 96 Q196 130 188 236 Q120 254 52 236Z" fill="#fff8f6" stroke="#e5c9cf" stroke-width="4"/>
  <path d="M64 108 Q40 84 52 62 Q78 66 88 92Z" fill="#fff8f6" stroke="#e5c9cf" stroke-width="4"/><path d="M176 108 Q200 84 188 62 Q162 66 152 92Z" fill="#fff8f6" stroke="#e5c9cf" stroke-width="4"/>
  <path d="M68 100 Q52 82 58 70 Q74 74 82 90Z" fill="#f6a8c1"/><path d="M172 100 Q188 82 182 70 Q166 74 158 90Z" fill="#f6a8c1"/>
  <!-- station cap -->
  <path d="M66 84 Q120 44 174 84 L174 66 Q120 30 66 66Z" fill="#31456e" stroke="#22335a" stroke-width="3"/>
  <path d="M60 86 Q120 66 180 86 L180 94 Q120 76 60 94Z" fill="#22335a"/>
  <circle cx="120" cy="58" r="9" fill="#ffd98a" stroke="#b98a3e" stroke-width="2"/>
  <!-- face -->
  <circle cx="94" cy="128" r="7" fill="#2c3550"/><circle cx="146" cy="128" r="7" fill="#2c3550"/>
  <circle cx="96.5" cy="125.5" r="2.4" fill="#fff"/><circle cx="148.5" cy="125.5" r="2.4" fill="#fff"/>
  <path d="M114 142 Q120 147 126 142" stroke="#2c3550" stroke-width="3" fill="none" stroke-linecap="round"/>
  <ellipse cx="72" cy="146" rx="13" ry="8" fill="#f6a8c1" opacity=".85"/><ellipse cx="168" cy="146" rx="13" ry="8" fill="#f6a8c1" opacity=".85"/>
  <path d="M38 132 H66 M42 148 L68 144 M202 132 H174 M198 148 L172 144" stroke="#d9c9cf" stroke-width="3" stroke-linecap="round"/>
  <!-- red scarf + gold badge -->
  <path d="M76 176 Q120 194 164 176 L158 200 Q120 214 82 200Z" fill="#c9506b"/>
  <path d="M146 196 L164 196 L158 232 L142 226Z" fill="#c9506b"/>
  <circle cx="120" cy="222" r="8" fill="#ffd98a" stroke="#b98a3e" stroke-width="2"/>
  <ellipse cx="66" cy="222" rx="14" ry="10" fill="#fff8f6" stroke="#e5c9cf" stroke-width="3"/><ellipse cx="174" cy="222" rx="14" ry="10" fill="#fff8f6" stroke="#e5c9cf" stroke-width="3"/>
</svg>`;
}

// The little ghost: translucent, round, dragging a tiny suitcase.
export function ghostSVG() {
  return `<svg viewBox="0 0 200 250">
  <ellipse cx="96" cy="232" rx="64" ry="11" fill="#0d1526" opacity=".3"/>
  <g opacity=".92">
  <path d="M38 224 Q28 110 58 74 Q96 34 134 74 Q164 110 154 224 L136 206 L118 226 L96 208 L74 226 L56 206Z" fill="#eef6ff" opacity=".82" stroke="#bcd6f2" stroke-width="4" stroke-linejoin="round"/>
  <circle cx="78" cy="112" r="6.5" fill="#31456e"/><circle cx="116" cy="112" r="6.5" fill="#31456e"/>
  <ellipse cx="97" cy="130" rx="6" ry="8" fill="#31456e"/>
  <ellipse cx="60" cy="128" rx="10" ry="6" fill="#bcd6f2" opacity=".8"/><ellipse cx="134" cy="128" rx="10" ry="6" fill="#bcd6f2" opacity=".8"/>
  <path d="M40 168 Q14 148 26 124" stroke="#bcd6f2" stroke-width="9" fill="none" stroke-linecap="round"/>
  </g>
  <!-- tiny suitcase -->
  <path d="M22 196 Q14 214 22 226" stroke="#bcd6f2" stroke-width="7" fill="none" stroke-linecap="round"/>
  <rect x="2" y="216" width="46" height="34" rx="7" fill="#8a5a3b" stroke="#5d3a24" stroke-width="3"/>
  <path d="M8 228 H42 M25 216 V250" stroke="#5d3a24" stroke-width="3"/>
  <circle cx="25" cy="210" r="4" fill="#ffd98a"/>
</svg>`;
}
