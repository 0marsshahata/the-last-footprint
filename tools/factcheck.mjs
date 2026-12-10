// Builds FACT-CHECK.md: every Fact the site states, with the source(s) it was checked against.
// Run: node tools/factcheck.mjs > FACT-CHECK.md
import { ROVERS } from '../src/data.js';
import { CARDS, LEGACY, LAST, ATLAS, MOON_STORY } from '../src/content.js';
import { SRC } from '../src/sources.js';
import { MOON } from '../src/moon.js';
import { SPACE } from '../src/space.js';
Object.assign(SRC, MOON.sources, SPACE.sources);
const { ILRS, MACHINES, CAUSES } = await import('../src/witness.js');
const { ASK } = await import('../src/asksol.js');
await import('../src/dsn.js');

const used = new Set();
const link = (keys = []) => keys.map((k) => { if (!SRC[k]) throw new Error('unknown source key ' + k); used.add(k); return `[${SRC[k][0]}](${SRC[k][1]})`; }).join('<br>');
const cell = (t) => String(t).replace(/\|/g, '\\|').replace(/\n/g, ' ');
const out = [];
const p = (s = '') => out.push(s);
let n = 0;

p('# Fact check — The Last Footprint');
p();
p('Every line the site marks **Fact**, every Explore card, the "Last footprint" cards and the mission chain, with the source each one was checked against.');
p('In the site, tap **Source** next to any Fact to open the same links.');
p();
p('Lines marked **Story** are the machines speaking in their own imagined voice. They are not listed here, and the site never presents them as facts.');
p();
p('_This file is generated from the site’s own data (`node tools/factcheck.mjs`), so it always matches what the site says._');
p();

function world(title, rovers, CARDS, LAST, LEGACY) {
  p(`# ${title}`);
  p();
for (const r of rovers) {
  p(`## ${r.name}`);
  p();
  p('### Fact lines (spoken by the machine)');
  p();
  p('| # | What the site says | Checked against |');
  p('|---|---|---|');
  r.lines.forEach((l, i) => { if (l.kind !== 'fact') return; n++; p(`| ${i + 1} | ${cell(l.en)} | ${link(l.src)} |`); });
  p();
  const cards = (CARDS[r.id] || []).filter((c) => c.src);
  if (cards.length) {
    p('### Explore cards');
    p();
    p('| Card | What the site says | Checked against |');
    p('|---|---|---|');
    cards.forEach((c) => { n++; p(`| ${cell(c.title.en)} | ${cell(c.body.en)} | ${link(c.src)} |`); });
    p();
  }
  const last = LAST[r.id];
  if (last) {
    p('### Last footprint');
    p();
    p('| Part | What the site says | Checked against |');
    p('|---|---|---|');
    for (const [k, v] of [['Last place, image and signal', last.last], ['Where it is now', last.now]]) { n++; p(`| ${k}${v.credit ? ` (image: ${v.credit})` : ''} | ${cell(v.en)} | ${link(v.src)} |`); }
    p();
  }
}

p(`## ${title}: from footprint to footprint (mission chain)`);
p();
p('| Mission | What it found | What it passed on | Checked against |');
p('|---|---|---|---|');
LEGACY.forEach((m) => { n++; p(`| ${m.name} (${m.year}) | ${cell(m.found.en)} | ${cell(m.gave.en)} | ${link(m.src)} |`); });
p();

}

world('Mars', ROVERS, CARDS, LAST, LEGACY);
world('The Moon', MOON.rovers, MOON.cards, MOON.last, MOON.legacy);
world('Deep space', SPACE.rovers, SPACE.cards, SPACE.last, SPACE.legacy);

p('## Mars: other machines left behind (grey pins on the Mars globe)');
p();
p('| Machine | What the site says | Checked against |');
p('|---|---|---|');
ATLAS.mars.forEach((m) => { n++; p(`| ${cell(m.name)} (${m.year}) | ${cell(m.en)} | ${link(m.src)} |`); });
p();
const wsrc = ATLAS.worlds.map((w) => `${w.credit}`).join(' · ');
p(`Atlas card images: ${wsrc}.`);
p();

p('# Not forgotten, in numbers');
p();
p('## Some still answer, in another language (laser mirrors on the Moon)');
p();
p(`Counts are the "Passes" cells of Table L1 in the ILRS report card for October 2026 (${ILRS.period.en}), added per reflector. Source: ${link(['ilrsOct26'])}.`);
p();
p('| Mirror | Passes in the past year | Stations |');
p('|---|---|---|');
ILRS.mirrors.forEach((m) => { n++; p(`| ${m.name} | ${Object.values(m.rows).reduce((a, b) => a + b, 0)} | ${Object.keys(m.rows).map((k) => `${ILRS.stations[k].name} (${ILRS.stations[k].en})`).join(' · ')} |`); });
p();
p('## Why they went silent, and what was passed on');
p();
p('| Machine | Silent since | Cause | Why | What came next | Checked against |');
p('|---|---|---|---|---|---|');
MACHINES.forEach((m) => { n++; p(`| ${m.name} | ${m.silent ? new Date(m.silent).toISOString().slice(0, 10) : 'its laser mirror still answers'} | ${CAUSES[m.cause].en} | ${cell(m.why.en)} | ${cell(m.lesson.en.replace('{n}', '(ILRS count)'))} | ${link([...m.whySrc, ...m.lessonSrc])} |`); });
p('');
p('### One line for children, per machine');
p('');
p('| Machine | Line (English; the Arabic says the same) | Source |');
p('|---|---|---|');
MACHINES.forEach((m) => { n++; p(`| ${m.name} | ${cell(m.verdict.en)} | ${link(m[m.verdictSrc])} |`); });
p('');
p('### Play: why did they go silent? (the situation and the right answer)');
p('');
p('| Machine | Situation | Right answer | Sources |');
p('|---|---|---|---|');
const { GAME } = await import('../src/game.js');
GAME.forEach((g) => { const m = MACHINES.find((x) => x.id === g.id); n++; p(`| ${m.name} | ${cell(g.sit.en)} | ${cell(g.right.en)} | ${link([...m.whySrc, ...m.lessonSrc])} |`); });
p();
p('## Tries to wake them');
p();
p('| Machine | When | What happened | Checked against |');
p('|---|---|---|---|');
MACHINES.forEach((m) => m.revive.forEach((r) => { n++; p(`| ${m.name} | ${r.date.en} | ${cell(r.t.en.replace('{n}', ''))} | ${link(r.src)} |`); }));
p();
p('## Ask SOL (20 questions)');
p();
p('| Question | Answer | Checked against |');
p('|---|---|---|');
ASK.forEach((q) => { if (q.story) { p(`| ${cell(q.q.en)} | ${cell(q.a.en)} | Story (about the site itself) |`); return; } n++; p(`| ${cell(q.q.en)} | ${cell(q.a.en)} | ${link(q.src)} |`); });
p();
p('## All sources');
p();
Object.entries(SRC).forEach(([k, [t, u]]) => p(`- [${t}](${u})${used.has(k) ? '' : ' — used for the journey and landing scenes, 3D models, textures or background'}`));
p();
p(`_${n} checked items, ${Object.keys(SRC).length} sources._`);
console.log(out.join('\n'));
