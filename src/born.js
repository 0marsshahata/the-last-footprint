// AI disclosure (NASA Space Apps SI rules): written by Team 3M with AI coding assistance from Claude (Anthropic).
// "What year were you born?": a small line under the silence counter. Type a year and it counts how many of
// the nine machines were already silent before you were born, and how many went silent that very year.
// Eagle is never counted as silent: the laser mirror beside it still answers. The year is never saved or sent.
import { T } from './ui.js';
import { MACHINES } from './witness.js';

const dig = (s, L) => (L === 'ar' ? String(s).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]) : String(s));
const toLatin = (s) => String(s).replace(/[٠-٩]/g, (d) => d.charCodeAt(0) - 0x0660).replace(/[۰-۹]/g, (d) => d.charCodeAt(0) - 0x06f0);

// Arabic counts of machines: 0, 1, 2, 3–10
function arMachines(n, verb) {
  if (n === 1) return `جهاز واحد ${verb.one}`;
  if (n === 2) return `جهازين ${verb.many}`;
  return `${dig(n, 'ar')} أجهزة ${verb.many}`;
}

export function countBefore(year) {
  const silent = MACHINES.filter((m) => m.silent);
  const y = (m) => new Date(m.silent).getUTCFullYear();
  return { before: silent.filter((m) => y(m) < year), same: silent.filter((m) => y(m) === year), still: MACHINES.filter((m) => m.still) };
}

export function createBorn({ getLang }) {
  const btn = document.getElementById('born-btn'), form = document.getElementById('born-form');
  const inp = document.getElementById('born-year'), out = document.getElementById('born-out');
  if (!btn) return { render() {} };
  let last = null; // the result on screen, kept only in this variable so it can follow a language change

  function result(year, L) {
    const { before, same, still } = countBefore(year);
    const parts = [];
    if (L === 'ar') {
      parts.push(before.length ? `${arMachines(before.length, { one: 'كان ساكت', many: 'كانوا ساكتين' })} قبل ما تتولد` : 'ولا جهاز كان ساكت قبل ما تتولد');
      if (same.length) parts.push(same.length === 1 ? 'وواحد سكت في سنة ولادتك' : `و${same.length === 2 ? 'اتنين' : dig(same.length, 'ar')} سكتوا في سنة ولادتك`);
      if (still.length) parts.push('وواحد جنبه مراية لسه بترد');
    } else {
      parts.push(before.length ? `${before.length} ${before.length === 1 ? 'was' : 'were'} already silent before you were born` : 'None was silent yet before you were born');
      if (same.length) parts.push(`${same.length} went silent in the year you were born`);
      if (still.length) parts.push('and one has a mirror beside it that still answers');
    }
    const line = L === 'ar' ? parts.join('، ') + '.' : parts.join(', ') + '.';
    const names = before.length ? `<span class="born-names">${T('bornBefore', L)} <bdi translate="no">${before.map((m) => m.name).join(' · ')}</bdi></span>` : '';
    return `<b>${line}</b>${names}`;
  }

  function show() {
    const L = getLang();
    if (!last) { out.innerHTML = ''; return; }
    out.innerHTML = last.err ? `<span class="born-err">${T(last.err, L)}</span>` : result(last.year, L);
  }
  function render() {
    const L = getLang();
    inp.placeholder = dig(2015, L);
    show();
  }

  btn.addEventListener('click', () => {
    const open = form.hidden;
    form.hidden = !open; btn.setAttribute('aria-expanded', open);
    if (open) inp.focus();
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const raw = toLatin(inp.value).trim(), now = new Date().getFullYear(), year = Number(raw);
    if (!/^\d{4}$/.test(raw)) last = { err: 'bornErrNum' };
    else if (year > now) last = { err: 'bornErrFuture' };
    else if (year < 1920) last = { err: 'bornErrOld' };
    else last = { year };
    inp.setAttribute('aria-invalid', last.err ? 'true' : 'false');
    show();
  });
  render();
  return { render };
}
