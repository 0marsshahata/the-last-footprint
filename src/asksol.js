// AI disclosure (NASA Space Apps SI rules): written by Team 3M with AI coding assistance from Claude (Anthropic).
// "Ask SOL": 20 questions children ask, each answered in a sentence or two by the team and checked against a NASA
// source (the same sources as the rest of the site). No live AI: a child can type a question, and SOL finds the
// closest one it knows, or says honestly that it does not know yet.
import { T } from './ui.js';
import { srcButton } from './sources.js';
import { WORLD } from './worldid.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export const ASK = [
  // Mars
  { id: 'm1', w: 'mars', q: { ar: 'ليه الروفرز على المريخ بتسكت؟', en: 'Why do rovers on Mars go silent?' }, a: { ar: 'كل واحد ليه سبب: Sojourner خسرت المركبة اللي كانت بتوصّلها بالأرض، وSpirit غلبها البرد وهي غارزة في الرمل، وOpportunity غطّتها عاصفة غبار حجبت الشمس عن ألواحها.', en: 'Each has its own reason: Sojourner lost the lander that linked it to Earth, the cold beat Spirit while it was stuck in sand, and a dust storm blocked the Sun from Opportunity\'s panels.' }, src: ['mpfFact', 'spiritStop', 'oppEndNasa'], k: 'سكت سكتت صمت silent stop quiet ليه why روفر rover' },
  { id: 'm2', w: 'mars', q: { ar: 'Opportunity اشتغلت قد إيه؟', en: 'How long did Opportunity work?' }, a: { ar: 'كانت معمولة تشتغل ٩٠ يوم بس، واشتغلت أكتر من ١٥ سنة، من ٢٠٠٤ لحد ٢٠١٩.', en: 'It was built for just 90 days and worked for more than 15 years, from 2004 to 2019.' }, src: ['oppEndNasa'], k: 'opportunity أوبورتشونيتي اوبي oppy قد ايه كام سنة how long years اشتغلت' },
  { id: 'm3', w: 'mars', q: { ar: 'إيه هو «التوت الأزرق» على المريخ؟', en: 'What are the "blueberries" on Mars?' }, a: { ar: 'مش توت خالص! دي كور صغيرة من معدن اسمه هيماتيت لقتها Opportunity، وبتتكوّن في وجود مية، يعني المكان ده كان فيه مية زمان.', en: 'Not berries at all! They are tiny balls of a mineral called hematite that Opportunity found. They form in water, so that place once had water.' }, src: ['twins20'], k: 'توت blueberries هيماتيت hematite كور' },
  { id: 'm4', w: 'mars', q: { ar: 'ليه Spirit غرزت؟', en: 'Why did Spirit get stuck?' }, a: { ar: 'سنة ٢٠٠٩ عجلها غرزت في تربة ناعمة جدًا في مكان اسمه Troy. ماقدرتش تطلع، بس فضلت تدرس التربة اللي عجلها كشفتها.', en: 'In 2009 its wheels sank into very soft soil at a place called Troy. It couldn\'t get out, but it kept studying the soil its wheels had uncovered.' }, src: ['troyOrbit', 'troyWater'], k: 'spirit سبيريت غرزت stuck رمل sand troy' },
  { id: 'm5', w: 'mars', q: { ar: 'فيه روفرز شغالة على المريخ دلوقتي؟', en: 'Are any rovers still working on Mars?' }, a: { ar: 'أيوه: Curiosity من ٢٠١٢ بتدرس فوهة Gale، وPerseverance من ٢٠٢١ بتدوّر على علامات حياة قديمة وبتجمع عينات.', en: 'Yes: Curiosity has explored Gale Crater since 2012, and Perseverance has searched for signs of ancient life and collected samples since 2021.' }, src: ['curiosity', 'perse'], k: 'شغالة دلوقتي now working curiosity perseverance كيوريوسيتي بيرسيفيرانس' },
  { id: 'm6', w: 'mars', q: { ar: 'مين أول روفر على المريخ؟', en: 'Which was the first rover on Mars?' }, a: { ar: 'Sojourner سنة ١٩٩٧. وزنها حوالي ١٠٫٥ كيلو بس، ومشيت حوالي ١٠٠ متر وهي بتلف حوالين الصخور لوحدها.', en: 'Sojourner, in 1997. It weighed only about 10.5 kg and drove about 100 m, steering around rocks by itself.' }, src: ['mpf25', 'mpfNssdc', 'mpfJpl'], k: 'اول first sojourner سوجورنر 1997' },
  // the Moon
  { id: 'l1', w: 'moon', q: { ar: 'مين آخر إنسان مشي على القمر؟', en: 'Who was the last person to walk on the Moon?' }, a: { ar: 'Gene Cernan من Apollo 17. يوم ١٤ ديسمبر ١٩٧٢ كان آخر واحد يسيب أثر رجله على القمر.', en: 'Gene Cernan of Apollo 17. On 14 December 1972 he was the last to leave a footprint on the Moon.' }, src: ['a17Mission', 'a17Land'], k: 'اخر انسان last person cernan سيرنان مشي walk قمر moon' },
  { id: 'l2', w: 'moon', q: { ar: 'آثار الرواد لسه موجودة على القمر؟', en: 'Are the astronauts\' footprints still on the Moon?' }, a: { ar: 'أيوه. مركبة LRO اللي بتلف حوالين القمر صوّرت أماكن Apollo، والآثار لسه باينة.', en: 'Yes. The LRO orbiter photographed the Apollo sites, and the tracks are still visible.' }, src: ['lroApod', 'a11Lro'], k: 'اثار footprints tracks لسه still lro' },
  { id: 'l3', w: 'moon', q: { ar: 'إزاي بنعرف المسافة للقمر بالظبط؟', en: 'How do we know exactly how far the Moon is?' }, a: { ar: 'بنبعت ليزر لمرايات سابها الرواد على القمر، والنور بيرجع لنفس التلسكوب. من وقت رحلته بنحسب المسافة بفرق ملليمترات.', en: 'We fire a laser at mirrors the astronauts left on the Moon and the light bounces back to the telescope. Its travel time gives the distance to a few millimetres.' }, src: ['a11Laser'], k: 'مسافة distance ليزر laser مراية mirror' },
  { id: 'l4', w: 'moon', q: { ar: 'Surveyor 3 حصلها إيه بعد ما سكتت؟', en: 'What happened to Surveyor 3 after it went silent?' }, a: { ar: 'سنة ١٩٦٩ رواد Apollo 12 نزلوا جنبها ومشيوا لحد عندها، وخدوا الكاميرا والجاروف بتاعتها ورجّعوهم الأرض عشان العلما يدرسوهم.', en: 'In 1969 the Apollo 12 crew landed nearby, walked over, and took its camera and scoop back to Earth for scientists to study.' }, src: ['s3Apollo12'], k: 'surveyor سيرفيور apollo 12 زاروها visit' },
  { id: 'l5', w: 'moon', q: { ar: 'البشر رجعوا للقمر تاني؟', en: 'Have people gone back to the Moon?' }, a: { ar: 'في أبريل ٢٠٢٦، أربع رواد في Artemis II لفّوا حوالين القمر ورجعوا، أول رحلة بشر للقمر من ١٩٧٢. الخطوة الجاية إنهم ينزلوا تاني.', en: 'In April 2026 four Artemis II astronauts flew around the Moon and came home, the first crewed trip there since 1972. The next step is landing again.' }, src: ['artemis2'], k: 'رجعوا back artemis ارتميس تاني again' },
  // deep space
  { id: 's1', w: 'space', q: { ar: 'Pioneer 10 رايحة فين؟', en: 'Where is Pioneer 10 going?' }, a: { ar: 'لسه طايرة برّه المجموعة الشمسية ناحية نجم أحمر اسمه Aldebaran، وهتعدّي جنبه بعد حوالي مليونين سنة.', en: 'It is still flying out of the solar system toward a red star called Aldebaran, which it will pass in about two million years.' }, src: ['p10Nasa'], k: 'pioneer بايونير رايحة where going aldebaran الدبران' },
  { id: 's2', w: 'space', q: { ar: 'يعني إيه موتور أيوني؟', en: 'What is an ion engine?' }, a: { ar: 'موتور بيطلّع غاز زينون مشحون بنور أزرق. زقّته خفيفة جدًا، بس بيفضل شغال شهور، فالمركبة بتوصل لسرعات كبيرة. Dawn طارت بيه.', en: 'An engine that pushes out charged xenon gas with a blue glow. Its push is very gentle, but it runs for months, so the spacecraft gets very fast. Dawn flew with one.' }, src: ['dawnLegacy', 'dawnEngines'], k: 'ايوني ion موتور engine زينون xenon dawn' },
  { id: 's3', w: 'space', q: { ar: 'إيه البقع اللي بتلمع على Ceres؟', en: 'What are the bright spots on Ceres?' }, a: { ar: 'أملاح، أغلبها كربونات صوديوم، في فوهة اسمها Occator. ودي معناها إن كان فيه مية مالحة تحت السطح.', en: 'Salts, mostly sodium carbonate, in a crater called Occator. They mean there was salty water under the surface.' }, src: ['occator'], k: 'ceres سيريس بقع spots بتلمع bright occator املاح salt' },
  { id: 's4', w: 'space', q: { ar: 'مين أول مركبة نزلت على كويكب؟', en: 'Which spacecraft first landed on an asteroid?' }, a: { ar: 'NEAR Shoemaker. لفّت حوالين الكويكب Eros، وبعدين نزلت عليه سنة ٢٠٠١، أول مرة في التاريخ.', en: 'NEAR Shoemaker. It orbited the asteroid Eros and then landed on it in 2001, a first in history.' }, src: ['nearNasa'], k: 'كويكب asteroid near نير eros ايروس نزلت landed' },
  { id: 's5', w: 'space', q: { ar: 'مين رايح للكويكبات دلوقتي؟', en: 'Who is flying to the asteroids now?' }, a: { ar: 'Psyche: مركبة ناسا الجديدة رايحة لكويكب معدني بموتور كهربا شمسي، وهتوصل في يوليو ٢٠٢٩.', en: 'Psyche: NASA\'s new spacecraft is heading to a metal-rich asteroid on solar electric propulsion, arriving in July 2029.' }, src: ['psyche'], k: 'psyche سايكي دلوقتي now كويكب معدني metal' },
  // about all of them
  { id: 'g1', w: 'all', q: { ar: 'فيه جهاز لسه بيرد؟', en: 'Does any machine still answer?' }, a: { ar: 'أيوه! مرايات الليزر على القمر لسه بترد كل شهر. ومراية Lunokhod 1 ضاعت ٣٩ سنة، ولما LRO لقتها سنة ٢٠١٠ ردّت من أول ليلة.', en: 'Yes! The laser mirrors on the Moon still answer every month. Lunokhod 1\'s mirror was lost for 39 years, and when LRO found it in 2010 it answered on the first night.' }, src: ['ilrsOct26', 'lunokhodArxiv'], k: 'لسه بيرد still answer مراية mirror lunokhod لونوخود' },
  { id: 'g2', w: 'all', q: { ar: 'مين بيسمع المركبات دي؟', en: 'Who listens to these spacecraft?' }, a: { ar: 'شبكة ناسا العميقة: أطباق ضخمة في جولدستون في أمريكا، ومدريد في إسبانيا، وكانبرا في أستراليا. وعلى أول شاشة تقدر تشوف هي بتسمع مين دلوقتي.', en: 'NASA\'s Deep Space Network: giant dishes at Goldstone in the USA, Madrid in Spain and Canberra in Australia. The first screen shows who they are hearing right now.' }, src: ['dsnNow'], k: 'بيسمع listen شبكة network dsn طبق dish' },
  { id: 'g3', w: 'all', q: { ar: 'إنت مين يا سول؟', en: 'Who are you, SOL?' }, a: { ar: 'أنا شخصية خيالية عملها الفريق عشان أرافقك في الرحلة. أنا «قصة»، لكن كل إجابة هنا عليها «حقيقة» متراجعة على ناسا.', en: 'I am a made-up character the team created to travel with you. I am a "Story", but every answer here is a "Fact" checked against NASA.' }, src: [], story: true, k: 'سول sol انت مين who are you' },
  { id: 'g4', w: 'all', q: { ar: 'ليه بتقولوا «حقيقة» و«قصة»؟', en: 'Why do you say "Fact" and "Story"?' }, a: { ar: 'الأجهزة مش بتتكلم بجد. فالجمل اللي عليها «قصة» إحنا كاتبينها للحكاية، واللي عليها «حقيقة» تقدر تدوس «المصدر» وتشوف صفحة ناسا بنفسك.', en: 'Machines don\'t really talk. Lines marked "Story" are ours, for the tale; lines marked "Fact" have a "Source" button so you can check the NASA page yourself.' }, src: [], story: true, k: 'حقيقة fact قصة story ليه why' },
];

// light normalising so a typed Arabic question matches: drop diacritics, unify alef and taa marbuta
const norm = (s) => String(s).toLowerCase().replace(/[ً-ْـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[^\p{L}\p{N}\s]/gu, ' ');
const STOP = new Set(['ايه', 'إيه', 'ليه', 'هو', 'هي', 'في', 'على', 'من', 'عن', 'the', 'a', 'is', 'are', 'what', 'why', 'how', 'do', 'does', 'of', 'to', 'on', 'يا', 'و']);
export function bestMatch(text, L) {
  const words = norm(text).split(/\s+/).filter((w) => w.length > 1 && !STOP.has(w));
  if (!words.length) return null;
  let best = null, score = 0;
  for (const it of ASK) {
    const hay = norm(`${it.q.ar} ${it.q.en} ${it.k}`);
    const s = words.reduce((a, w) => a + (hay.includes(w) ? (w.length > 3 ? 2 : 1) : 0), 0);
    if (s > score) { score = s; best = it; }
  }
  return score >= 2 ? best : null;
}

export function createAskSol({ getLang, speak, stop }) {
  const dlg = document.createElement('div');
  dlg.id = 'asksol'; dlg.className = 'modal'; dlg.hidden = true;
  dlg.innerHTML = `<div class="modal-card glass wide" role="dialog" aria-modal="true" aria-labelledby="ask-title">
    <header class="sheet-head"><div><span class="eyebrow-sm" id="ask-eye"></span><h2 id="ask-title"></h2></div><button class="close icon-btn" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header>
    <form class="ask-form" autocomplete="off"><label for="ask-in" class="sr-only" id="ask-lbl"></label><input id="ask-in" type="text" maxlength="120" enterkeyhint="search"><button type="submit" class="primary" id="ask-go"></button></form>
    <div class="ask-answer" aria-live="polite"></div>
    <div id="ask-list"></div></div>`;
  document.body.appendChild(dlg);
  const ans = dlg.querySelector('.ask-answer'), list = dlg.querySelector('#ask-list'), input = dlg.querySelector('#ask-in');
  let lastFocus = null, current = null;

  function renderList() {
    const L = getLang();
    dlg.querySelector('#ask-eye').textContent = T('askEye', L);
    dlg.querySelector('#ask-title').textContent = T('askTitle', L);
    dlg.querySelector('.close').setAttribute('aria-label', T('close', L));
    dlg.querySelector('#ask-lbl').textContent = T('askPlaceholder', L);
    input.placeholder = T('askPlaceholder', L);
    dlg.querySelector('#ask-go').textContent = T('askGo', L);
    // this world's questions first
    const order = ['all', WORLD, ...['mars', 'moon', 'space'].filter((w) => w !== WORLD)];
    list.innerHTML = order.map((w) => {
      const qs = ASK.filter((x) => x.w === w); if (!qs.length) return '';
      return `<h3 class="ask-h">${T('askGroup_' + w, L)}</h3><div class="ask-chips">${qs.map((x) => `<button type="button" class="chip${current === x.id ? ' on' : ''}" data-q="${x.id}" aria-pressed="${current === x.id}">${esc(x.q[L])}</button>`).join('')}</div>`;
    }).join('');
  }
  function answer(it, typed) {
    const L = getLang();
    if (!it) {
      current = null;
      ans.innerHTML = `<div class="ask-sol"><span class="ms-av" aria-hidden="true" translate="no">SOL</span><p>${T('askUnknown', L)}</p></div>`;
      speak?.(null, T('askUnknown', L)); renderList(); return;
    }
    current = it.id;
    const label = it.story ? `<span class="pill story">${T('story', L)}</span>` : `<span class="pill">${T('factLabel', L)}</span> ${srcButton(it.src, L)}`;
    ans.innerHTML = `<div class="ask-sol"><span class="ms-av" aria-hidden="true" translate="no">SOL</span><div>${typed ? `<p class="ask-q">${esc(it.q[L])}</p>` : `<p class="ask-q">${esc(it.q[L])}</p>`}<p>${esc(it.a[L])}</p><p class="src-line">${label}</p></div></div>`;
    speak?.(it.id, it.a[L]);
    renderList();
  }
  function open() {
    lastFocus = document.activeElement; renderList();
    dlg.hidden = false; void dlg.offsetWidth; dlg.classList.add('open');
    dlg.querySelector('.modal-card').scrollTop = 0;
    input.focus({ preventScroll: true });
  }
  function close() {
    if (dlg.hidden) return;
    stop?.();
    dlg.classList.remove('open');
    setTimeout(() => { if (!dlg.classList.contains('open')) dlg.hidden = true; }, 200);
    lastFocus?.focus?.({ preventScroll: true });
  }
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg || e.target.closest('.close')) { close(); return; }
    const c = e.target.closest('[data-q]');
    if (c) { answer(ASK.find((x) => x.id === c.dataset.q)); ans.scrollIntoView({ block: 'nearest' }); }
  });
  dlg.querySelector('.ask-form').addEventListener('submit', (e) => { e.preventDefault(); if (input.value.trim()) answer(bestMatch(input.value, getLang()), true); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !dlg.hidden && document.getElementById('srcpop')?.hidden !== false) { e.stopImmediatePropagation(); close(); } }, true);
  return { open, close, render: () => { if (!dlg.hidden) { renderList(); } } };
}
