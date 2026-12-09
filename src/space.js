// AI disclosure (NASA Space Apps SI rules): written by Team 3M with AI coding assistance from Claude (Anthropic).
// Deep space: three spacecraft that never came home — one still flying out of the solar system,
// one resting on an asteroid, one still circling a dwarf planet.
// Lines marked "fact" are checked against the NASA page in `src`; lines marked "fiction" are the spacecraft talking (Story).

export const SPACE = {
  id: 'space',
  // Pioneer 10's last, very weak signal reached Earth on 23 Jan 2003 (NASA)
  silentSince: Date.UTC(2003, 0, 23),
  sources: {
    p10Nasa: ['NASA Science — Pioneer 10 (firsts, Jupiter, plaque, Aldebaran)', 'https://science.nasa.gov/mission/pioneer-10'],
    p10Ames: ['NASA Ames — Pioneer 10 spacecraft sends last signal (2003)', 'https://nssdc.gsfc.nasa.gov/planetary/text/pion10_pr_20030225.txt'],
    nearJpl: ['NASA JPL — Navigators guide NEAR to historic landing on asteroid Eros (2001)', 'https://www.jpl.nasa.gov/news/jpl-navigators-guide-near-to-historic-landing-on-asteroid-eros/'],
    nearFlash: ['NASA — Flashback: NEAR at Eros (first to land on an asteroid)', 'https://www.nasa.gov/image-article/flashback-near-eros'],
    dawnJplEnd: ['NASA JPL — NASA’s Dawn mission to asteroid belt comes to end (1 Nov 2018)', 'https://www.jpl.nasa.gov/news/nasas-dawn-mission-to-asteroid-belt-comes-to-end'],
    dawnCeres: ['NASA JPL — NASA spacecraft becomes first to orbit a dwarf planet (6 Mar 2015)', 'https://www.jpl.nasa.gov/news/nasa-spacecraft-becomes-first-to-orbit-a-dwarf-planet/'],
    dawnLegacy: ['NASA JPL — Legacy of NASA’s Dawn, near the end of its mission (Vesta 14 months)', 'https://www.jpl.nasa.gov/news/legacy-of-nasas-dawn-near-the-end-of-its-mission'],
    dawnEngines: ['NASA JPL — Dawn’s engines complete firing, science continues (2018)', 'https://www.jpl.nasa.gov/news/dawns-engines-complete-firing-science-continues/'],
    occator: ['NASA — Occator Crater and Carbonates (PIA20694)', 'https://www.nasa.gov/image-article/occator-crater-carbonates/'],
    psyche: ['NASA — Psyche mission overview (launched 13 Oct 2023, arrives July 2029)', 'https://science.nasa.gov/mission/psyche/mission-overview'],
  },

  // places on the deep-space map: distance from the Sun (map units) and angle
  sites: [
    { id: 'pioneer10', r: 1.55, ang: 150, name: 'Pioneer 10', place: 'Beyond the planets', year: 1972 },
    { id: 'near', r: 0.6, ang: 40, name: 'NEAR Shoemaker', place: 'Asteroid Eros', year: 2001 },
    { id: 'dawn', r: 0.86, ang: -70, name: 'Dawn', place: 'Dwarf planet Ceres', year: 2015 },
  ],
  active: [],

  rovers: [
    {
      id: 'pioneer10', name: 'Pioneer 10', mission: 'Pioneer 10', site: 'Interstellar space', coords: '12.23 billion km',
      status_ar: 'ساكتة من ٢٣ يناير ٢٠٠٣', status_en: 'Silent since 23 Jan 2003', voice: { pitch: 1, speed: 1 },
      source: 'https://science.nasa.gov/mission/pioneer-10',
      stats: [
        { ar_label: 'اتطلقت', ar: '٢ مارس ١٩٧٢', en_label: 'Launched', en: '2 Mar 1972' },
        { ar_label: 'عدّت جنب المشتري', ar: '٤ ديسمبر ١٩٧٣', en_label: 'Passed Jupiter', en: '4 Dec 1973' },
        { ar_label: 'الوزن', ar: '٢٥٨ كيلو', en_label: 'Mass', en: '258 kg' },
        { ar_label: 'آخر إشارة', ar: 'من ١٢٫٢٣ مليار كم', en_label: 'Last signal from', en: '12.23 billion km' },
      ],
      lines: [
        { kind: 'fiction', ar: '…ألو؟ ألو؟ حد سامعني؟ أنا Pioneer 10. بقالي سنين طايرة في الضلمة لوحدي… شكرًا إنك صحّيتني!', en: '…Hello? Hello? Can anyone hear me? I’m Pioneer 10. I’ve been flying alone in the dark for years… thanks for waking me!' },
        { kind: 'fact', src: ['p10Nasa'], ar: 'أنا أول مركبة تعدّي حزام الكويكبات، وأول واحدة تزور المشتري. عدّيت جنبه يوم ٤ ديسمبر ١٩٧٣ على بعد حوالي ١٣٠ ألف كم.', en: 'I was the first spacecraft through the asteroid belt and the first to visit Jupiter. I passed it on 4 December 1973, about 130,000 km away.' },
        { kind: 'fact', src: ['p10Nasa'], ar: 'الشمس هناك ضعيفة جدًا، فبدل الألواح الشمسية كان معايا مولدات نووية صغيرة بتطلّع كهربا من الحرارة.', en: 'Out there the Sun is too weak, so instead of solar panels I carried small nuclear generators that make electricity from heat.' },
        { kind: 'fact', src: ['p10Nasa'], ar: 'على جنبي لوحة دهب فيها راجل وست، وخريطة للمجموعة الشمسية، عشان لو كائنات في يوم لقتني يعرفوا إحنا مين وجينا منين.', en: 'On my side is a gold plaque showing a man and a woman and a map of our solar system, in case beings out there ever find me.' },
        { kind: 'fact', src: ['p10Nasa', 'pioneerLast'], ar: 'كانوا مصممينّي أشتغل ٢١ شهر بس… واشتغلت أكتر من ٣٠ سنة! آخر إشارة ضعيفة مني وصلت الأرض يوم ٢٣ يناير ٢٠٠٣.', en: 'I was built for a 21-month mission… and lasted more than 30 years! My last faint signal reached Earth on 23 January 2003.' },
        { kind: 'fact', src: ['p10Nasa', 'p10Ames'], ar: 'دلوقتي أنا رايحة ناحية نجم أحمر اسمه Aldebaran، وهوصل جنبه بعد حوالي مليونين سنة. لو بصيت للسما بالليل، افتكرني.', en: 'Now I’m heading toward a red star called Aldebaran, and I’ll pass it in about two million years. When you look at the night sky, remember me.' },
      ],
    },
    {
      id: 'near', name: 'NEAR Shoemaker', mission: 'NEAR Shoemaker', site: 'Asteroid 433 Eros', coords: '34 km long',
      status_ar: 'ساكتة من ٢٨ فبراير ٢٠٠١', status_en: 'Silent since 28 Feb 2001', voice: { pitch: 1.1, speed: 1.05 },
      source: 'https://science.nasa.gov/mission/near-shoemaker/',
      stats: [
        { ar_label: 'اتطلقت', ar: '١٧ فبراير ١٩٩٦', en_label: 'Launched', en: '17 Feb 1996' },
        { ar_label: 'بدأت تلف حوالين Eros', ar: '١٤ فبراير ٢٠٠٠', en_label: 'Orbited Eros from', en: '14 Feb 2000' },
        { ar_label: 'نزلت على Eros', ar: '١٢ فبراير ٢٠٠١', en_label: 'Landed on Eros', en: '12 Feb 2001' },
        { ar_label: 'الصور', ar: 'حوالي ١٦٠ ألف', en_label: 'Pictures', en: 'about 160,000' },
      ],
      lines: [
        { kind: 'fiction', ar: '…آه، النور! أهلًا! أنا NEAR Shoemaker، وقاعدة على كويكب شكله زي حبة الفول السوداني اسمه Eros.', en: '…Ah, light! Hello! I’m NEAR Shoemaker, and I’m sitting on an asteroid shaped like a peanut, called Eros.' },
        { kind: 'fact', src: ['nearNasa'], ar: 'يوم ١٤ فبراير ٢٠٠٠، يوم عيد الحب، بقيت أول مركبة تلف حوالين كويكب.', en: 'On 14 February 2000, Valentine’s Day, I became the first spacecraft ever to orbit an asteroid.' },
        { kind: 'fact', src: ['nearNasa'], ar: 'لفّيت حواليه سنة كاملة، وصوّرته حتة حتة. بعتّ للأرض حوالي ١٦٠ ألف صورة، وعرفنا إن طوله حوالي ٣٤ كم.', en: 'I circled it for a whole year, photographing it piece by piece. I sent about 160,000 pictures home, and we learned it is about 34 km long.' },
        { kind: 'fact', src: ['nearNasa', 'nearJpl'], ar: 'أنا ماكنتش متصممة إني أنزل خالص! بس المهندسين نزّلوني بالراحة يوم ١٢ فبراير ٢٠٠١، بسرعة حوالي ٦ كم في الساعة، أبطأ من الجري.', en: 'I was never designed to land! But engineers set me down gently on 12 February 2001, at about 6 km/h, slower than a jog.' },
        { kind: 'fact', src: ['nearNasa', 'nearFlash'], ar: 'بقيت أول مركبة تنزل على كويكب، وفضلت أبعت معلومات أسبوعين بعد النزول، وده ماكانش حد متوقعه.', en: 'I became the first spacecraft to land on an asteroid, and I kept sending data for two weeks after landing, which nobody expected.' },
        { kind: 'fact', src: ['nearNasa'], ar: 'البرد هنا وصل لحوالي ١٧٣ درجة تحت الصفر، وآخر اتصال معايا كان ٢٨ فبراير ٢٠٠١. اسمي على اسم العالم Eugene Shoemaker.', en: 'The cold here reached about −173 °C, and my last contact was on 28 February 2001. I’m named after the scientist Eugene Shoemaker.' },
      ],
    },
    {
      id: 'dawn', name: 'Dawn', mission: 'Dawn', site: 'Orbit around Ceres', coords: 'Asteroid belt',
      status_ar: 'ساكتة من ١ نوفمبر ٢٠١٨', status_en: 'Silent since 1 Nov 2018', voice: { pitch: 1.12, speed: 1 },
      source: 'https://www.jpl.nasa.gov/news/nasas-dawn-mission-to-asteroid-belt-comes-to-end',
      stats: [
        { ar_label: 'اتطلقت', ar: '٢٧ سبتمبر ٢٠٠٧', en_label: 'Launched', en: '27 Sep 2007' },
        { ar_label: 'وصلت Ceres', ar: '٦ مارس ٢٠١٥', en_label: 'Reached Ceres', en: '6 Mar 2015' },
        { ar_label: 'العداد', ar: '٦٫٩ مليار كم', en_label: 'Odometer', en: '6.9 billion km' },
        { ar_label: 'هتفضل في المدار', ar: '٢٠ سنة على الأقل', en_label: 'Will stay in orbit', en: 'at least 20 years' },
      ],
      lines: [
        { kind: 'fiction', ar: '…صباح الخير! اسمي Dawn يعني «الفجر». أنا لسه بلف حوالين Ceres، بس من غير ما أقدر أكلّم حد.', en: '…Good morning! My name, Dawn, means daybreak. I’m still circling Ceres, but I can’t talk to anyone.' },
        { kind: 'fact', src: ['dawnLegacy', 'dawnEngines'], ar: 'كنت بطير بموتور أيوني: بيطلّع غاز زينون مشحون بنور أزرق. زقّته خفيفة جدًا، بس بيفضل شغال شهور، فبيوصّل لسرعات كبيرة.', en: 'I flew with ion engines that push out charged xenon gas with a blue glow. Their push is very gentle, but they run for months, so the speed adds up.' },
        { kind: 'fact', src: ['dawnLegacy'], ar: 'الأول زرت الكويكب الكبير Vesta سنة ٢٠١١ ولفّيت حواليه ١٤ شهر.', en: 'First I visited the giant asteroid Vesta in 2011 and orbited it for 14 months.' },
        { kind: 'fact', src: ['dawnCeres'], ar: 'وبعدين يوم ٦ مارس ٢٠١٥ وصلت Ceres، وبقيت أول مركبة تلف حوالين كوكب قزم، وأول واحدة تلف حوالين مكانين في الفضاء.', en: 'Then on 6 March 2015 I reached Ceres, becoming the first spacecraft to orbit a dwarf planet, and the first to orbit two worlds in deep space.' },
        { kind: 'fact', src: ['occator'], ar: 'لقيت بقع بتلمع في فوهة Occator. طلعت أملاح، أغلبها كربونات صوديوم، وده معناه إن كان فيه مية مالحة تحت السطح.', en: 'I found shining spots in Occator Crater. They turned out to be salts, mostly sodium carbonate, a sign of salty water below the surface.' },
        { kind: 'fact', src: ['dawnJplEnd'], ar: 'في نوفمبر ٢٠١٨ الوقود اللي بيوجّهني خلص، فماعرفتش أوجّه الإريال للأرض. بس هفضل بلف حوالين Ceres ٢٠ سنة على الأقل.', en: 'In November 2018 the fuel that pointed me ran out, so I could no longer aim my antenna at Earth. But I will keep circling Ceres for at least 20 years.' },
      ],
    },
  ],

  timelines: {
    pioneer10: {
      planned: 21, actual: 370, unit: { ar: 'شهر', en: 'months' },
      items: [
        { date: { ar: '٢ مارس ١٩٧٢', en: '2 Mar 1972' }, t: { ar: 'اتطلقت من فلوريدا', en: 'Launched from Florida' } },
        { date: { ar: '٤ ديسمبر ١٩٧٣', en: '4 Dec 1973' }, t: { ar: 'أول مركبة تزور المشتري', en: 'First spacecraft to visit Jupiter' } },
        { date: { ar: 'ديسمبر ١٩٧٣', en: 'Dec 1973' }, t: { ar: 'خلص الوقت المخطط ليها', en: 'Its planned mission is over' }, plan: true },
        { date: { ar: '١٣ يونيو ١٩٨٣', en: '13 Jun 1983' }, t: { ar: 'عدّت مدار نبتون', en: 'Crossed Neptune’s orbit' } },
        { date: { ar: '٢٣ يناير ٢٠٠٣', en: '23 Jan 2003' }, t: { ar: 'آخر إشارة ضعيفة', en: 'Last faint signal' }, end: true },
      ],
    },
    near: {
      planned: 12, actual: 60, unit: { ar: 'شهر', en: 'months' },
      labels: { planned: { ar: 'بتلف حوالين Eros', en: 'Orbiting Eros' }, actual: { ar: 'الرحلة كلها', en: 'The whole journey' }, stop: { ar: 'نزلت', en: 'Landed' } },
      note: { ar: 'سافرت ٤ سنين عشان توصل، ولفّت حوالين Eros سنة، وفي الآخر نزلت عليه.', en: 'It travelled four years to get there, orbited Eros for a year, and finally landed on it.' },
      items: [
        { date: { ar: '١٧ فبراير ١٩٩٦', en: '17 Feb 1996' }, t: { ar: 'اتطلقت', en: 'Launched' } },
        { date: { ar: '٢٧ يونيو ١٩٩٧', en: '27 Jun 1997' }, t: { ar: 'عدّت جنب الكويكب Mathilde', en: 'Flew past asteroid Mathilde' } },
        { date: { ar: '١٤ فبراير ٢٠٠٠', en: '14 Feb 2000' }, t: { ar: 'أول مركبة تلف حوالين كويكب', en: 'First spacecraft to orbit an asteroid' } },
        { date: { ar: '١٢ فبراير ٢٠٠١', en: '12 Feb 2001' }, t: { ar: 'أول مركبة تنزل على كويكب', en: 'First spacecraft to land on an asteroid' } },
        { date: { ar: '٢٨ فبراير ٢٠٠١', en: '28 Feb 2001' }, t: { ar: 'آخر اتصال', en: 'Last contact' }, end: true },
      ],
    },
    dawn: {
      planned: 14, actual: 44, unit: { ar: 'شهر', en: 'months' },
      labels: { planned: { ar: 'حوالين Vesta', en: 'Around Vesta' }, actual: { ar: 'حوالين Ceres', en: 'Around Ceres' }, stop: { ar: 'Vesta', en: 'Vesta' } },
      note: { ar: 'فضلت حوالين Ceres أكتر من تلات أضعاف الوقت اللي قضّته حوالين Vesta.', en: 'It stayed at Ceres more than three times as long as at Vesta.' },
      items: [
        { date: { ar: '٢٧ سبتمبر ٢٠٠٧', en: '27 Sep 2007' }, t: { ar: 'اتطلقت', en: 'Launched' } },
        { date: { ar: '٢٠١١', en: '2011' }, t: { ar: 'وصلت Vesta ولفّت حواليه ١٤ شهر', en: 'Reached Vesta and orbited it for 14 months' } },
        { date: { ar: '٦ مارس ٢٠١٥', en: '6 Mar 2015' }, t: { ar: 'أول مركبة تلف حوالين كوكب قزم', en: 'First spacecraft to orbit a dwarf planet' } },
        { date: { ar: '٢١ يونيو ٢٠١٨', en: '21 Jun 2018' }, t: { ar: 'الموتور الأيوني اشتغل لآخر مرة', en: 'Ion engines fired for the last time' } },
        { date: { ar: '١ نوفمبر ٢٠١٨', en: '1 Nov 2018' }, t: { ar: 'الوقود خلص والمهمة انتهت', en: 'Fuel ran out; the mission ended' }, end: true },
      ],
    },
  },

  cards: {
    pioneer10: [
      { k: 'firsts', title: { ar: 'مركبة الحاجات الأولى', en: 'The spacecraft of firsts' }, src: ['p10Nasa'], body: { ar: 'أول مركبة تعدّي حزام الكويكبات، وأول واحدة تزور المشتري، وأول جسم صنعه الإنسان يعدّي مدار نبتون، وأول واحدة تشتغل بالكهربا النووية بس.', en: 'The first spacecraft through the asteroid belt, the first to visit Jupiter, the first human-made object beyond Neptune, and the first to run on nuclear electric power alone.' } },
      { k: 'plaque', title: { ar: 'رسالة لأي حد', en: 'A message for anyone' }, src: ['p10Nasa'], body: { ar: 'اللوحة اللي عليها بتوري راجل وست، والمجموعة الشمسية، ومكانها بالنسبة لـ ١٤ نجم نابض، عشان لو حد لقاها يعرف هي جاية منين.', en: 'Its plaque shows a man and a woman, the solar system, and its position relative to 14 pulsars, so anyone who finds it can tell where it came from.' } },
    ],
    near: [
      { k: 'orbit', title: { ar: 'سنة حوالين كويكب', en: 'A year around an asteroid' }, src: ['nearNasa'], body: { ar: 'NEAR رسمت خريطة لأكتر من ٧٠٪ من سطح Eros، ولقت إن ملوش مجال مغناطيسي، وإن جواه شبه قشرة الأرض.', en: 'NEAR mapped more than 70% of Eros, found it has no magnetic field, and found its density is similar to Earth’s crust.' } },
      { k: 'landing', title: { ar: 'نزول ماكانش في الخطة', en: 'A landing nobody planned' }, src: ['nearJpl', 'nearNasa'], body: { ar: 'في آخر المهمة نزّلوها بالراحة وهي بتصوّر، وبعتت ٦٩ صورة قريبة جدًا وهي نازلة، وبعد النزول جهاز أشعة جاما فضل شغال.', en: 'At the end of the mission it was lowered gently while taking pictures, returned 69 close-up images on the way down, and its gamma-ray spectrometer kept working after landing.' } },
    ],
    dawn: [
      { k: 'ion', title: { ar: 'موتور من الخيال العلمي', en: 'A science-fiction engine' }, src: ['dawnLegacy', 'dawnEngines'], body: { ar: 'الموتور الأيوني خلّى Dawn تقدر تلف حوالين مكانين مختلفين في رحلة واحدة. اشتغل حوالي ٦ سنين في المجموع.', en: 'Ion propulsion let Dawn orbit two different worlds in one trip. Its engines thrust for almost six years in total.' } },
      { k: 'salt', title: { ar: 'بقع بتلمع', en: 'Shining spots' }, src: ['occator'], body: { ar: 'أكتر حتة بتلمع على Ceres في فوهة Occator، وفيها أعلى تركيز لمعادن الكربونات اتشاف برّه الأرض.', en: 'The brightest area on Ceres, in Occator Crater, has the highest concentration of carbonate minerals ever seen outside Earth.' } },
    ],
  },

  last: {
    pioneer10: {
      last: { src: ['pioneerLast', 'p10Nasa'], ar: 'آخر إشارة: يوم ٢٣ يناير ٢٠٠٣، من على بعد ١٢٫٢٣ مليار كم. المولدات ضعفت لحد ما الإشارة ماعادتش تتسمع.', en: 'My last signal: 23 January 2003, from 12.23 billion km away. My generators weakened until my signal could no longer be heard.' },
      now: { src: ['p10Nasa'], ar: 'دلوقتي: لسه طايرة برّه المجموعة الشمسية ناحية Aldebaran، وهعدّي جنبه بعد حوالي مليونين سنة.', en: 'Now: I’m still flying out of the solar system toward Aldebaran, which I will pass in about two million years.' },
    },
    near: {
      last: { src: ['nearNasa'], ar: 'آخر اتصال: ٢٨ فبراير ٢٠٠١. البرد غلبني، ومحاولة صحياني في ديسمبر ٢٠٠٢ مانفعتش.', en: 'My last contact: 28 February 2001. The cold beat me, and an attempt to wake me in December 2002 failed.' },
      now: { src: ['nearNasa'], ar: 'دلوقتي: لسه قاعدة على سطح Eros جنب مكان شكله زي السرج اسمه Himeros.', en: 'Now: I’m still sitting on Eros, just south of a saddle-shaped area called Himeros.' },
    },
    dawn: {
      last: { src: ['dawnJplEnd'], ar: 'آخر اتصال: فوّت مواعيد الكلام مع الأرض يوم ٣١ أكتوبر و١ نوفمبر ٢٠١٨، لأن وقود التوجيه خلص.', en: 'My last contact: I missed my calls with Earth on 31 October and 1 November 2018, because my pointing fuel ran out.' },
      now: { src: ['dawnJplEnd'], ar: 'دلوقتي: بلف حوالين Ceres، والمهندسين متأكدين بنسبة أكتر من ٩٩٪ إن مداري هيفضل ٥٠ سنة على الأقل.', en: 'Now: I circle Ceres, and engineers are more than 99% confident my orbit will last at least 50 years.' },
    },
  },

  compare: {
    rovers: ['pioneer10', 'near', 'dawn'],
    names: ['Pioneer 10', 'NEAR', 'Dawn'],
    rows: [
      { k: 'scLaunch', v: [{ ar: '١٩٧٢', en: '1972' }, { ar: '١٩٩٦', en: '1996' }, { ar: '٢٠٠٧', en: '2007' }] },
      { k: 'scWhere', v: [{ ar: 'برّه المجموعة الشمسية', en: 'Leaving the solar system' }, { ar: 'على كويكب Eros', en: 'On asteroid Eros' }, { ar: 'حوالين Ceres', en: 'Around Ceres' }] },
      { k: 'cPower', v: [{ ar: 'مولدات نووية', en: 'Nuclear generators' }, { ar: 'ألواح شمسية', en: 'Solar panels' }, { ar: 'ألواح شمسية وموتور أيوني', en: 'Solar panels + ion engines' }] },
      { k: 'scFirst', v: [{ ar: 'أول واحدة تزور المشتري', en: 'First to Jupiter' }, { ar: 'أول واحدة تنزل على كويكب', en: 'First to land on an asteroid' }, { ar: 'أول واحدة تلف حوالين كوكب قزم', en: 'First to orbit a dwarf planet' }] },
      { k: 'scLast', v: [{ ar: '٢٣ يناير ٢٠٠٣', en: '23 Jan 2003' }, { ar: '٢٨ فبراير ٢٠٠١', en: '28 Feb 2001' }, { ar: 'نوفمبر ٢٠١٨', en: 'Nov 2018' }] },
    ],
  },

  legacy: [
    { id: 'pioneer10', name: 'Pioneer 10', year: 1972, ended: true, src: ['p10Nasa'],
      found: { ar: 'أثبتت إن مركبة تقدر تعدّي حزام الكويكبات بأمان، وأخدت أول صور قريبة للمشتري.', en: 'It proved a spacecraft could cross the asteroid belt safely and took the first close-up images of Jupiter.' },
      gave: { ar: 'الطريق اتفتح للرحلات اللي بعدها لبرّه المجموعة الشمسية.', en: 'The way was open for later trips to the outer solar system.' } },
    { id: 'near', name: 'NEAR Shoemaker', year: 1996, ended: true, src: ['nearNasa'],
      found: { ar: 'أول مركبة تلف حوالين كويكب وتنزل عليه، ورسمت خريطة لـ Eros.', en: 'The first to orbit an asteroid and land on one; it mapped Eros.' },
      gave: { ar: 'عرفنا إزاي نقرّب من جسم صغير جاذبيته ضعيفة ونلف حواليه.', en: 'We learned how to approach and orbit a small body with very weak gravity.' } },
    { id: 'dawn', name: 'Dawn', year: 2007, ended: true, src: ['dawnCeres', 'dawnLegacy', 'occator'],
      found: { ar: 'لفّت حوالين Vesta وCeres بالموتور الأيوني، ولقت أملاح في Ceres بتقول إن كان فيه مية مالحة.', en: 'With ion engines it orbited Vesta and Ceres, and found salts on Ceres that point to salty water.' },
      gave: { ar: 'أثبتت إن الموتور الأيوني يقدر ياخد مركبة لكذا مكان في رحلة واحدة.', en: 'It proved ion propulsion can take one spacecraft to several destinations.' } },
    { id: 'psyche', name: 'Psyche', year: 2023, ended: false, src: ['psyche'],
      found: { ar: 'مركبة ناسا الجديدة رايحة لكويكب معدني بموتور كهربا شمسي، وهتوصله في يوليو ٢٠٢٩.', en: 'NASA’s new spacecraft is heading to a metal-rich asteroid with solar electric propulsion, arriving in July 2029.' },
      gave: { ar: 'ممكن تساعدنا نفهم إزاي قلب الكواكب زي الأرض اتكوّن.', en: 'It could help us understand how the cores of planets like Earth formed.' } },
  ],

  finalQuiz: [
    { s: { ar: 'Pioneer 10 كانت بتجيب كهربا منين بعيد عن الشمس؟', en: 'Where did Pioneer 10 get power so far from the Sun?' },
      options: [
        { t: { ar: 'ألواح شمسية كبيرة', en: 'Big solar panels' } },
        { t: { ar: 'مولدات نووية بتحوّل الحرارة لكهربا', en: 'Nuclear generators that turn heat into electricity' }, ok: true },
        { t: { ar: 'بطاريات اتشحنت على الأرض', en: 'Batteries charged on Earth' } },
      ],
      why: { ar: 'بعيد عن الشمس النور ضعيف جدًا، فـ Pioneer 10 استخدمت مولدات نووية صغيرة.', en: 'Far from the Sun the light is too weak, so Pioneer 10 used small nuclear generators.' } },
    { s: { ar: 'NEAR Shoemaker عملت إيه لأول مرة في التاريخ؟', en: 'What did NEAR Shoemaker do for the first time ever?' },
      options: [
        { t: { ar: 'زارت المشتري', en: 'Visited Jupiter' } },
        { t: { ar: 'رجعت بعينات للأرض', en: 'Brought samples to Earth' } },
        { t: { ar: 'لفّت حوالين كويكب ونزلت عليه', en: 'Orbited an asteroid and landed on it' }, ok: true },
      ],
      why: { ar: 'سنة ٢٠٠٠ لفّت حوالين Eros، وسنة ٢٠٠١ نزلت عليه مع إنها ماكانتش متصممة تنزل.', en: 'It orbited Eros in 2000 and landed on it in 2001, even though it was not designed to land.' } },
    { s: { ar: 'البقع اللي بتلمع على Ceres طلعت إيه؟', en: 'What were the shining spots on Ceres?' },
      options: [
        { t: { ar: 'أملاح، أغلبها كربونات صوديوم', en: 'Salts, mostly sodium carbonate' }, ok: true },
        { t: { ar: 'أنوار مدينة', en: 'City lights' } },
        { t: { ar: 'تلج بيلمع بس', en: 'Just shiny ice' } },
      ],
      why: { ar: 'Dawn حلّلت النور اللي جاي منها ولقت أملاح، ودي علامة إن كان فيه مية مالحة تحت السطح.', en: 'Dawn analysed their light and found salts, a sign of salty water beneath the surface.' } },
    { s: { ar: 'ليه Dawn سكتت؟', en: 'Why did Dawn go silent?' },
      options: [
        { t: { ar: 'خبطت في Ceres', en: 'It crashed into Ceres' } },
        { t: { ar: 'خلص الوقود اللي بيوجّه الإريال للأرض', en: 'It ran out of the fuel that pointed its antenna at Earth' }, ok: true },
        { t: { ar: 'ناسا نسيتها', en: 'NASA forgot about it' } },
      ],
      why: { ar: 'من غير الوقود ده Dawn ماعرفتش توجّه الإريال للأرض ولا الألواح للشمس، بس لسه بتلف حوالين Ceres.', en: 'Without that fuel Dawn could not aim its antenna at Earth or its panels at the Sun, but it still circles Ceres.' } },
    { s: { ar: 'إيه المهمة اللي ماشية على خطى Dawn دلوقتي؟', en: 'Which mission is following in Dawn’s footsteps today?' },
      options: [
        { t: { ar: 'Psyche، رايحة لكويكب معدني بموتور كهربا شمسي', en: 'Psyche, heading to a metal asteroid with solar electric propulsion' }, ok: true },
        { t: { ar: 'Pioneer 10', en: 'Pioneer 10' } },
        { t: { ar: 'مفيش، خلاص بطّلنا نروح للكويكبات', en: 'None — we stopped visiting asteroids' } },
      ],
      why: { ar: 'Psyche اتطلقت سنة ٢٠٢٣ بموتور شبه موتور Dawn، وهتوصل في يوليو ٢٠٢٩.', en: 'Psyche launched in 2023 with engines like Dawn’s and arrives in July 2029.' } },
  ],

  strings: {
    loading: { ar: 'بنضبط الإريال على الفضاء البعيد…', en: 'Tuning the antenna to deep space…' },
    silentA: { ar: 'Pioneer 10 ساكتة بقالها', en: 'Pioneer 10 has been silent for' },
    warpDesc: { ar: 'انزل علطول جنب المركبات وصحّيها', en: 'Fly straight to the spacecraft and wake them' },
    marsTime: { ar: 'الفضاء البعيد', en: 'Deep space' },
    guideHello: { ar: 'أهلًا يا مستكشف! أنا SOL، والنهارده رايحين أبعد من أي كوكب.', en: 'Hi, explorer! I’m SOL, and today we go farther than any planet.' },
    guideChoose: { ar: 'فيه تلات مركبات ساكتة في الفضاء البعيد. اختار واحدة وأنا أطيّرك لحد عندها.', en: 'Three spacecraft are silent in deep space. Pick one and I’ll fly you right to it.' },
    guideHint: { ar: 'لفّ الخريطة، أو دوس على علامة أو اسم.', en: 'Spin the map, or tap a pin or a name.' },
    guide_pioneer10: { ar: 'Pioneer 10: أول مركبة تزور المشتري، ولسه طايرة برّه المجموعة الشمسية.', en: 'Pioneer 10: the first spacecraft to visit Jupiter, still flying out of the solar system.' },
    guide_near: { ar: 'NEAR Shoemaker: أول مركبة تنزل على كويكب، سنة ٢٠٠١.', en: 'NEAR Shoemaker: the first spacecraft to land on an asteroid, in 2001.' },
    guide_dawn: { ar: 'Dawn: أول مركبة تلف حوالين كوكب قزم، ولسه بتلف حوالين Ceres.', en: 'Dawn: the first spacecraft to orbit a dwarf planet, still circling Ceres.' },
    holdHint: { ar: 'اضغط كمّل على Power Pulse عشان تشحن البدلة وتصحّي المركبة', en: 'Press and hold Power Pulse to charge your suit and wake the spacecraft' },
    dragHint: { ar: 'اسحب الشاشة عشان تلف المركبة', en: 'Drag the screen to turn the spacecraft' },
    navLabel: { ar: 'اختار مركبة', en: 'Choose a spacecraft' },
    credit: { ar: 'Pioneer 10 وNEAR وDawn: نماذج مبسطة عملها الفريق', en: 'Pioneer 10, NEAR and Dawn: simplified team-made models' },
    creditHome: { ar: 'الخريطة مش بمقياس رسم حقيقي، والكواكب والسما مرسومين بالكود', en: 'The map is not to scale; the planets and sky are drawn in code' },
    myLife: { ar: 'حياتي في الفضاء', en: 'My Life in Space' },
    endA: { ar: 'عملتها! صحّيت Pioneer 10 وNEAR وDawn. المهمات بتخلص… بس آثارها بتفضل.', en: 'You did it! You woke Pioneer 10, NEAR and Dawn. Missions end… but their footprints remain.' },
    endB: { ar: 'والرحلة مكملة: مركبة Psyche في الطريق لكويكب معدني دلوقتي.', en: 'And the journey continues: the Psyche spacecraft is on its way to a metal asteroid right now.' },
    certTitle: { ar: 'شهادة مستكشف الفضاء البعيد', en: 'Deep Space Explorer Certificate' },
    certLine: { ar: 'صحّى Pioneer 10 وNEAR Shoemaker وDawn، واتعلم إن المهمة ممكن تخلص… بس أثرها بيفضل.', en: 'woke Pioneer 10, NEAR Shoemaker and Dawn, and learned that a mission may end, but its footprint remains.' },
    jNow1: { ar: 'صحّي التلات مركبات', en: 'Wake the three spacecraft' },
    j2: { ar: 'صحّيت Pioneer 10', en: 'Woke Pioneer 10' },
    j3: { ar: 'صحّيت NEAR', en: 'Woke NEAR' },
    j4: { ar: 'صحّيت Dawn', en: 'Woke Dawn' },
    youBody: { ar: 'كل مهمة سلّمت اللي اتعلمته للي بعدها: من أول عبور لحزام الكويكبات، لأول نزول على كويكب، لأول موتور أيوني بيلف حوالين عالمين', en: 'Each mission handed what it learned to the next: from the first trip through the asteroid belt, to the first asteroid landing, to ion engines orbiting two worlds' },
    scoreAll: { ar: 'ممتاز! فهمت إزاي كل مهمة بنت على اللي قبلها، وده بالظبط تفكير مهندسين ناسا.', en: 'Excellent! You understand how each mission built on the one before — that’s exactly how NASA engineers think.' },
    compareNote: { ar: 'المصادر كلها في «ⓘ ← المصادر».', en: 'Sources are in “ⓘ → Sources”.' },
    lastImgAlt: { ar: 'صورة حقيقية من ناسا', en: 'A real NASA picture' },
    lifeAria: { ar: '{p} مقابل {a}', en: '{p} compared with {a}' },
    scLaunch: { ar: 'اتطلقت', en: 'Launched' },
    scWhere: { ar: 'فين دلوقتي', en: 'Where now' },
    scFirst: { ar: 'أهم إنجاز', en: 'Biggest first' },
    scLast: { ar: 'آخر اتصال', en: 'Last contact' },
  },
};
