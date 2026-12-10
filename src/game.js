// AI disclosure (NASA Space Apps SI rules): written by Team 3M with AI coding assistance from Claude (Anthropic).
// "Play: why did they go silent?": one machine at a time, a short situation, one question, three big
// choices. The right answer is the machine's checked cause (MACHINES in witness.js); the two wrong ones are
// causes that clearly did not happen to it. A wrong pick is shown gently: the right one lights up and the
// text starts "No, it was…". No timer, no link away, and the score is never stored.
import { T } from './ui.js';
import { MACHINES, CAUSES, counterHTML, startTicks, verdictSrc } from './witness.js';
import { srcButton } from './sources.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const dig = (s, L) => (L === 'ar' ? String(s).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]) : String(s));
const WORLD = { mars: { ar: 'المريخ', en: 'Mars' }, moon: { ar: 'القمر', en: 'The Moon' }, space: { ar: 'الفضاء البعيد', en: 'Deep space' } };

// wrong answers, reused: each one is plainly false for the machines it is offered for
const X = {
  fuel: { ar: 'خلص منها الوقود', en: 'It ran out of fuel' },
  storm: { ar: 'عاصفة تراب غطّتها', en: 'A dust storm buried it' },
  sand: { ar: 'غرزت في رملة', en: 'It got stuck in sand' },
  off: { ar: 'حد قفلها بالقصد', en: 'Someone switched it off on purpose' },
  cold: { ar: 'البرد وقّفها', en: 'The cold stopped it' },
  rock: { ar: 'خبطت في كويكب', en: 'It crashed into an asteroid' },
  broke: { ar: 'عطلت ومحدش عرف يصلّحها', en: 'It broke and nobody could fix it' },
};
const Q = { ar: 'ليه سكتت؟', en: 'Why did it go silent?' };

export const GAME = [
  { id: 'opportunity', sit: { ar: 'مهمة Opportunity على المريخ كمّلت حوالي ١٥ سنة، من ٢٠٠٤ لـ ٢٠١٩. آخر رسالة منها وصلت سنة ٢٠١٨.', en: 'Opportunity\'s mission on Mars lasted about 15 years, from 2004 to 2019. Its last message arrived in 2018.' },
    right: { ar: 'عاصفة تراب حجبت الشمس عن ألواحها', en: 'A dust storm blocked the Sun from its panels' }, wrong: [X.fuel, X.off] },
  { id: 'spirit', sit: { ar: 'Spirit لفّت المريخ ٦ سنين. سنة ٢٠٠٩ عجلها غرز في رملة ناعمة، والشتا كان جاي.', en: 'Spirit roamed Mars for 6 years. In 2009 its wheels sank into soft sand, and winter was coming.' },
    right: { ar: 'مقدرتش تدفّي نفسها في البرد', en: 'It could not keep itself warm in the cold' }, wrong: [X.fuel, X.off] },
  { id: 'sojourner', sit: { ar: 'Sojourner أول روفر على المريخ، سنة ١٩٩٧. كانت بتبعت للأرض عن طريق المركبة اللي نزّلتها.', en: 'Sojourner was the first rover on Mars, in 1997. It talked to Earth through the lander that brought it.' },
    right: { ar: 'المركبة اللي كانت بتوصّلها بالأرض سكتت', en: 'The lander that linked it to Earth went silent' }, wrong: [X.fuel, X.storm] },
  { id: 'surveyor3', sit: { ar: 'Surveyor 3 نزلت على القمر سنة ١٩٦٧، وحفرت في تربته قبل ما أي إنسان يوصل.', en: 'Surveyor 3 landed on the Moon in 1967 and dug into its soil before any person got there.' },
    right: { ar: 'ليل القمر جه، ومالقتش شمس تشغّلها', en: 'Night came on the Moon, and it had no sunlight to run on' }, wrong: [X.storm, X.sand] },
  { id: 'eagle', sit: { ar: 'Eagle نزّلت أول بشر على القمر سنة ١٩٦٩. نصها التحتاني لسه هناك.', en: 'Eagle landed the first people on the Moon in 1969. Its bottom half is still there.' },
    q: { ar: 'إيه اللي لسه شغال جنبها؟', en: 'What still works beside it?' },
    right: { ar: 'مراية بترجّع الليزر للأرض', en: 'A mirror that sends a laser back to Earth' }, wrong: [{ ar: 'روفر لسه بيمشي', en: 'A rover that still drives' }, { ar: 'راديو لسه بيبعت رسايل', en: 'A radio that still sends messages' }] },
  { id: 'lrv', sit: { ar: 'عربية الرواد في Apollo 17، سنة ١٩٧٢، آخر رحلة للبشر على القمر. رجعوا الأرض من غيرها.', en: 'The Apollo 17 crew\'s car, in 1972, the last human trip to the Moon. They flew home without it.' },
    q: { ar: 'ليه فضلت هناك؟', en: 'Why did it stay there?' },
    right: { ar: 'اتركنت بالقصد عشان تصوّر الإقلاع', en: 'It was parked on purpose to film the liftoff' }, wrong: [X.broke, X.sand] },
  { id: 'pioneer10', sit: { ar: 'Pioneer 10 أول مركبة تعدّي حزام الكويكبات وتوصل للمشتري، ولسه طايرة لبرّه.', en: 'Pioneer 10 was the first spacecraft to cross the asteroid belt and reach Jupiter, and it is still flying outward.' },
    q: { ar: 'ليه بطّلنا نسمعها سنة ٢٠٠٣؟', en: 'Why did we stop hearing it in 2003?' },
    right: { ar: 'طاقتها النووية ضعفت وصوتها بقى واطي', en: 'Its nuclear power faded and its voice got too faint' }, wrong: [X.storm, X.rock] },
  { id: 'near', sit: { ar: 'NEAR Shoemaker أول مركبة تنزل على كويكب، اسمه Eros، سنة ٢٠٠١.', en: 'NEAR Shoemaker was the first spacecraft to land on an asteroid, Eros, in 2001.' },
    right: { ar: 'البرد هناك ١٧٣ درجة تحت الصفر', en: 'The cold there: 173 degrees below zero' }, wrong: [X.storm, X.fuel] },
  { id: 'dawn', sit: { ar: 'Dawn لفّت حوالين Vesta والكوكب القزم Ceres بموتور أيوني، وسكتت سنة ٢٠١٨.', en: 'Dawn orbited Vesta and the dwarf planet Ceres on an ion engine, and went silent in 2018.' },
    right: { ar: 'خلص الوقود اللي كانت بتتلفّت بيه', en: 'It ran out of the fuel it used to turn' }, wrong: [X.storm, X.cold] },
];

export function createGame({ getLang, onCert, sound }) {
  const root = document.getElementById('wg');
  if (!root) return { render() {} };
  let i = 0, picked = null, score = 0, done = false;
  const order = (k) => [[0, 1, 2], [1, 0, 2], [2, 1, 0]][k % 3]; // where the right answer sits, varied

  function render(focusSel) {
    const L = getLang();
    if (done) {
      root.innerHTML = `<div class="wg-top"><h3 id="wg-h">${T('wgTitle', L)}</h3></div>
        <p class="wg-score" tabindex="-1"><b>${T('wgScore', L).replace('{n}', dig(score, L)).replace('{t}', dig(GAME.length, L))}</b></p>
        <p class="wg-sit">${T(score === GAME.length ? 'wgAll' : 'wgEnd', L)}</p>
        <form class="wg-cert" novalidate><label for="wg-name">${T('wgNameLabel', L)}</label>
          <div class="wg-cert-row"><input id="wg-name" type="text" maxlength="28" autocomplete="off" spellcheck="false" aria-describedby="wg-name-err">
          <button type="submit" class="primary">${T('wgCertBtn', L)}</button></div>
          <p id="wg-name-err" class="wg-err" aria-live="polite"></p></form>
        <button type="button" class="link-btn wg-again">${T('wgAgain', L)}</button>`;
      if (focusSel) root.querySelector(focusSel)?.focus({ preventScroll: true });
      return;
    }
    const g = GAME[i], m = MACHINES.find((x) => x.id === g.id), q = g.q || Q;
    const opts = [g.right, ...g.wrong].map((o, j) => ({ o, ok: j === 0 }));
    const shown = order(i).map((k) => opts[k]);
    const fb = picked == null ? '' : `<p class="wg-say"><b>${picked.ok ? T('correct', L) : T('wgNo', L).replace('{a}', esc(g.right[L]))}</b></p>
        <p class="verdict">${esc(m.verdict[L])}</p>${counterHTML(m, L)}
        <p class="src-line"><span class="pill">${T('factLabel', L)}</span> ${srcButton(verdictSrc(m), L)}</p>`;
    root.innerHTML = `<div class="wg-top"><h3 id="wg-h">${T('wgTitle', L)}</h3><span class="wg-n">${T('wgOf', L).replace('{n}', dig(i + 1, L)).replace('{t}', dig(GAME.length, L))}</span></div>
      <p class="wg-m"><b translate="no">${m.name}</b> <span>${WORLD[m.world][L]}</span>${m.cause && picked ? ` <span class="cause" style="--cc:${CAUSES[m.cause].c}">${CAUSES[m.cause][L]}</span>` : ''}</p>
      <p class="wg-sit" tabindex="-1">${esc(g.sit[L])}</p>
      <p class="wg-q" id="wg-q">${esc(q[L])}</p>
      <div class="wg-opts" role="group" aria-labelledby="wg-q">${shown.map(({ o, ok }, k) => {
        const cls = picked == null ? '' : ok ? ' right' : picked.k === k ? ' picked' : '';
        return `<button type="button" class="wg-opt${cls}" data-k="${k}"${picked != null ? ' aria-disabled="true"' : ''}>${ok && picked != null ? '<span aria-hidden="true">✓ </span>' : ''}${esc(o[L])}</button>`; }).join('')}</div>
      <div class="wg-fb" tabindex="-1" aria-live="polite">${fb}</div>
      ${picked != null ? `<button type="button" class="primary wg-next">${T(i === GAME.length - 1 ? 'wgFinish' : 'wgNext', L)}</button>` : ''}`;
    if (picked != null) startTicks(getLang);
    if (focusSel) root.querySelector(focusSel)?.focus({ preventScroll: true });
  }

  root.addEventListener('click', (e) => {
    const b = e.target.closest('.wg-opt');
    if (b && picked == null) {
      const k = +b.dataset.k, ok = order(i)[k] === 0;
      picked = { k, ok }; if (ok) score++;
      sound?.(ok);
      render('.wg-fb');
      return;
    }
    if (e.target.closest('.wg-next')) {
      picked = null;
      if (i < GAME.length - 1) { i++; render('.wg-sit'); } else { done = true; render('.wg-score'); }
      root.scrollIntoView({ block: 'nearest' });
      return;
    }
    if (e.target.closest('.wg-again')) { i = 0; score = 0; done = false; picked = null; render(); root.querySelector('.wg-opt')?.focus({ preventScroll: true }); }
  });
  root.addEventListener('submit', (e) => {
    e.preventDefault();
    const L = getLang(), inp = root.querySelector('#wg-name'), err = root.querySelector('#wg-name-err');
    const name = inp.value.replace(/\s+/g, ' ').trim().slice(0, 28);
    if (!name) { err.textContent = T('nameNeeded', L); inp.setAttribute('aria-invalid', 'true'); inp.focus(); return; }
    err.textContent = ''; inp.removeAttribute('aria-invalid');
    onCert?.(name, { score, total: GAME.length });
  });
  render();
  return { render: () => render() };
}
