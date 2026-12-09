// AI disclosure (NASA Space Apps SI rules): written by Team 3M with AI coding assistance from Claude (Anthropic).
// Loads the Moon or deep-space stories into the same engine that runs Mars.
// Imported first by main.js: it swaps the Mars data (rovers, stories, quiz, wording) for the chosen world
// before anything is built, so every other module keeps working unchanged.
import { WORLD } from './worldid.js';
import { ROVERS } from './data.js';
import { TIMELINES, CARDS, LAST, LEGACY, FINAL_QUIZ, COMPARE, SOURCES } from './content.js';
import { SRC } from './sources.js';
import { SITES, ACTIVE_SITES } from './opening.js';
import { setStrings } from './ui.js';
import { MOON } from './moon.js';
import { SPACE } from './space.js';

export const CFG = WORLD === 'moon' ? MOON : WORLD === 'space' ? SPACE : null;

const swap = (arr, items) => { arr.splice(0, arr.length, ...items); };
if (CFG) {
  Object.assign(SRC, CFG.sources);
  SOURCES.push(...Object.values(CFG.sources));
  swap(ROVERS, CFG.rovers);
  swap(SITES, CFG.sites);
  swap(ACTIVE_SITES, CFG.active);
  Object.assign(TIMELINES, CFG.timelines);
  Object.assign(CARDS, CFG.cards);
  Object.assign(LAST, CFG.last);
  swap(LEGACY, CFG.legacy);
  swap(FINAL_QUIZ, CFG.finalQuiz);
  Object.assign(COMPARE, CFG.compare);
  setStrings(CFG.strings);
}
