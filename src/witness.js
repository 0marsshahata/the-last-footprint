// AI disclosure (NASA Space Apps SI rules): written by Team 3M with AI coding assistance from Claude (Anthropic).
// "Not forgotten" as numbers: the machines that still answer (laser mirrors on the Moon),
// with counts from the ILRS monthly report card, and the story of Lunokhod 1, lost for 39 years.
import { T } from './ui.js';
import { SRC, srcButton } from './sources.js';
import { SOURCES } from './content.js';
import { MOON } from './moon.js';
import { SPACE } from './space.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const dig = (s, L) => (L === 'ar' ? String(s).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]).replace(/\./g, '٫') : String(s));

Object.assign(SRC, {
  ilrsOct26: ['ILRS (NASA CDDIS) — Global report card, October 2026, Table L1: lunar laser ranging in the past year (1 Nov 2025 – 31 Oct 2026)', 'https://ilrs.cddis.eosdis.nasa.gov/network/system_performance/global_report_cards/monthly/2026/10/2026_10_Monthly_report_card.html'],
  a11Laser: ['NASA JPL — The Apollo experiment that keeps on giving (laser reflectors)', 'https://www.jpl.nasa.gov/news/the-apollo-experiment-that-keeps-on-giving/'],
  lunokhodArxiv: ['Murphy et al. — Laser ranging to the lost Lunokhod 1 reflector (lost until LRO images in March 2010; first returns 22 April 2010)', 'https://arxiv.org/pdf/1009.5720'],
  lunokhodApod: ['NASA APOD — Lunokhod 1 (landed 17 November 1970; operations ceased 4 October 1971)', 'https://science.nasa.gov/apod/?date=060114'],
  lunokhodNasa: ['NASA blog — Lunokhod once was lost but now it\'s found, after 40 years', 'https://blogs.nasa.gov/NES_Teachers_Corner/?p=246'],
});

// Table L1 of the ILRS report card for October 2026: "Passes" per reflector, per station row.
// (Grasse reports each laser colour on its own row, so its rows are listed as the report gives them.)
export const ILRS = {
  period: { ar: 'من ١ نوفمبر ٢٠٢٥ لحد ٣١ أكتوبر ٢٠٢٦', en: '1 November 2025 to 31 October 2026' },
  stations: { apache: { name: 'Apache Point', ar: 'أمريكا', en: 'USA' }, grasse: { name: 'Grasse', ar: 'فرنسا', en: 'France' }, matera: { name: 'Matera', ar: 'إيطاليا', en: 'Italy' }, wettzell: { name: 'Wettzell', ar: 'ألمانيا', en: 'Germany' } },
  mirrors: [
    { id: 'a11', name: 'Apollo 11', by: { ar: 'سابها رواد Apollo 11 جنب Eagle، سنة ١٩٦٩', en: 'Left by the Apollo 11 crew next to Eagle, 1969' }, rows: { apache: 15, grasse: 14 + 3 } },
    { id: 'a14', name: 'Apollo 14', by: { ar: 'سابها رواد Apollo 14', en: 'Left by the Apollo 14 crew' }, rows: { apache: 11, grasse: 14 + 3 } },
    { id: 'a15', name: 'Apollo 15', by: { ar: 'سابها رواد Apollo 15، وهي الأكبر: ٣٠٠ منشور عاكس', en: 'Left by the Apollo 15 crew; the largest, with 300 reflecting prisms' }, rows: { apache: 19, grasse: 21 + 9, matera: 4, wettzell: 6 } },
    { id: 'l1', name: 'Lunokhod 1', star: true, by: { ar: 'على ضهر عربية سوفيتية، ضاعت ٣٩ سنة', en: 'On a Soviet rover that was lost for 39 years' }, rows: { apache: 9, grasse: 11 + 2 } },
    { id: 'l2', name: 'Lunokhod 2', by: { ar: 'على ضهر العربية السوفيتية التانية', en: 'On the second Soviet rover' }, rows: { apache: 7, grasse: 12 + 2, wettzell: 1 } },
  ],
};
const total = (m) => Object.values(m.rows).reduce((a, b) => a + b, 0);
export const ILRS_TOTAL = ILRS.mirrors.reduce((a, m) => a + total(m), 0);

const LUNOKHOD = [
  { date: { ar: '١٧ نوفمبر ١٩٧٠', en: '17 November 1970' }, t: { ar: 'Luna 17 نزلت في بحر الأمطار، وLunokhod 1 نزلت من على المنحدر. أول عربية بريموت كنترول على القمر، وعلى ضهرها مراية ليزر معمولة في فرنسا.', en: 'Luna 17 lands in the Sea of Rains and Lunokhod 1 rolls down its ramp: the first remote-controlled rover on the Moon, carrying a French-built laser mirror.' }, src: ['lunokhodApod', 'lunokhodArxiv'] },
  { date: { ar: '٤ أكتوبر ١٩٧١', en: '4 October 1971' }, t: { ar: 'المهمة انتهت رسميًا. العربية سكتت ومكانها بالظبط ماكانش معروف.', en: 'The mission officially ends. The rover goes silent, and nobody knows exactly where it stopped.' }, src: ['lunokhodApod'] },
  { date: { ar: '١٩٧١ لحد ٢٠١٠', en: '1971 to 2010' }, t: { ar: 'الليزر اللي بيتبعت ناحية مكانها المتوقع مابيرجعش. وبعدين اتضح إن أحسن تخمين لمكانها كان بعيد حوالي ٥ كيلو.', en: 'Lasers aimed at where it should be come back with nothing. The best guess later turns out to be almost 5 km off.' }, src: ['lunokhodArxiv'] },
  { date: { ar: 'مارس ٢٠١٠', en: 'March 2010' }, t: { ar: 'كاميرا LRO التابعة لناسا صوّرت العربية والمركبة اللي نزّلتها، وحددت مكانها بدقة حوالي ١٠٠ متر.', en: 'NASA\'s LRO camera photographs the rover and its lander and pins the spot down to about 100 metres.' }, src: ['lunokhodArxiv', 'lunokhodNasa'] },
  { date: { ar: '٢٢ أبريل ٢٠١٠', en: '22 April 2010' }, t: { ar: 'تلسكوب Apache Point بعت ليزر على المكان الجديد… والمراية ردّت من أول ليلة رصد مناسبة، بعد ٣٩ سنة صمت.', en: 'The Apache Point telescope fires at the new spot… and the mirror answers on the first good night, after 39 years of silence.' }, src: ['lunokhodArxiv'] },
  { date: { ar: 'آخر ١٢ شهر', en: 'The last 12 months' }, t: { ar: 'لسه بترد: محطات في أمريكا وفرنسا رصدتها {n} مرة.', en: 'Still answering: stations in the USA and France ranged it {n} times.' }, src: ['ilrsOct26'], n: () => total(ILRS.mirrors[3]) },
];

export function createWitness({ getLang, audio }) {
  const dlg = document.createElement('div');
  dlg.id = 'witness'; dlg.className = 'modal'; dlg.hidden = true;
  dlg.innerHTML = `<div class="modal-card glass wide" role="dialog" aria-modal="true" aria-labelledby="wit-title">
    <header class="sheet-head"><div><span class="eyebrow-sm" id="wit-eye"></span><h2 id="wit-title"></h2></div><button class="close icon-btn" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header>
    <div id="wit-body"></div></div>`;
  document.body.appendChild(dlg);
  const body = dlg.querySelector('#wit-body');
  let lastFocus = null;

  function render() {
    const L = getLang();
    dlg.querySelector('#wit-eye').textContent = T('witEye', L);
    dlg.querySelector('#wit-title').textContent = T('witTitle', L);
    dlg.querySelector('.close').setAttribute('aria-label', T('close', L));
    const max = Math.max(...ILRS.mirrors.map(total));
    const rows = ILRS.mirrors.map((m) => {
      const n = total(m), st = Object.keys(m.rows).map((k) => `<span class="st"><bdi translate="no">${ILRS.stations[k].name}</bdi> (${ILRS.stations[k][L]})</span>`).join(' · ');
      return `<li class="wm${m.star ? ' star' : ''}"><div class="wm-head"><b translate="no">${m.name}</b><span class="wm-n">${dig(n, L)} <small>${T('witTimes', L)}</small></span></div>
        <span class="wm-bar" aria-hidden="true"><i style="width:${Math.round((n / max) * 100)}%"></i></span>
        <p>${esc(m.by[L])}</p><p class="wm-st">${st}</p></li>`;
    }).join('');
    const story = LUNOKHOD.map((s) => `<li><span class="ms-date">${esc(s.date[L])}</span><p>${esc(s.t[L].replace('{n}', dig(s.n ? s.n() : '', L)))}</p>
      <p class="src-line"><span class="pill">${T('factLabel', L)}</span> ${srcButton(s.src, L)}</p></li>`).join('');
    body.innerHTML = `
      <p class="wit-lead">${T('witLead', L)}</p>
      <figure class="wit-beam" aria-hidden="true"><svg viewBox="0 0 320 70"><circle cx="26" cy="35" r="18" fill="#3a78c9"/><path d="M14 30c6-6 14-8 22-4M12 40c8 4 16 4 24-2" stroke="#7fd28a" stroke-width="3" fill="none"/><circle cx="296" cy="35" r="12" fill="#cfcac2"/><line x1="46" y1="35" x2="282" y2="35" stroke="rgba(255,255,255,.12)" stroke-width="2" stroke-dasharray="3 5"/><circle class="photon" cx="46" cy="35" r="4" fill="#7ff0ff"/></svg>
        <figcaption>${T('witBeam', L)} <span class="src-line">${srcButton(['a11Laser'], L)}</span></figcaption></figure>
      <h3 class="wit-h"><span>${T('witMirrors', L)}</span><span class="src-line">${srcButton(['ilrsOct26'], L)}</span></h3>
      <p class="wit-sub">${T('witMirrorsSub', L).replace('{p}', esc(ILRS.period[L])).replace('{n}', dig(ILRS_TOTAL, L))}</p>
      <ul class="wit-list">${rows}</ul>
      <p class="wit-note">${T('witNote', L)}</p>
      <h3 class="wit-h">${T('witL1Title', L)}</h3>
      <ol class="ms-time wit-time">${story}</ol>
      <h3 class="wit-h"><span>${T('witLearn', L)}</span><span class="src-line">${srcButton(['a11Laser'], L)}</span></h3>
      <ul class="wit-learn"><li>${T('witLearn1', L)}</li><li>${T('witLearn2', L)}</li><li>${T('witLearn3', L)}</li></ul>`;
  }
  function open() {
    lastFocus = document.activeElement; render();
    dlg.hidden = false; void dlg.offsetWidth; dlg.classList.add('open');
    dlg.querySelector('.modal-card').scrollTop = 0;
    dlg.querySelector('.close').focus({ preventScroll: true });
    audio?.beep?.(3);
  }
  function close() {
    if (dlg.hidden) return;
    dlg.classList.remove('open');
    setTimeout(() => { if (!dlg.classList.contains('open')) dlg.hidden = true; }, 200);
    lastFocus?.focus?.({ preventScroll: true });
  }
  dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('.close')) close(); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !dlg.hidden && document.getElementById('srcpop')?.hidden !== false) { e.stopImmediatePropagation(); close(); } }, true);
  return { open, close, render: () => { if (!dlg.hidden) render(); }, get isOpen() { return !dlg.hidden; } };
}

// ---------- Why they went silent, and what came next: one row of data per machine (all nine, all three worlds) ----------
Object.assign(SRC, MOON.sources, SPACE.sources, {
  oppEndNasa: ['NASA — Record-setting Opportunity rover mission on Mars comes to end (more than a thousand commands to restore contact)', 'https://www.nasa.gov/press-release/nasas-record-setting-opportunity-rover-mission-on-mars-comes-to-end'],
  oppLastCmd: ['NASA Science — Last commands to Opportunity (late on 12 Feb 2019; silent since 10 June 2018)', 'https://science.nasa.gov/?p=358440'],
  spiritStop: ['JPL — NASA concludes attempts to contact Mars rover Spirit (last transmission 25 May 2011; too cold without heaters)', 'https://www.jpl.nasa.gov/news/nasa-concludes-attempts-to-contact-mars-rover-spirit/'],
  jplStorm: ['JPL — NASA encounters the perfect storm for science (Curiosity has a nuclear-powered battery)', 'https://www.jpl.nasa.gov/news/nasa-encounters-the-perfect-storm-for-science'],
});
// the About › Sources list and FACT-CHECK.md include everything above
for (const v of Object.values(SRC)) if (!SOURCES.some((x) => x[1] === v[1])) SOURCES.push(v);

export const CAUSES = {
  dust: { ar: 'غبار', en: 'Dust', c: '#d9a066' },
  cold: { ar: 'برد', en: 'Cold', c: '#7fc8ff' },
  power: { ar: 'طاقة', en: 'Power', c: '#ffd166' },
  comms: { ar: 'انقطاع الاتصال', en: 'Lost link', c: '#c39bff' },
  fuel: { ar: 'وقود', en: 'Fuel', c: '#ff8a6a' },
  design: { ar: 'اتساب بقصد', en: 'Left on purpose', c: '#8be3a1' },
};
const W = { mars: { ar: 'المريخ', en: 'Mars' }, moon: { ar: 'القمر', en: 'The Moon' }, space: { ar: 'الفضاء البعيد', en: 'Deep space' } };

export const MACHINES = [
  { id: 'sojourner', name: 'Sojourner', world: 'mars', silent: Date.UTC(1997, 8, 27), cause: 'comms',
    verdict: { ar: 'كانت بتكلّم الأرض عن طريق المركبة اللي نزّلتها، ولما المركبة سكتت، سكتت معاها.', en: 'It talked to Earth through the lander that brought it. When the lander went quiet, so did it.' }, verdictSrc: 'whySrc',
    why: { ar: 'ماكانش ليها طريق للأرض غير المركبة اللي نزّلتها. بطارية المركبة خلصت ودرجة حرارتها وقعت، فالاتنين سكتوا مع بعض.', en: 'Its only way to Earth was the lander that brought it. The lander\'s battery ran down and it got too cold, so both fell silent together.' }, whySrc: ['mpfFact', 'mpfEnd'],
    lesson: { ar: 'الهبوط بأكياس الهوا رجع تاني مع Spirit وOpportunity، وتصميم العجل الست بقى أساس كل روفر بعدها.', en: 'Airbag landings came back for Spirit and Opportunity, and the six-wheel design became the basis of every rover since.' }, lessonSrc: ['mpfJpl', 'mpf25'],
    revive: [
      { date: { ar: '٢٧ سبتمبر ١٩٩٧', en: '27 September 1997' }, t: { ar: 'آخر بيانات وصلت من المركبة، في اليوم ٨٣.', en: 'The last data arrive from the lander, on sol 83.' }, src: ['mpfEnd'] },
      { date: { ar: '٤ نوفمبر ١٩٩٧', en: '4 November 1997' }, t: { ar: 'بعد شهر محاولات، ناسا أعلنت إن البطارية خلصت وإنها هتقلل المحاولات، بس مش هتبطلها.', en: 'After a month of tries, NASA says the battery is gone and it will scale back its attempts, but not stop.' }, src: ['mpfEnd'] },
      { date: { ar: 'مارس ١٩٩٨', en: 'March 1998' }, t: { ar: 'آخر محاولة. مفيش رد.', en: 'The last attempt. No answer.' }, src: ['mpfFact'] },
    ] },
  { id: 'spirit', name: 'Spirit', world: 'mars', silent: Date.UTC(2010, 2, 22), cause: 'cold',
    verdict: { ar: 'علقت في رملة، ومقدرتش تدفّي نفسها في الشتا.', en: 'It got stuck in sand and could not keep itself warm through the winter.' }, verdictSrc: 'whySrc',
    why: { ar: 'عجلها غرز في رمل ناعم، فماقدرتش تميّل ألواحها للشمس في الشتا. الطاقة ماكفتش تشغّل الدفايات، والبرد غالبًا بوّظ أجزاء جواها.', en: 'Stuck in soft sand, it could not tilt its panels to the winter Sun. There was not enough power to run its heaters, and the cold probably damaged parts inside.' }, whySrc: ['spiritEnd', 'spiritStop'],
    lesson: { ar: 'السؤال كبر: مش بس «كان فيه مية؟» لكن «هل المريخ كان ممكن يعيش فيه كائنات؟».', en: 'The question grew: not just "was there water?" but "could Mars have supported life?"' }, lessonSrc: ['silica', 'twins20jpl'],
    revive: [
      { date: { ar: '٢٢ مارس ٢٠١٠', en: '22 March 2010' }, t: { ar: 'آخر إشارة، والشتا داخل.', en: 'Last signal, as winter sets in.' }, src: ['spiritEnd'] },
      { date: { ar: 'حوالي ١٠ شهور', en: 'About 10 months' }, t: { ar: 'ناسا فضلت تبعت وتسمع، وعلى أمل إنها تصحى لما نور الشمس يزيد في الربيع.', en: 'NASA keeps calling and listening, hoping it wakes as sunlight returns in spring.' }, src: ['spiritStop'] },
      { date: { ar: '٢٥ مايو ٢٠١١', en: '25 May 2011' }, t: { ar: 'آخر رسالة اتبعتت. مفيش رد.', en: 'The last message is sent. No answer.' }, src: ['spiritStop'] },
    ] },
  { id: 'opportunity', name: 'Opportunity', world: 'mars', silent: Date.UTC(2018, 5, 10), cause: 'dust',
    verdict: { ar: 'عاصفة تراب غطّت السما، والشمس ماوصلتش لألواحها.', en: 'A dust storm filled the sky, and sunlight could not reach its panels.' }, verdictSrc: 'whySrc',
    why: { ar: 'عاصفة غبار غطّت المريخ كله وحجبت الشمس عن ألواحها، فالبطارية ماعرفتش تتشحن.', en: 'A dust storm that covered all of Mars blocked the Sun from its panels, so its battery could not recharge.' }, whySrc: ['oppEndNasa', 'twins'],
    lesson: { ar: 'Curiosity اللي جت بعدها شغالة ببطارية نووية، فنفس العاصفة دي ماكانتش خطر عليها.', en: 'Curiosity, which came next, runs on a nuclear-powered battery, so the same storm was no danger to it.' }, lessonSrc: ['jplStorm'],
    revive: [
      { date: { ar: '١٠ يونيو ٢٠١٨', en: '10 June 2018' }, t: { ar: 'آخر إشارة، والعاصفة بتكبر.', en: 'Last signal, as the storm grows.' }, src: ['twins', 'oppLastCmd'] },
      { date: { ar: 'حوالي ٨ شهور', en: 'About 8 months' }, t: { ar: 'ناسا بعتتلها أكتر من ١٠٠٠ أمر عشان ترجّع الاتصال.', en: 'NASA sends more than 1,000 commands to bring it back.' }, src: ['oppEndNasa'] },
      { date: { ar: '١٢ فبراير ٢٠١٩', en: '12 February 2019' }, t: { ar: 'آخر أوامر اتبعتت بالليل. مفيش رد.', en: 'The last commands go out late at night. No answer.' }, src: ['oppLastCmd'] },
      { date: { ar: '١٣ فبراير ٢٠١٩', en: '13 February 2019' }, t: { ar: 'ناسا أعلنت إن المهمة خلصت.', en: 'NASA declares the mission over.' }, src: ['oppEndNasa'] },
    ] },
  { id: 'surveyor3', name: 'Surveyor 3', world: 'moon', silent: Date.UTC(1967, 4, 4), cause: 'power',
    verdict: { ar: 'كانت شغالة بنور الشمس، ولما ليل القمر جه سكتت ومارجعتش.', en: 'It ran on sunlight. When night came on the Moon, it went silent and never came back.' }, verdictSrc: 'whySrc',
    why: { ar: 'الليل جه على القمر، والألواح الشمسية مالقتش نور، فسكتت بعد يومين.', en: 'Night fell on the Moon, its solar panels found no light, and it went silent two days later.' }, whySrc: ['s3Nasa'],
    lesson: { ar: 'أثبتت إن تربة القمر بتشيل مركبة، فبقى فيه ثقة إن مركبة فيها بشر تقدر تنزل بأمان.', en: 'It showed the Moon\'s soil can hold a spacecraft, which gave confidence that a crewed lander could touch down safely.' }, lessonSrc: ['s3Nasa', 'nsS3'],
    revive: [
      { date: { ar: 'نوفمبر ١٩٦٩', en: 'November 1969' }, t: { ar: 'محدش صحّاها بالراديو… بس رواد Apollo 12 نزلوا على بعد حوالي ١٦٠ متر منها ومشيوا لحد عندها، ورجّعوا الكاميرا والجاروف الأرض.', en: 'Nobody woke it by radio… but the Apollo 12 crew landed about 160 m away, walked over, and took its camera and scoop back to Earth.' }, src: ['s3Apollo12'] },
    ] },
  { id: 'eagle', name: 'Eagle', world: 'moon', silent: null, still: true, cause: 'design',
    verdict: { ar: 'هي نفسها مش بترد، لكن المراية اللي جنبها لسه بترجّع الليزر لحد النهارده.', en: 'It does not answer itself, but the mirror beside it still sends the laser back today.' }, verdictSrc: 'lessonSrc',
    why: { ar: 'النص الفوقاني استخدمه منصة إطلاق ورجع لـ Columbia، وده كان مخطط من الأول.', en: 'Its top half used it as a launch pad and flew back to Columbia, exactly as planned.' }, whySrc: ['a11Overview'],
    lesson: { ar: 'مراية الليزر اللي جنبه لسه بترد: اترصدت {n} مرة في آخر سنة.', en: 'The laser mirror beside it still answers: ranged {n} times in the past year.' }, lessonSrc: ['ilrsOct26', 'a11Laser'], lessonN: 'a11',
    revive: [] },
  { id: 'lrv', name: 'LRV', world: 'moon', silent: Date.UTC(1972, 11, 14, 22, 54), cause: 'design',
    verdict: { ar: 'اتركنت هناك بالقصد عشان تصوّر الرواد وهما بيطيروا راجعين.', en: 'It was parked there on purpose to film the crew flying home.' }, verdictSrc: 'whySrc',
    why: { ar: 'اتركنت مخصوص على بعد حوالي ١٥٨ متر عشان كاميرتها تصوّر الإقلاع. الرحلة كانت مخططة ترجع بالرواد بس.', en: 'It was parked about 158 m away on purpose, so its camera could film the liftoff. The trip home was only ever for the crew.' }, whySrc: ['a17Home'],
    lesson: { ar: 'الصخور اللي اتجمعت بمساعدتها العلما لسه بيدرسوها لحد النهارده.', en: 'Scientists still study the rocks it helped collect.' }, lessonSrc: ['a17Mission', 'lrvNssdc'],
    revive: [] },
  { id: 'pioneer10', name: 'Pioneer 10', world: 'space', silent: Date.UTC(2003, 0, 23), cause: 'power',
    verdict: { ar: 'مصدر طاقتها النووي ضعف، لحد ما صوتها بقى أوطى من إننا نسمعه.', en: 'Its nuclear power faded until its voice was too faint for us to hear.' }, verdictSrc: 'whySrc',
    why: { ar: 'مولّدها النووي ضعف مع السنين لحد ما إشارتها بقت أضعف من إننا نسمعها.', en: 'Its nuclear power source decayed over the years until its signal was too faint to hear.' }, whySrc: ['pioneerLast'],
    lesson: { ar: 'أثبتت إن مركبة تقدر تعدّي حزام الكويكبات، وفتحت الطريق للرحلات اللي بعدها لبرّه المجموعة الشمسية.', en: 'It proved a spacecraft could cross the asteroid belt and opened the way for later trips to the outer solar system.' }, lessonSrc: ['p10Nasa'],
    revive: [
      { date: { ar: '٢٣ يناير ٢٠٠٣', en: '23 January 2003' }, t: { ar: 'آخر إشارة ضعيفة.', en: 'The last faint signal.' }, src: ['pioneerLast'] },
      { date: { ar: '٧ فبراير ٢٠٠٣', en: '7 February 2003' }, t: { ar: 'شبكة ناسا العميقة حاولت تسمعها. مفيش إشارة.', en: 'NASA\'s Deep Space Network listens. No signal.' }, src: ['pioneerLast'] },
      { date: { ar: '٣ لـ ٥ مارس ٢٠٠٦', en: '3–5 March 2006' }, t: { ar: 'آخر محاولة. ولا حتى أضعف نغمة رجعت.', en: 'A final attempt. Not even a faint carrier tone comes back.' }, src: ['pioneerLast'] },
    ] },
  { id: 'near', name: 'NEAR Shoemaker', world: 'space', silent: Date.UTC(2001, 1, 28), cause: 'cold',
    verdict: { ar: 'نزلت على كويكب، وفضلت هناك في برد ١٧٣ درجة تحت الصفر.', en: 'It landed on an asteroid and stayed there, in cold of 173 degrees below zero.' }, verdictSrc: 'whySrc',
    why: { ar: 'قعدت على Eros في برد حوالي ١٧٣ درجة تحت الصفر.', en: 'It sat on Eros in cold of about 173 degrees below zero.' }, whySrc: ['nearNasa'],
    lesson: { ar: 'عرفنا إزاي نقرّب من جسم صغير جاذبيته ضعيفة ونلف حواليه وننزل عليه.', en: 'We learned how to approach, orbit and land on a small body with very weak gravity.' }, lessonSrc: ['nearNasa'],
    revive: [
      { date: { ar: '٢٨ فبراير ٢٠٠١', en: '28 February 2001' }, t: { ar: 'آخر اتصال.', en: 'Last contact.' }, src: ['nearNasa'] },
      { date: { ar: '١٠ ديسمبر ٢٠٠٢', en: '10 December 2002' }, t: { ar: 'ناسا حاولت تصحّيها. المحاولة فشلت، والسبب غالبًا البرد.', en: 'NASA tries to wake it. The attempt fails, most likely because of the cold.' }, src: ['nearNasa'] },
    ] },
  { id: 'dawn', name: 'Dawn', world: 'space', silent: Date.UTC(2018, 9, 31), cause: 'fuel',
    verdict: { ar: 'خلص الوقود اللي كانت بتتلفّت بيه، فماعدتش تقدر تبص ناحية الأرض.', en: 'It ran out of the fuel it used to turn, so it could no longer face Earth.' }, verdictSrc: 'whySrc',
    why: { ar: 'الوقود اللي بيوجّهها خلص، فماقدرتش توجّه الإريال للأرض.', en: 'It ran out of the fuel it used to point itself, so it could no longer aim its antenna at Earth.' }, whySrc: ['dawnJplEnd'],
    lesson: { ar: 'أثبتت إن الموتور الأيوني ياخد مركبة لأكتر من مكان في رحلة واحدة. ودلوقتي Psyche رايحة كويكب معدني بموتور كهربا شمسي.', en: 'It proved ion engines can take one spacecraft to several places. Psyche is now flying to a metal-rich asteroid on solar electric propulsion.' }, lessonSrc: ['dawnLegacy', 'psyche'],
    revive: [] },
];
const NO_REVIVE = {
  eagle: { ar: 'مش محتاج: المراية اللي جنبه لسه بترد، بالنور مش بالراديو.', en: 'No need: the mirror beside it still answers, by light instead of radio.', src: ['ilrsOct26', 'a11Laser'], wit: true },
  lrv: { ar: 'مفيش محاولة: محدش كان ناوي يرجعلها. اتسابت بقصد.', en: 'No attempt: nobody planned to come back for it. It was left on purpose.', src: ['a17Home'] },
  dawn: { ar: 'مفيش محاولة: من غير وقود مش هتقدر توجّه الإريال للأرض تاني. ناسا أعلنت النهاية يوم ١ نوفمبر ٢٠١٨، وهي هتفضل تلف حوالين Ceres ٢٠ سنة على الأقل.', en: 'No attempt: without fuel it can never point its antenna home again. NASA declared the end on 1 November 2018; it will keep circling Ceres for at least 20 years.', src: ['dawnJplEnd'] },
};

// a live "silent for" clock: days, then hh:mm:ss
export function silentFor(ms, L) {
  const s = Math.max(0, Math.floor((Date.now() - ms) / 1000));
  const d = Math.floor(s / 86400), hh = String(Math.floor((s % 86400) / 3600)).padStart(2, '0'), mm = String(Math.floor((s % 3600) / 60)).padStart(2, '0'), ss = String(s % 60).padStart(2, '0');
  const days = L === 'ar' ? d.toLocaleString('ar-EG') : d.toLocaleString('en-US');
  return { days, clock: dig(`${hh}:${mm}:${ss}`, L) };
}
export const verdictSrc = (m) => m[m.verdictSrc];
const mirrorN = (id) => { const m = ILRS.mirrors.find((x) => x.id === id); return m ? total(m) : 0; };
const lessonText = (m, L) => m.lesson[L].replace('{n}', dig(m.lessonN ? mirrorN(m.lessonN) : '', L));

export function counterHTML(m, L) {
  if (m.still) return `<span class="sc sc-live"><i aria-hidden="true"></i>${T('stillAnswers', L)}</span>`;
  const f = silentFor(m.silent, L);
  return `<span class="sc" data-silent="${m.silent}"><span class="sc-l">${T('silentFor', L)}</span> <b class="sc-d">${f.days}</b> ${T('days', L)} <span class="sc-c" translate="no">${f.clock}</span></span>`;
}
// keeps every visible silence clock ticking, once a second
let tick = null;
export function startTicks(getLang) {
  if (tick) return;
  tick = setInterval(() => {
    const els = document.querySelectorAll('.sc[data-silent]');
    if (!els.length) { clearInterval(tick); tick = null; return; }
    const L = getLang();
    els.forEach((el) => { if (!el.offsetParent) return; const f = silentFor(+el.dataset.silent, L); el.querySelector('.sc-d').textContent = f.days; el.querySelector('.sc-c').textContent = f.clock; });
  }, 1000);
}

// the Explore tab for one machine: its clock, why it went silent, what came next, and every try to wake it
export function reviveHTML(id, L, getLang) {
  const m = MACHINES.find((x) => x.id === id); if (!m) return '';
  const c = CAUSES[m.cause];
  const steps = m.revive.length ? `<ol class="ms-time wit-time">${m.revive.map((s) => `<li><span class="ms-date">${esc(s.date[L])}</span><p>${esc(s.t[L])}</p>
      <p class="src-line"><span class="pill">${T('factLabel', L)}</span> ${srcButton(s.src, L)}</p></li>`).join('')}</ol>`
    : `<p class="rv-none">${esc(NO_REVIVE[id][L])}</p><p class="src-line"><span class="pill">${T('factLabel', L)}</span> ${srcButton(NO_REVIVE[id].src, L)}</p>${NO_REVIVE[id].wit ? `<button type="button" class="primary" data-act="witness">${T('witFromEagle', L)}</button>` : ''}`;
  setTimeout(() => startTicks(getLang), 0);
  return `<section class="ex-sec rv-head"><p class="verdict">${esc(m.verdict[L])}</p>${counterHTML(m, L)}</section>
    <section class="ex-sec"><h3><span class="cause" style="--cc:${c.c}">${c[L]}</span> ${T('whySilent', L)}</h3><p>${esc(m.why[L])}</p>
      <p class="src-line"><span class="pill">${T('factLabel', L)}</span> ${srcButton(m.whySrc, L)}</p></section>
    <section class="ex-sec"><h3>${T('whatNext', L)}</h3><p>${esc(lessonText(m, L))}</p>
      <p class="src-line"><span class="pill">${T('factLabel', L)}</span> ${srcButton(m.lessonSrc, L)}</p></section>
    <section class="ex-sec"><h3>${T('reviveTitle', L)}</h3>${steps}</section>`;
}

// the board: all nine machines, grouped by why they went silent
export function createCauses({ getLang, onWitness }) {
  const dlg = document.createElement('div');
  dlg.id = 'causes'; dlg.className = 'modal'; dlg.hidden = true;
  dlg.innerHTML = `<div class="modal-card glass wide" role="dialog" aria-modal="true" aria-labelledby="cz-title">
    <header class="sheet-head"><div><span class="eyebrow-sm" id="cz-eye"></span><h2 id="cz-title"></h2></div><button class="close icon-btn" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header>
    <div id="cz-body"></div></div>`;
  document.body.appendChild(dlg);
  const body = dlg.querySelector('#cz-body');
  let lastFocus = null;
  function render() {
    const L = getLang();
    dlg.querySelector('#cz-eye').textContent = T('czEye', L);
    dlg.querySelector('#cz-title').textContent = T('czTitle', L);
    dlg.querySelector('.close').setAttribute('aria-label', T('close', L));
    // one flat list, grouped by cause; each card carries its cause chip in its own header row
    const order = Object.keys(CAUSES);
    const ms = [...MACHINES].sort((a, b) => order.indexOf(a.cause) - order.indexOf(b.cause));
    const groups = `<ul class="cz-list">${ms.map((m) => { const c = CAUSES[m.cause]; return `<li class="cz-m"><div class="cz-top"><b translate="no">${m.name}</b><span class="cause" style="--cc:${c.c}">${c[L]}</span><span class="cz-w">${W[m.world][L]}</span></div>
          <p class="verdict">${esc(m.verdict[L])}</p>
          ${counterHTML(m, L)}
          <p><span class="cz-k">${T('whySilent', L)}</span> ${esc(m.why[L])}</p>
          <p><span class="cz-k">${T('whatNext', L)}</span> ${esc(lessonText(m, L))}</p>
          <p class="src-line"><span class="pill">${T('factLabel', L)}</span> ${srcButton([...m.whySrc, ...m.lessonSrc], L)}${m.still ? ` <button type="button" class="mini" data-act="witness">${T('witFromEagle', L)}</button>` : ''}</p></li>`; }).join('')}</ul>`;
    body.innerHTML = `<p class="wit-lead">${T('czLead', L)}</p><div class="cz-legend">${Object.keys(CAUSES).map((k) => `<span class="cause" style="--cc:${CAUSES[k].c}">${CAUSES[k][L]} ${dig(MACHINES.filter((m) => m.cause === k).length, L)}</span>`).join('')}</div>${groups}`;
    startTicks(getLang);
  }
  function open() {
    lastFocus = document.activeElement; render();
    dlg.hidden = false; void dlg.offsetWidth; dlg.classList.add('open');
    dlg.querySelector('.modal-card').scrollTop = 0;
    dlg.querySelector('.close').focus({ preventScroll: true });
  }
  function close() {
    if (dlg.hidden) return;
    dlg.classList.remove('open');
    setTimeout(() => { if (!dlg.classList.contains('open')) { dlg.hidden = true; body.innerHTML = ''; } }, 200);
    lastFocus?.focus?.({ preventScroll: true });
  }
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg || e.target.closest('.close')) { close(); return; }
    if (e.target.closest('[data-act=witness]')) onWitness?.();
  });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !dlg.hidden && document.getElementById('srcpop')?.hidden !== false && document.getElementById('witness')?.hidden !== false) { e.stopImmediatePropagation(); close(); } }, true);
  return { open, close, render: () => { if (!dlg.hidden) render(); } };
}
