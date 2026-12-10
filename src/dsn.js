// AI disclosure (NASA Space Apps SI rules): written by Team 3M with AI coding assistance from Claude (Anthropic).
// "Who is listening now?": reads NASA's live Deep Space Network feed (the one behind DSN Now) and says,
// right now, which dish on Earth is hearing which spacecraft, how far away it is and how long its signal takes.
// If the feed cannot be reached, it shows the last reading it saw, with its time, and never pretends it is live.
import { T } from './ui.js';
import { SRC, srcButton } from './sources.js';
import { SOURCES } from './content.js';
import { WORLD } from './worldid.js';

Object.assign(SRC, {
  dsnNow: ['NASA — Deep Space Network Now (live feed of every dish and spacecraft)', 'https://eyes.nasa.gov/dsn/dsn.html'],
});
for (const v of Object.values(SRC)) if (!SOURCES.some((x) => x[1] === v[1])) SOURCES.push(v);
const FEED = 'https://eyes.nasa.gov/dsn/data/dsn.xml', CONFIG = 'https://eyes.nasa.gov/dsn/config.xml';
const SITES = { Goldstone: { ar: 'جولدستون، أمريكا', en: 'Goldstone, USA' }, Madrid: { ar: 'مدريد، إسبانيا', en: 'Madrid, Spain' }, Canberra: { ar: 'كانبرا، أستراليا', en: 'Canberra, Australia' } };
// names children will know, in Arabic too; anything else uses NASA's own friendly name
const NAMES = {
  M20: { ar: 'Perseverance', en: 'Perseverance', mars: 1 }, MSL: { ar: 'Curiosity', en: 'Curiosity', mars: 1 }, MRO: { ar: 'MRO اللي بيلف حوالين المريخ', en: 'Mars Reconnaissance Orbiter', mars: 1 },
  MVN: { ar: 'MAVEN اللي بيلف حوالين المريخ', en: 'MAVEN at Mars', mars: 1 }, ODY: { ar: 'Mars Odyssey', en: 'Mars Odyssey', mars: 1 }, TGO: { ar: 'TGO اللي بيلف حوالين المريخ', en: 'ExoMars Trace Gas Orbiter', mars: 1 },
  MEX: { ar: 'Mars Express', en: 'Mars Express', mars: 1 }, EMM: { ar: 'مسبار الأمل الإماراتي عند المريخ', en: 'the UAE Hope probe at Mars', mars: 1 },
  VGR1: { ar: 'Voyager 1، أبعد حاجة عملها الإنسان', en: 'Voyager 1, the farthest thing people ever made', far: 1 }, VGR2: { ar: 'Voyager 2', en: 'Voyager 2', far: 1 },
  NHPC: { ar: 'New Horizons، اللي عدّت Pluto وكمّلت', en: 'New Horizons, which flew past Pluto and kept going', far: 1 },
  JNO: { ar: 'Juno عند المشتري', en: 'Juno at Jupiter', far: 1 }, PSYC: { ar: 'Psyche في الطريق لكويكب معدني', en: 'Psyche, on its way to a metal asteroid', far: 1 },
  LRO: { ar: 'LRO اللي بيلف حوالين القمر', en: 'LRO, orbiting the Moon', moon: 1 }, JWST: { ar: 'تلسكوب جيمس ويب', en: 'the James Webb Space Telescope' },
};
const IGNORE = new Set(['DSN', 'DSS', 'TEST', 'TBD', 'RFC', 'GBRA']);
const C_KMS = 299792.458; // light, km per second: time = distance / c, so both numbers come from one reading
const SILENT = { mars: 'Spirit', moon: 'Surveyor 3', space: 'Pioneer 10' };

const dig = (s, L) => (L === 'ar' ? String(s).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]).replace(/\./g, '٫') : String(s));
function distance(km, L) {
  if (km >= 1e9) return `${dig((km / 1e9).toFixed(1).replace(/\.0$/, ''), L)} ${L === 'ar' ? 'مليار كم' : 'billion km'}`;
  if (km >= 1e6) return `${dig(km < 1e7 ? (km / 1e6).toFixed(1).replace(/\.0$/, '') : Math.round(km / 1e6), L)} ${L === 'ar' ? 'مليون كم' : 'million km'}`;
  return `${dig(Math.round(km / 1000), L)} ${L === 'ar' ? 'ألف كم' : 'thousand km'}`;
}
// Arabic counts: 1 ساعة, 2 ساعتين, 3–10 ساعات, 11+ ساعة
const arCount = (n, one, two, few, many) => (n === 1 ? one : n === 2 ? two : n >= 3 && n <= 10 ? `${dig(n, 'ar')} ${few}` : `${dig(n, 'ar')} ${many}`);
function lightTime(sec, L) {
  if (sec >= 3570) { // round to whole minutes first, so 23 h 59.6 min reads 24 h, never "23 h 60 min"
    const total = Math.round(sec / 60), h = Math.floor(total / 60), m = total % 60;
    if (L !== 'ar') return m ? `${h} h ${m} min` : `${h} h`;
    const hs = arCount(h, 'ساعة', 'ساعتين', 'ساعات', 'ساعة');
    return m ? `${hs} و${arCount(m, 'دقيقة', 'دقيقتين', 'دقايق', 'دقيقة')}` : hs;
  }
  if (sec >= 90) { const m = Math.round(sec / 60); /* under 59.5 min here */ return L === 'ar' ? arCount(m, 'دقيقة', 'دقيقتين', 'دقايق', 'دقيقة') : `${m} min`; }
  return L === 'ar' ? `${dig(sec.toFixed(1), L)} ثانية` : `${sec.toFixed(1)} s`;
}

export function createDSN({ getLang }) {
  const el = document.getElementById('dsn');
  if (!el) return { refresh() {} };
  let links = [], friendly = {}, at = 0, idx = 0, live = false, more = false, rot = null, poll = null;

  function parse(xml) {
    const doc = new DOMParser().parseFromString(xml, 'text/xml');
    let site = '';
    const out = [];
    for (const n of doc.documentElement.children) {
      if (n.tagName === 'station') { site = n.getAttribute('friendlyName'); continue; }
      if (n.tagName !== 'dish') continue;
      const down = [...n.getElementsByTagName('downSignal')].find((d) => d.getAttribute('active') === 'true');
      if (!down) continue;
      const sc = (down.getAttribute('spacecraft') || '').toUpperCase();
      if (!sc || IGNORE.has(sc)) continue;
      const tg = [...n.getElementsByTagName('target')].find((t) => (t.getAttribute('name') || '').toUpperCase() === sc);
      const km = tg ? +tg.getAttribute('downlegRange') : -1, rtlt = tg ? +tg.getAttribute('rtlt') : -1;
      if (!(km > 0 && rtlt > 0)) continue;
      out.push({ dish: n.getAttribute('name').replace('DSS', 'DSS '), site, sc, km, oneWay: km / C_KMS });
    }
    // the most telling first: Mars, then the farthest
    const rank = (l) => (NAMES[l.sc]?.mars ? 3 : NAMES[l.sc]?.far ? 2 : NAMES[l.sc] ? 1 : 0) * 1e12 + l.km;
    return out.sort((a, b) => rank(b) - rank(a)).slice(0, 6);
  }
  const name = (sc, L) => NAMES[sc]?.[L] || friendly[sc.toLowerCase()] || sc;

  function render() {
    const L = getLang();
    if (!links.length) { el.hidden = true; return; }
    el.hidden = false;
    const l = links[idx % links.length];
    const when = live ? `<span class="dsn-live"><i aria-hidden="true"></i>${T('dsnLive', L)}</span>`
      : `<span class="dsn-old">${T('dsnLast', L).replace('{t}', new Date(at).toLocaleTimeString(L === 'ar' ? 'ar-EG' : 'en-GB', { hour: '2-digit', minute: '2-digit' }))}</span>`;
    el.innerHTML = `<div class="dsn-top"><b>${T('dsnTitle', L)}</b>${when}</div>
      <p class="dsn-line" aria-live="off">${T('dsnLine', L).replace('{dish}', `<bdi>${l.dish}</bdi>`).replace('{site}', (SITES[l.site] || { ar: l.site, en: l.site })[L])
        .replace('{sc}', `<b><bdi${L === 'ar' ? ' dir="rtl"' : ''}>${name(l.sc, L)}</bdi></b>`).replace('{km}', distance(l.km, L)).replace('{lt}', lightTime(l.km / C_KMS, L))}</p>
      <details class="dsn-more"${more ? ' open' : ''}><summary><span>${T('dsnShort_' + WORLD, L)}</span> <span class="dsn-more-btn">${T(more ? 'readLess' : 'readMore', L)}</span></summary>
      <p class="dsn-why">${T('dsnWhy_' + WORLD, L)} <span class="src-line">${srcButton(['dsnNow', ...(WORLD === 'mars' ? ['spiritStop'] : [])], L)}</span></p></details>`;
    el.querySelector('details').addEventListener('toggle', (e) => { more = e.target.open; e.target.querySelector('.dsn-more-btn').textContent = T(more ? 'readLess' : 'readMore', L); });
  }
  async function load() {
    try {
      if (!Object.keys(friendly).length) {
        try {
          const c = await fetch(CONFIG, { cache: 'force-cache' }).then((r) => r.text());
          new DOMParser().parseFromString(c, 'text/xml').querySelectorAll('spacecraft').forEach((s) => { friendly[s.getAttribute('name')] = s.getAttribute('friendlyName'); });
        } catch (e) { /* names fall back to NASA's short codes */ }
      }
      const xml = await fetch(FEED + '?r=' + Date.now(), { cache: 'no-store' }).then((r) => { if (!r.ok) throw new Error(r.status); return r.text(); });
      const got = parse(xml);
      if (got.length) {
        links = got; at = Date.now(); live = true;
        try { localStorage.setItem('tlf-dsn', JSON.stringify({ links, at, friendly })); } catch (e) {}
      }
    } catch (e) {
      live = false;
      if (!links.length) { try { const s = JSON.parse(localStorage.getItem('tlf-dsn') || 'null'); if (s) { links = s.links; at = s.at; friendly = s.friendly || {}; } } catch (err) {} }
    }
    render();
  }
  function start() {
    load();
    poll ||= setInterval(() => { if (!document.hidden) load(); }, 60000);
    rot ||= setInterval(() => { if (links.length > 1 && !document.hidden && el.offsetParent) { idx++; render(); } }, 7000);
  }
  return { start, refresh: render };
}
