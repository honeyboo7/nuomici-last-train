// main.js — interaction engine: scenes, hotspots, dialogue, puzzles.
// Module map (what the dossier outline shows):
// state.js five-phase state machine (INTRO → … → DEPARTURE)
// scenes.js three hand-drawn SVG scenes + cat / ghost characters
// dialogue.js all writing, the cover line, the one remembered choice
// inventory.js item catalogue + the marble×letter combination
// main.js this engine: clicks, pickups, uses, scene changes, endings

import { createState, advancePhase, has, give, PHASE_LABEL, OBJECTIVE} from './state.js';
import { platformScene, waitingScene, treeScene, catSVG, ghostSVG} from './scenes.js';
import { INTRO, BIG_CHOICE, ENDING, COVER_LINE} from './dialogue.js';
import { ITEMS, combine} from './inventory.js';

const $ = (id) => document.getElementById(id);
const state = createState();
const shot = new URLSearchParams(location.search).get('shot');

// ---------- tiny WebAudio feedback: pickup chime, dialogue blip, train bell ----------
let audio = null;
function tone(freq, dur = 0.12, type = 'sine', gain = 0.05, when = 0) {
try {
audio??= new (window.AudioContext || window.webkitAudioContext)();
const t = audio.currentTime + when;
const o = audio.createOscillator(), g = audio.createGain();
o.type = type; o.frequency.value = freq;
g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
o.connect(g).connect(audio.destination); o.start(t); o.stop(t + dur);
} catch { /* sound is decoration; silence is fine */}
}
const chime = () => { tone(880,.14, 'sine',.06); tone(1318,.2, 'sine',.05,.09);};
const blip = () => tone(520,.06, 'triangle',.03);
const bell = () => { tone(1568,.5, 'sine',.05); tone(1568,.6, 'sine',.05,.55);};

// ---------- dialogue engine: a queue of lines, click to advance, one choice ----------
let queue = [], current = null, choice = null, afterQueue = null;
function say(lines, after = null) { queue = [...lines]; afterQueue = after; nextLine();}
const NOTE_SVG = `<svg viewBox="0 0 64 64"><rect x="26" y="10" width="12" height="7" rx="2" fill="#d9a441"/><rect x="22" y="17" width="20" height="28" rx="4" fill="#ffe9a8" stroke="#d9a441" stroke-width="2.5"/><circle cx="32" cy="31" r="6" fill="#ffc94d"/><path d="M32 45 v5 M25 52 h14" stroke="#d9a441" stroke-width="2.5" stroke-linecap="round"/></svg>`;
function setLine(line) {
current = line;
$('who').textContent = line.who === 'cat'? '糯米糍站长': line.who === 'ghost'? '小幽灵': '旁白';
$('who').className = line.who;
$('portrait').innerHTML = line.who === 'cat' ? catSVG() : line.who === 'ghost' ? ghostSVG() : NOTE_SVG;
$('text').textContent = line.text;
$('status').textContent = line.text;
$('choices').style.display = 'none';
$('next').style.visibility = 'visible';
}
function nextLine() {
if (choice) return;
if (queue.length === 0) { const cb = afterQueue; afterQueue = null; if (cb) cb(); return;}
setLine(queue.shift()); blip();
}
function askChoice() {
choice = BIG_CHOICE;
setLine({ who: BIG_CHOICE.who, text: BIG_CHOICE.text});
$('next').style.visibility = 'hidden';
const box = $('choices'); box.innerHTML = ''; box.style.display = 'flex';
for (const opt of BIG_CHOICE.options) {
const b = document.createElement('button');
b.textContent = opt.label;
b.onclick = (e) => { e.stopPropagation(); state.flags.choiceAnswer = opt.id; choice = null; say(opt.reply, maybeGoWaiting);};
box.appendChild(b);
}
}
$('dialogue').addEventListener('click', nextLine);

// ---------- inventory strip ----------
function renderInventory() {
const slots = $('slots'); slots.innerHTML = '';
const shown = Math.max(4, state.inventory.length);
for (let i = 0; i < shown; i++) {
const id = state.inventory[i];
const d = document.createElement('div');
d.className = 'slot' + (id? ' filled': '') + (state.selectedItem === id && id? ' selected': '');
if (id) {
d.innerHTML = ITEMS[id].svg + `<span class="nm">${ITEMS[id].name}</span>`;
d.title = ITEMS[id].name;
d.onclick = () => clickItem(id);
}
slots.appendChild(d);
}
}
function clickItem(id) {
if (state.selectedItem && state.selectedItem!== id) {
const a = state.selectedItem, b = id; state.selectedItem = null; renderInventory();
tryCombine(a, b); return;
}
state.selectedItem = state.selectedItem === id? null: id;
renderInventory();
if (state.selectedItem) say([{ who: 'note', text: `${ITEMS[id].desc}（再点一件道具可以试着组合，点场景里的东西可以直接用）`}]);
}
function tryCombine(a, b) {
const result = combine(a, b);
if (result === 'reveal') { revealHiddenLine(); return;}
if (result === 'locked-letter') { say([{ who: 'cat', text: '钥匙是开铁盒的，不是开信的。信，要亲手交出去才行。'}]); return;}
if (result === 'pretty') { say([{ who: 'ghost', text: '哇，玻璃珠挂在伞尖上，像一颗小星星。'}]); return;}
if (result === 'shield-photo') { shieldPhoto(); return;}
say([{ who: 'cat', text: '这两样凑不到一块儿去。再想想。'}]);
}
function pickup(item, lines, after = null) {
give(state, item); chime(); renderInventory(); say(lines, after);
}

// The second combination payoff: the umbrella shields the photo from the rain
// so the writing on its back can be read — and the ending remembers it.
function shieldPhoto() {
if (state.flags.photoRead) { say([{ who: 'note', text: '合影背面那行小字还在：「等我回来。——写给站台的人」'}]); return;}
state.flags.photoRead = true; chime();
say([
{ who: 'note', text: '站长把小伞撑在合影上方，雨水顺着伞面滑下去——'},
{ who: 'note', text: '合影背面浮现一行小字：「等我回来。——写给站台的人」'},
{ who: 'ghost', text: '……是他写的。他说过等我回来。我都快忘了。'},
{ who: 'cat', text: '那这封信，更得替他寄到了。'},
]);
}

// The combination payoff: marble held to the light reveals the hidden line.
function revealHiddenLine() {
if (!has(state, 'letter')) { say([{ who: 'cat', text: '玻璃珠透亮得很——可现在还没有什么要照的东西。'}]); return;}
if (state.flags.hiddenLineRead) { say([{ who: 'note', text: '信封上的金字还亮着：「给小满。樱花开的时候，我就回来。」'}]); return;}
state.flags.hiddenLineRead = true; chime();
say([
{ who: 'note', text: '站长把玻璃珠举到灯下，光折出一道小小的彩虹，正落在信封上——'},
{ who: 'note', text: '一行原本看不见的金字慢慢浮出来：「给小满。樱花开的时候，我就回来。」'},
{ who: 'ghost', text: '是我写的……我都快忘了，我还写了这一句。'},
{ who: 'cat', text: '这下收信人、心里话，全齐了。走，回站台——车快来了。'},
]);
}

// ---------- scenes & hotspots ----------
const SCENE_ART = { platform: () => platformScene(state.flags.trainArrived, !has(state, 'letter') && !state.flags.trainArrived), waiting: waitingScene, tree: treeScene};
const CHAR_POS = {
platform: { cat: { left: '27%', top: '46%', width: '17%'}, ghost: { left: '55%', top: '48%', width: '13.5%'}},
waiting: { cat: { left: '30%', top: '52%', width: '15%'}, ghost: { left: '63%', top: '54%', width: '12%'}},
tree: { cat: { left: '18%', top: '50%', width: '16%'}, ghost: { left: '52%', top: '52%', width: '12.5%'}},
};
// Hotspot table: position in %, label, when(state) visibility, and the click handler key.
const HOTSPOTS = [
// platform
{ scene: 'platform', id: 'bench', x: 17, y: 64, label: '长椅', act: 'bench', core: true},
{ scene: 'platform', id: 'vending', x: 75, y: 47, label: '贩卖机', act: 'vending'},
{ scene: 'platform', id: 'clock', x: 82, y: 24, label: '站钟 23:59', act: 'clock'},
{ scene: 'platform', id: 'ticket', x: 64, y: 42, label: '售票窗', act: 'ticket'},
{ scene: 'platform', id: 'lamp', x: 34, y: 40, label: '站台灯', act: 'lamp', core: true},
{ scene: 'platform', id: 'tracks', x: 93, y: 62, label: '末班车 · 车灯', act: 'tracks', core: true},
{ scene: 'platform', id: 'toWaiting', x: 8, y: 30, label: '候车室 →', nav: true, act: 'goWaiting'},
{ scene: 'platform', id: 'toTree', x: 47, y: 24, label: '站前樱花树 →', nav: true, act: 'goTree'},
// waiting room
{ scene: 'waiting', id: 'poster', x: 24, y: 30, label: '旧海报', act: 'poster', core: true},
{ scene: 'waiting', id: 'stove', x: 12, y: 58, label: '暖炉', act: 'stove'},
{ scene: 'waiting', id: 'box', x: 48, y: 52, label: '失物招领箱', act: 'box', core: true},
{ scene: 'waiting', id: 'wwindow', x: 80, y: 33, label: '雨窗', act: 'wwindow'},
{ scene: 'waiting', id: 'backP1', x: 88, y: 70, label: '← 回站台', nav: true, act: 'goPlatform'},
// sakura tree
{ scene: 'tree', id: 'mound', x: 50, y: 75, label: '第三块石头', act: 'mound', core: true},
{ scene: 'tree', id: 'lantern', x: 72, y: 62, label: '石灯笼', act: 'lantern', core: true},
{ scene: 'tree', id: 'bigtree', x: 38, y: 30, label: '樱花树', act: 'bigtree'},
{ scene: 'tree', id: 'backP2', x: 86, y: 68, label: '← 回站台', nav: true, act: 'goPlatform'},
];

function renderScene() {
$('scene').innerHTML = SCENE_ART[state.scene]();
const pos = CHAR_POS[state.scene];
for (const [el, p] of [[$('cat'), pos.cat], [$('ghost'), pos.ghost]]) {
Object.assign(el.style, { left: p.left, top: p.top, width: p.width});
}
// at departure the ghost stands at the train door
if (state.flags.trainArrived) Object.assign($('ghost').style, { left: '72%', top: '44%', width: '12%'});
$('phase').textContent = PHASE_LABEL[state.phase];
$('objective').textContent = OBJECTIVE[state.phase];
const hs = $('hotspots'); hs.innerHTML = '';
// In screenshot mode (?shot=…) only the three core hotspots keep a text tag and the
// scene-navigation dots are hidden: the advisors' one consistent complaint was
// eight labelled hotspots shredding the picture. In live play every tag shows.
const shotMode = !!shot;
for (const h of HOTSPOTS.filter((h) => h.scene === state.scene && !(shotMode && h.nav) && !(state.flags.trainArrived && ['vending','ticket','tracks'].includes(h.id)))) {
const b = document.createElement('button');
b.className = 'hotspot' + (h.nav? ' nav': '');
b.style.left = h.x + '%'; b.style.top = h.y + '%';
b.innerHTML = `<span class="dot"></span>` + ((!shotMode || h.core) ? `<span class="tag">${h.label}</span>` : '');
b.setAttribute('aria-label', h.label);
b.onclick = () => ACTIONS[h.act]();
hs.appendChild(b);
}
}
function go(scene) { state.scene = scene; renderScene();}

// ---------- puzzle & story actions ----------
function maybeChoice() {
if (has(state, 'marble') && has(state, 'umbrella') &&!state.flags.choiceAnswer && state.phase === 'INVESTIGATION') askChoice();
}
function maybeGoWaiting() { /* the choice's reply ends by hinting the waiting room; nothing forced */}

const ACTIONS = {
bench() {
if (!has(state, 'marble')) pickup('marble', [
{ who: 'note', text: '长椅下面有什么在闪——是一颗玻璃珠，滚到站长的脚边。'},
{ who: 'ghost', text: '那是我的！我难过的时候，就趴着看它里面的小彩虹。'},
{ who: 'cat', text: '收好。说不定等会儿还能派上大用场。'},
], maybeChoice);
else say([{ who: 'cat', text: '长椅上还留着两个小小的湿脚印——它刚才就坐在这里等。'}]);
},
vending() {
if (!has(state, 'umbrella')) pickup('umbrella', [
{ who: 'note', text: '贩卖机旁边靠着一把小伞，伞尖还挂着水珠。'},
{ who: 'ghost', text: '是我的伞！下雨那天……就是我把信弄丢的那天，我带着它。'},
{ who: 'cat', text: '好，线索多了一条：下雨天、伞、还有那封信。'},
], maybeChoice);
else say([{ who: 'cat', text: '贩卖机嗡嗡响着。等送走这位小客人，我请自己喝一罐热牛奶。'}]);
},
clock() {
say(state.phase === 'DEPARTURE'
? [{ who: 'note', text: '23:59。指针在轻轻发抖，像在憋着一句话。'}]
: [{ who: 'cat', text: '站钟停在 23:59 已经很久了。老站长说，它在等一个人上车。'}, { who: 'ghost', text: '……那个人，是不是我呀？'}]);
},
ticket() {
say(has(state, 'key')
? [{ who: 'cat', text: '售票窗关着，玻璃上贴着条子：「失物请去候车室招领处。」——我们已经去过了。'}]
: [{ who: 'cat', text: '售票窗关着，玻璃上贴着条子：「失物请去候车室招领处。」'}, { who: 'ghost', text: '候车室！我等车的时候，在那儿睡着过……'}]);
},
lamp() {
if (has(state, 'letter')) { revealHiddenLine(); return;}
if (state.selectedItem === 'marble') { say([{ who: 'note', text: '玻璃珠在灯下转出一道小彩虹，落在站台地上。'}, { who: 'ghost', text: '哇……我就是喜欢它这一点。'}]); state.selectedItem = null; renderInventory(); return;}
say([{ who: 'note', text: '整座车站只有这一盏灯还亮着。光底下，什么都看得清清楚楚。'}]);
},
tracks() {
if (state.phase === 'LETTER_RECOVERED' && state.flags.hiddenLineRead) { startDeparture(); return;}
if (state.phase === 'LETTER_RECOVERED') { say([{ who: 'cat', text: '车灯已经能看见了。但在上车之前——信封上那行看不清的字，得先弄明白。用玻璃珠，对着光试试。'}]); return;}
say([{ who: 'note', text: '铁轨尽头有一点点光，很远。是末班车在来的路上。'}, { who: 'ghost', text: '站长，我们得快一点了……'}]);
},
goWaiting() { go('waiting'); say([{ who: 'note', text: '候车室里暖烘烘的，暖炉还温着，像刚有人离开不久。'}]);},
goTree() {
go('tree');
say(state.phase === 'CLUE_FOUND'
? [{ who: 'note', text: '樱花树下，雨小了一点。字条上说：树根边，第三块石头下面。'}]
: [{ who: 'note', text: '站前的大樱花树。这个季节，花开得比雨还密。'}]);
},
goPlatform() { go('platform'); say([{ who: 'note', text: '回到站台。灯还亮着，车灯又近了一点。'}]);},
poster() {
say([
{ who: 'note', text: '旧海报：「樱花开了的时候，把想说的话，亲手交出去。」'},
{ who: 'ghost', text: '我就是看了这张海报，才写的信……写给小满的。'},
]);
},
stove() {
say([{ who: 'ghost', text: '好暖和……幽灵也会冷的吗？'}, { who: 'cat', text: '会想靠近暖和的东西，就是还惦记着这个世界。'}]);
},
box() {
if (state.flags.boxOpened) { say([{ who: 'cat', text: '箱子里只剩些旧车票根了。钥匙和字条，我们都拿好了。'}]); return;}
state.flags.boxOpened = true;
advancePhase(state, 'CLUE_FOUND'); renderScene();
pickup('key', [
{ who: 'note', text: '失物招领箱没锁。最上面放着一把黄铜钥匙，柄上刻着樱花，压着一张字条。'},
{ who: 'cat', text: '字条上写着：「重要的东西，埋在樱花树根边，第三块石头下面。—— 小满」'},
{ who: 'ghost', text: '是小满的字！她帮我埋的……她说，等我想好了，就自己去拿回来。'},
{ who: 'cat', text: '那走吧。樱花树下，第三块石头。'},
]);
},
wwindow() { say([{ who: 'note', text: '窗玻璃上全是水汽。幽灵伸出手指，慢慢画了一朵小樱花。'}]);},
mound() {
if (state.flags.tinOpened) { say([{ who: 'note', text: '土坑里只剩一点新翻的泥土，和几片落下来的樱花瓣。'}]); return;}
if (!has(state, 'umbrella')) { say([{ who: 'ghost', text: '雨好大，土都湿透了……要是有一把伞就好了。'}, { who: 'cat', text: '站台上贩卖机旁边，好像靠着一把小伞。'}]); return;}
if (!state.flags.umbrellaUsed) {
state.flags.umbrellaUsed = true;
say([
{ who: 'note', text: '站长撑开小伞，刚好遮住幽灵和那块石头。雨打在伞面上，噼里啪啦。'},
{ who: 'ghost', text: '嘿嘿，一点都没淋到。站长，挖吧，我准备好了。'},
]);
return;
}
if (!has(state, 'key')) { say([{ who: 'note', text: '石头下面是一个上了锁的铁盒。锁眼，是樱花形状的。'}, { who: 'cat', text: '候车室的失物招领箱里，应该有它的钥匙。'}]); return;}
state.flags.tinOpened = true;
advancePhase(state, 'LETTER_RECOVERED'); renderScene();
give(state, 'letter'); give(state, 'photo'); chime(); renderInventory();
say([
{ who: 'note', text: '黄铜钥匙咔哒一声，铁盒开了。里面是一封信，和一张合影，包得整整齐齐，一点没湿。'},
{ who: 'ghost', text: '找到了……找到了！这就是我的信！'},
{ who: 'cat', text: '等等——信封上收信人那一行，字迹淡得看不清。好像……还藏着一行字。'},
]);
},
lantern() {
if (has(state, 'letter')) { revealHiddenLine(); return;}
say([{ who: 'note', text: '石灯笼是这条路上唯一的光。飞蛾绕着它，一圈，又一圈。'}]);
},
bigtree() {
say(has(state, 'photo')
? [{ who: 'note', text: '合影里，两个小小的身影就站在这个位置。一个是幽灵，另一个，笑得很开心。'}]
: [{ who: 'ghost', text: '我和小满，每年樱花开的时候都在这里拍照。……今年，只有我了。'}]);
},
};

function startDeparture() {
advancePhase(state, 'DEPARTURE');
state.flags.trainArrived = true; bell();
renderScene();
say(ENDING(state.flags.choiceAnswer), () => {
state.flags.ended = true;
let line = state.flags.choiceAnswer === 'afraid'
? '“不知道也没关系，先陪你做完。”——它都记得。'
: '“找回来，它就还在。”——信找回来了，也一定会寄到。';
if (state.flags.photoRead) line += ' 合影背面那行字，他一直记得。';
$('ending-line').textContent = line;
$('ending').style.display = 'grid';
});
}
$('again').onclick = () => location.reload();

// ---------- screenshot staging (?shot=…) and the normal opening ----------
function stageShot(name) {
state.flags.metGhost = true;
if (name === 'main') {
give(state, 'marble'); give(state, 'umbrella');
advancePhase(state, 'INVESTIGATION');
renderScene(); renderInventory(); setLine(COVER_LINE);
} else if (name === 'waiting') {
give(state, 'marble'); give(state, 'umbrella'); give(state, 'key');
state.flags.boxOpened = true; advancePhase(state, 'CLUE_FOUND');
go('waiting'); renderInventory();
setLine({ who: 'cat', text: '钥匙柄上刻着樱花。字条说：樱花树根边，第三块石头下面。'});
} else if (name === 'tree') {
give(state, 'key'); give(state, 'letter'); give(state, 'photo');
state.flags.tinOpened = true; advancePhase(state, 'LETTER_RECOVERED');
go('tree'); renderInventory();
setLine({ who: 'ghost', text: '找到了……这就是我的信。站长你看，信封上有字在发光。'});
} else if (name === 'end') {
give(state, 'letter'); give(state, 'photo');
state.flags.hiddenLineRead = true; state.flags.trainArrived = true;
advancePhase(state, 'DEPARTURE');
renderScene(); renderInventory();
setLine({ who: 'ghost', text: '站长，再见。谢谢你没有说“待着也行”。'});
}
}

$('cat').innerHTML = catSVG();
$('ghost').innerHTML = ghostSVG();
renderScene(); renderInventory();
if (shot) stageShot(shot);
else say(INTRO, () => { state.flags.metGhost = true; advancePhase(state, 'INVESTIGATION'); renderScene();});
