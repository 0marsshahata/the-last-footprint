// AI disclosure (NASA Space Apps SI rules): written by Team 3M with AI coding assistance from Claude (Anthropic).
// Ghost Hardware Atlas: the first choice after the signal. Mars (the three rovers) opens the full
// experience; the Moon and deeper space are "coming soon" pages that list the real hardware left there,
// each with one checked line and its NSSDCA source.
import { ATLAS, MOON_STORY } from './content.js';
import { WORLD, worldURL } from './worldid.js';
import { T } from './ui.js';
import { srcButton } from './sources.js';
import { ILRS_TOTAL } from './witness.js';
import { SOURCES } from './content.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const digits = (s, L) => (L === 'ar' ? String(s).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]) : String(s));

export function createAtlas({ getLang, onMars, onOpen, onClose, onQuiz, onWitness, onCauses, onSources }) {
  const root = document.getElementById('atlas');
  const dlg = document.getElementById('atlas-dlg');
  const body = dlg.querySelector('.atlas-list');
  let lastFocus = null, world = null;

  function renderCards() {
    const L = getLang();
    root.querySelector('.atlas-cards').innerHTML = ATLAS.worlds.map((w) => {
      const n = (ATLAS[w.id] || []).length;
      const here = w.id === WORLD;
      const meta = T('w_' + w.id + '_meta', L);
      return `<button type="button" class="atlas-card${here ? ' ready' : ' story'}" data-world="${w.id}"${here ? ' aria-current="true"' : ''}>
        <span class="ac-img"><img src="${w.img}" alt="" width="480" height="480" decoding="async"></span>
        <span class="ac-txt"><b>${T('w_' + w.id, L)}</b><small>${meta}</small></span>
        <span class="ac-tag">${T(here ? 'tagStart' : 'tagGo', L)}</span></button>`;
    }).join('');
    root.querySelector('.atlas-extra').innerHTML = `<button type="button" class="wit-card" data-act="witness"><span class="wit-ico" aria-hidden="true"><i></i></span><span><b>${T('witCard', L)}</b><small>${T('witCardSub', L).replace('{n}', digits(ILRS_TOTAL, L))}</small></span></button>
      <button type="button" class="wit-card cz-card" data-act="causes"><span class="cz-ico" aria-hidden="true"><i></i><i></i><i></i></span><span><b>${T('czCard', L)}</b><small>${T('czCardSub', L)}</small></span></button>`;
    root.querySelector('.home-tabs').setAttribute('aria-label', T('tabsLabel', L));
    root.querySelector('#data-all').textContent = T('dataAll', L).replace('{n}', digits(SOURCES.length, L));
    root.querySelector('.atlas-credit').innerHTML = `${T('imgCredit', L)} NASA (Galileo · Viking · Dawn) ${srcButton(ATLAS.worlds.flatMap((w) => w.imgSrc), L)}`;
  }

  // Moon story: SOL intro, a short timeline of checked facts, then a 3-question check.
  // served straight from NASA's own image server (hidden if it can't load)
  const LRO_IMG = 'https://assets.science.nasa.gov/dynamicimage/assets/science/cds/apod/apod/2011/september/apollo17area1_lro.jpg?w=800&h=600&fit=clip';
  let hasLro = null, answers = [];
  const rot = (arr, k) => arr.map((_, i) => arr[(i + k) % arr.length]);
  function storyHTML(L) {
    const S = MOON_STORY;
    const fig = hasLro ? `<figure class="ms-fig"><img src="${LRO_IMG}" referrerpolicy="no-referrer" alt="${esc(T('moonLroAlt', L))}" width="800" height="600" loading="lazy" decoding="async">
      <figcaption>${T('imgCredit', L)} NASA/GSFC/Arizona State Univ./LRO ${srcButton(['lroApod'], L)}</figcaption></figure>` : '';
    const facts = S.facts.map((f) => `<li><span class="ms-date">${esc(f.date[L])}</span><b>${esc(f.h[L])}</b><p>${esc(f.t[L])}</p>
      <p class="src-line"><span class="pill">${T('factLabel', L)}</span> ${srcButton(f.src, L)}</p></li>`).join('');
    const qs = S.quiz.map((q, i) => {
      const opts = rot(q.opts.map((o, j) => [o, j]), (i + 1) % q.opts.length), a = answers[i];
      return `<div class="ms-q" data-q="${i}"><p id="msq-${i}"><span class="ms-qn" translate="no">${digits(i + 1, L)}</span> ${esc(q.q[L])}</p>
        <div class="g-opts" role="group" aria-labelledby="msq-${i}">${opts.map(([o, j]) => {
          const cls = a == null ? '' : o.ok ? ' class="right"' : j === a ? ' class="wrong"' : '';
          return `<button type="button" data-o="${j}"${cls}${a != null ? ' disabled' : ''}>${esc(o.t[L])}</button>`; }).join('')}</div>
        <p class="g-fb" tabindex="-1">${a == null ? '' : `<b>${T(q.opts[a].ok ? 'correct' : 'notQuite', L)}</b> ${esc(q.why[L])}`}</p></div>`;
    }).join('');
    const done = S.quiz.every((_, i) => answers[i] != null);
    const score = S.quiz.filter((q, i) => answers[i] != null && q.opts[answers[i]].ok).length;
    return `<section class="mstory" aria-labelledby="ms-h">
      <span class="eyebrow-sm">${T('moonStoryEye', L)}</span><h3 id="ms-h">${T('moonStoryTitle', L)}</h3>
      <div class="ms-sol"><span class="ms-av" aria-hidden="true" translate="no">SOL</span><p>${esc(S.sol[L])}</p></div>
      ${fig}<ol class="ms-time">${facts}</ol>
      <div class="ms-quiz"><h4>${T('moonQuizTitle', L)}</h4>${qs}
        <p class="ms-score" tabindex="-1">${done ? `${T('moonQuizScore', L).replace('{n}', digits(score, L))} <button type="button" class="ms-again">${T('moonQuizAgain', L)}</button>` : ''}</p></div>
    </section><h3 class="ms-hw">${T('moonHwTitle', L)}</h3>`;
  }

  function renderList(focusId) {
    const L = getLang(), w = ATLAS.worlds.find((x) => x.id === world);
    dlg.querySelector('#atlas-title').textContent = T('w_' + world, L);
    dlg.querySelector('#atlas-eye').textContent = T('atlasEyebrow', L);
    dlg.querySelector('.atlas-hero img').src = w.img;
    dlg.querySelector('.atlas-intro').textContent = T('atlasIntro_' + world, L);
    const story = dlg.querySelector('.atlas-story');
    story.innerHTML = w.story ? storyHTML(L) : '';
    story.hidden = !w.story;
    body.innerHTML = ATLAS[world].map((it) => `<li id="ag-${it.id}" class="${it.id === focusId ? 'hl' : ''}">
        <div class="ag-head"><b translate="no">${esc(it.name)}</b><span class="ag-year">${digits(it.year, L)}</span><span class="soon">${T('tagSoon', L)}</span></div>
        <p>${esc(digits(it[L], L))}</p>
        <p class="src-line"><span class="pill">${T('factLabel', L)}</span> ${srcButton(it.src, L)}</p></li>`).join('');
  }

  function open(id, focusId) {
    world = id; lastFocus = document.activeElement;
    if (hasLro === null && ATLAS.worlds.find((x) => x.id === id)?.story) {
      hasLro = false;
      const im = new Image(); im.referrerPolicy = 'no-referrer'; im.onload = () => { hasLro = true; if (!dlg.hidden && world === id) keepScroll(renderList); }; im.src = LRO_IMG;
    }
    renderList(focusId);
    dlg.hidden = false; void dlg.offsetWidth; dlg.classList.add('open');
    const target = focusId && body.querySelector('#ag-' + focusId);
    if (target) target.scrollIntoView({ block: 'center' });
    dlg.querySelector('.close').focus({ preventScroll: true });
    onOpen?.(id);
  }
  function close() {
    if (dlg.hidden) return;
    dlg.classList.remove('open');
    setTimeout(() => { if (!dlg.classList.contains('open')) dlg.hidden = true; }, 200);
    lastFocus?.focus?.({ preventScroll: true });
    onClose?.();
  }

  root.addEventListener('click', (e) => {
    if (e.target.closest('[data-act=witness]')) { onWitness?.(); return; }
    if (e.target.closest('[data-act=causes]')) { onCauses?.(); return; }
    const b = e.target.closest('.atlas-card'); if (!b) return;
    if (b.dataset.world === WORLD) onMars(); else { b.classList.add('going'); location.href = worldURL(b.dataset.world); }
  });
  const keepScroll = (fn) => { const card = dlg.querySelector('.modal-card'), y = card.scrollTop; fn(); card.scrollTop = y; };
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg || e.target.closest('.close')) { close(); return; }
    const opt = e.target.closest('.ms-q .g-opts button');
    if (opt && !opt.disabled) {
      const i = +opt.closest('.ms-q').dataset.q; answers[i] = +opt.dataset.o;
      keepScroll(renderList);
      const all = MOON_STORY.quiz.every((_, k) => answers[k] != null);
      dlg.querySelector(all ? '.ms-score' : `.ms-q[data-q="${i}"] .g-fb`)?.focus({ preventScroll: true });

      onQuiz?.(i, MOON_STORY.quiz[i].opts[answers[i]].ok);
      return;
    }
    if (e.target.closest('.ms-again')) { answers = []; keepScroll(renderList); dlg.querySelector('.ms-q .g-opts button')?.focus({ preventScroll: true }); }
  });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !dlg.hidden && document.getElementById('srcpop')?.hidden !== false) { e.stopImmediatePropagation(); close(); } }, true);

  renderCards();
  // two doors on the home screen: the journey (children) and the data (the curious)
  const tabs = [...root.querySelectorAll('[role=tab]')];
  function showTab(name, focus) {
    tabs.forEach((t) => {
      const on = t.id === 'ht-' + name;
      t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      if (on && focus) t.focus({ preventScroll: true });
    });
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => showTab(t.id.slice(3)));
    t.addEventListener('keydown', (e) => {
      const k = { ArrowRight: 1, ArrowLeft: -1, Home: -9, End: 9 }[e.key];
      if (k == null) return;
      e.preventDefault();
      const rtl = document.documentElement.dir === 'rtl' && Math.abs(k) === 1 ? -1 : 1;
      const j = Math.max(0, Math.min(tabs.length - 1, Math.abs(k) === 9 ? (k > 0 ? 9 : 0) : i + k * rtl));
      showTab(tabs[j].id.slice(3), true);
    });
  });
  root.querySelector('#data-all').addEventListener('click', () => onSources?.());
  return {
    open, close,
    get isOpen() { return !dlg.hidden; },
    showTab,
    refresh() { renderCards(); if (!dlg.hidden) renderList(); },
  };
}
