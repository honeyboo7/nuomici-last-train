// state.js — the game's explicit five-phase state machine.
// Every puzzle step, hotspot visibility rule and ending checks the phase here,
// so the story can never run out of order: each phase has one clear trigger.

export const PHASES = ['INTRO', 'INVESTIGATION', 'CLUE_FOUND', 'LETTER_RECOVERED', 'DEPARTURE'];
export const PHASE_LABEL = {
  INTRO: '23:47 · 小幽灵跑进站台',
  INVESTIGATION: '23:51 · 帮它找回最重要的东西',
  CLUE_FOUND: '23:55 · 樱花树下有线索',
  LETTER_RECOVERED: '23:58 · 信找回来了',
  DEPARTURE: '23:59 · 末班车进站',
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
