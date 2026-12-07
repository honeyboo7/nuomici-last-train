// state.js — the game's explicit five-phase state machine.
// Every puzzle step, hotspot visibility rule and ending checks the phase here,
// so the story can never run out of order: each phase has one clear trigger.

export const PHASES = ['INTRO', 'INVESTIGATION', 'CLUE_FOUND', 'LETTER_RECOVERED', 'DEPARTURE'];
export const OBJECTIVE = {
  INTRO: '目标：听小幽灵说说它丢了什么',
  INVESTIGATION: '目标：找到那封没寄出的信',
  CLUE_FOUND: '目标：照出信封上的隐藏文字',
  LETTER_RECOVERED: '目标：带着信回站台，赶末班车',
  DEPARTURE: '目标：把信交到末班车上',
};
export const PHASE_LABEL = {
  INTRO: '小幽灵跑进站台',
  INVESTIGATION: '末班车 23:59 进站',
  CLUE_FOUND: '樱花树下有线索',
  LETTER_RECOVERED: '信找回来了',
  DEPARTURE: '末班车进站 · 23:59',
};

export function createState() {
  return {
    phase: 'INTRO',            // one of PHASES, only ever moves forward
    scene: 'platform',         // platform | waiting | tree
    inventory: [],             // item ids, in pickup order
    selectedItem: null,        // item clicked in the inventory strip (for use / combine)
    flags: {
      metGhost: false,         // intro dialogue finished
      choiceAnswer: null,      // 'still' | 'afraid' — the remembered dialogue choice
      boxOpened: false,        // lost-and-found box opened in the waiting room
      tinOpened: false,        // tin box dug up under the sakura tree
      hiddenLineRead: false,   // marble + lamplight combination used on the letter
      umbrellaUsed: false,     // umbrella held over the ghost while digging
      trainArrived: false,
      ended: false,
    },
  };
}

// Advance to `next` only if it is strictly later in PHASES; returns true on a real transition.
export function advancePhase(state, next) {
  if (PHASES.indexOf(next) > PHASES.indexOf(state.phase)) {
    state.phase = next;
    return true;
  }
  return false;
}

export function has(state, item) {
  return state.inventory.includes(item);
}

export function give(state, item) {
  if (!state.inventory.includes(item)) state.inventory.push(item);
}
