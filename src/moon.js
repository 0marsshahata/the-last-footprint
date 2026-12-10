// AI disclosure (NASA Space Apps SI rules): written by Team 3M with AI coding assistance from Claude (Anthropic).
// The Moon: three machines people left behind, from the robot that went first to the last human footprint.
// Lines marked "fact" are checked against the NASA page in `src`; lines marked "fiction" are the machine talking (Story).

export const MOON = {
  id: 'moon',
  // Apollo 17 lifted off the Moon on 14 Dec 1972 (NASA): the last time anyone stood there
  silentSince: Date.UTC(1972, 11, 14, 22, 54),
  sources: {
    s3Nasa: ['NASA Science — Surveyor 3 (bounced twice, last contact 4 May 1967)', 'https://science.nasa.gov/mission/surveyor-3'],
    s3Pics: ['NASA NTRS — Surveyor 3 preliminary science results (6,315 pictures)', 'https://ntrs.nasa.gov/citations/19690074497'],
    s3Visit: ['NASA Science — Footpads and footprints: humans and machine meet on the Moon', 'https://science.nasa.gov/earth/moon/footpads-and-footprints-humans-and-machine-meet-on-the-moon/'],
    s3Apollo12: ['NASA — Lunar encore leads to first precision extraterrestrial landing (Apollo 12)', 'https://www.nasa.gov/humans-in-space/lunar-encore-leads-to-first-precision-extraterrestrial-landing'],
    a11Overview: ['NASA — Apollo 11 Mission Overview', 'https://www.nasa.gov/missions/apollo/apollo-11-mission-overview/'],
    a11Laser: ['NASA JPL — The Apollo experiment that keeps on giving (laser reflectors)', 'https://www.jpl.nasa.gov/news/the-apollo-experiment-that-keeps-on-giving/'],
    a11Lro: ['NASA/GSFC/ASU — LRO: High Noon at Tranquility Base', 'https://www.lroc.asu.edu/images/65'],
    artemis2: ['NASA — NASA welcomes record-setting Artemis II Moonfarers back to Earth (10 Apr 2026)', 'https://www.nasa.gov/news-release/nasa-welcomes-record-setting-artemis-ii-moonfarers-back-to-earth/'],
  },

  sites: [
    { id: 'surveyor3', lat: -3.02, lon: -23.42, name: 'Surveyor 3', place: 'Oceanus Procellarum', year: 1967 },
    { id: 'eagle', lat: 0.69, lon: 23.43, name: 'Eagle', place: 'Tranquility Base', year: 1969 },
    { id: 'lrv', lat: 20.19, lon: 30.77, name: 'LRV', place: 'Taurus-Littrow', year: 1972 },
  ],
  active: [],

  rovers: [
    {
      id: 'surveyor3', name: 'Surveyor 3', mission: 'Surveyor 3', site: 'Oceanus Procellarum', coords: '3.02°S 23.42°W',
      status_ar: 'ساكت من ٤ مايو ١٩٦٧', status_en: 'Silent since 4 May 1967', voice: { pitch: 1.15, speed: 1.05 },
      source: 'https://science.nasa.gov/mission/surveyor-3',
      stats: [
        { ar_label: 'نزل على القمر', ar: '٢٠ أبريل ١٩٦٧', en_label: 'Landed on the Moon', en: '20 Apr 1967' },
        { ar_label: 'الصور اللي بعتها', ar: '٦٬٣١٥ صورة', en_label: 'Pictures sent home', en: '6,315' },
        { ar_label: 'آخر اتصال', ar: '٤ مايو ١٩٦٧', en_label: 'Last contact', en: '4 May 1967' },
        { ar_label: 'زاره رواد فضاء', ar: '٢٠ نوفمبر ١٩٦٩', en_label: 'Visited by astronauts', en: '20 Nov 1969' },
      ],
      lines: [
        { kind: 'fiction', ar: '…هه؟ نور؟ شكرًا إنك صحّيتني! أنا Surveyor 3، روبوت صغير بتلات رجلين. نزلت هنا قبل ما أي إنسان يمشي على القمر.', en: '…Huh? Light? Thank you for waking me! I’m Surveyor 3, a little robot on three legs. I landed here before any human walked on the Moon.' },
        { kind: 'fact', src: ['s3Nasa'], ar: 'يوم ما نزلت، الصخور اللي بتلمع لخبطت الرادار بتاعي، فالموتورات فضلت شغالة ونطّيت على الأرض مرتين: أول نطة كانت حوالي ١٠ متر!', en: 'When I landed, shiny rocks confused my radar, so my engines kept firing and I bounced twice. The first bounce was about 10 metres high!' },
        { kind: 'fact', src: ['nsS3', 's3Nasa'], ar: 'كان معايا جاروف صغير، وكنت أول جهاز يحفر في تربة القمر. الناس كانت خايفة إن المركبات تغرز في التراب، وأنا أثبتّ إنه بيشيل.', en: 'I carried a little scoop, and I was the first machine to dig into the Moon’s soil. People feared spacecraft would sink into the dust; I showed it could hold them up.' },
        { kind: 'fact', src: ['s3Pics'], ar: 'بعت للأرض ٦٬٣١٥ صورة، وبعدين جه الليل على القمر، وألواحي الشمسية ماعادتش لاقية نور، فسكتّ.', en: 'I sent 6,315 pictures to Earth. Then night fell on the Moon, my solar panels found no light, and I went silent.' },
        { kind: 'fact', src: ['s3Visit', 's3Apollo12'], ar: 'بعد سنتين ونص، سنة ١٩٦٩، رائدين من Apollo 12 نزلوا على بعد حوالي ١٦٠ متر مني ومشيوا لحد عندي. ودي المرة الوحيدة اللي بشر زاروا فيها روبوت على عالم تاني!', en: 'Two and a half years later, in 1969, two Apollo 12 astronauts landed about 160 m away and walked over to me. It is the only time humans have visited a robot on another world!' },
        { kind: 'fiction', ar: 'خدوا الكاميرا بتاعتي والجاروف ورجعوهم الأرض عشان العلماء يدرسوهم. أنا فضلت هنا… بس حتة مني رجعت البيت.', en: 'They took my camera and my scoop back to Earth for scientists to study. I stayed here… but a piece of me went home.' },
      ],
    },
    {
      id: 'eagle', name: 'Eagle', mission: 'Apollo 11', site: 'Tranquility Base', coords: '0.69°N 23.43°E',
      status_ar: 'مكانها من ٢٠ يوليو ١٩٦٩', status_en: 'Here since 20 Jul 1969', voice: { pitch: 0.95, speed: 1 },
      source: 'https://www.nasa.gov/missions/apollo/apollo-11-mission-overview/',
      stats: [
        { ar_label: 'هبطت', ar: '٢٠ يوليو ١٩٦٩', en_label: 'Landed', en: '20 Jul 1969' },
        { ar_label: 'الرواد على السطح', ar: 'Armstrong وAldrin', en_label: 'On the surface', en: 'Armstrong & Aldrin' },
        { ar_label: 'المشي برّه', ar: 'أكتر من ساعتين ونص', en_label: 'Moonwalk', en: 'over 2.5 hours' },
        { ar_label: 'قعدوا على القمر', ar: '٢١ ساعة و٣٦ دقيقة', en_label: 'Time on the Moon', en: '21 h 36 min' },
      ],
      lines: [
        { kind: 'fiction', ar: '…أهلًا! أنا النص التحتاني من Eagle، المركبة اللي نزّلت أول بشر على القمر. النص الفوقاني طار ورجع، وأنا فضلت هنا.', en: '…Hello! I’m the lower half of Eagle, the lander that brought the first humans to the Moon. My top half flew back up; I stayed here.' },
        { kind: 'fact', src: ['a11Overview'], ar: 'نزلنا في بحر الهدوء يوم ٢٠ يوليو ١٩٦٩، وArmstrong كان بيسوق جزء من الهبوط بإيده. Michael Collins فضل يلف حوالين القمر في Columbia.', en: 'We landed in the Sea of Tranquility on 20 July 1969, with Armstrong flying part of the landing by hand. Michael Collins stayed in orbit in Columbia.' },
        { kind: 'fact', src: ['a11Overview'], ar: 'Neil Armstrong نزل على السلم بتاعي وبقى أول إنسان يمشي على القمر، وبعده بحوالي ٢٠ دقيقة نزل Buzz Aldrin.', en: 'Neil Armstrong climbed down my ladder and became the first person to walk on the Moon. Buzz Aldrin followed about 20 minutes later.' },
        { kind: 'fact', src: ['a11Overview', 'apollo11Home'], ar: 'على رجلي فيه لوحة عليها إمضة الرواد التلاتة ورئيس أمريكا. والنص الفوقاني استخدمني كمنصة إطلاق عشان يطير ويرجع لـ Columbia.', en: 'On my leg there is a plaque signed by the three astronauts and the US President. My top half used me as a launch pad to fly back to Columbia.' },
        { kind: 'fact', src: ['a11Laser', 'a11Lro'], ar: 'جنبي سابوا مراية خاصة بتعكس الليزر. العلماء لحد النهارده بيبعتوا ليزر من الأرض ويقيسوا بالظبط المسافة لحد القمر!', en: 'Next to me they left a special mirror that reflects lasers. Scientists still fire lasers at it from Earth to measure exactly how far away the Moon is!' },
        { kind: 'fiction', ar: 'من هنا بشوف الأرض زرقا ومتعلقة في السما. كل ما الليزر يوصل للمراية بحس إن حد لسه فاكرنا.', en: 'From here I can see Earth hanging blue in the sky. Every time a laser reaches the mirror, I feel someone still remembers us.' },
      ],
    },
    {
      id: 'lrv', name: 'LRV', mission: 'Apollo 17', site: 'Taurus-Littrow', coords: '20.19°N 30.77°E',
      status_ar: 'مركونة من ١٤ ديسمبر ١٩٧٢', status_en: 'Parked since 14 Dec 1972', voice: { pitch: 1.05, speed: 1.05 },
      source: 'https://nssdc.gsfc.nasa.gov/planetary/lunar/apollo_lrv.html',
      stats: [
        { ar_label: 'المهمة', ar: 'Apollo 17', en_label: 'Mission', en: 'Apollo 17' },
        { ar_label: 'مشيت', ar: '٣٥٫٩ كم', en_label: 'Distance driven', en: '35.9 km' },
        { ar_label: 'المشي برّه', ar: 'حوالي ٢٢ ساعة', en_label: 'Moonwalks', en: 'about 22 hours' },
        { ar_label: 'آخر رحلة', ar: '١٤ ديسمبر ١٩٧٢', en_label: 'Last crew left', en: '14 Dec 1972' },
      ],
      lines: [
        { kind: 'fiction', ar: '…برررم! أنا عربية القمر، اسمي LRV. أنا آخر عربية ساقها إنسان على القمر، ولسه مركونة مكاني.', en: '…Vroom! I’m the Lunar Roving Vehicle, the LRV. I’m the last car a human ever drove on the Moon, and I’m still parked right here.' },
        { kind: 'fact', src: ['a17Land'], ar: 'Gene Cernan وJack Schmitt نزلوا في وادي Taurus-Littrow يوم ١١ ديسمبر ١٩٧٢، وRon Evans فضل يلف حوالين القمر.', en: 'Gene Cernan and Jack Schmitt landed in the Taurus-Littrow valley on 11 December 1972, while Ron Evans stayed in orbit.' },
        { kind: 'fact', src: ['lrvNssdc', 'a17Land'], ar: 'في تلات خرجات، حوالي ٢٢ ساعة، سقت بيهم ٣٥٫٩ كم بين الجبال والصخور، أطول مسافة لأي عربية قمر في Apollo.', en: 'In three moonwalks, about 22 hours in all, I carried them 35.9 km between mountains and boulders, the farthest of any Apollo rover.' },
        { kind: 'fact', src: ['a17Land', 'a17Home'], ar: 'رجعوا الأرض ومعاهم حوالي ١١٥ كيلو صخور وتراب، وقعدوا على القمر ٧٥ ساعة، وده كان رقم قياسي.', en: 'They took about 115 kg of rock and soil home, after 75 hours on the Moon, a record at the time.' },
        { kind: 'fact', src: ['a17Mission', 'a17Land'], ar: 'يوم ١٤ ديسمبر ١٩٧٢، Cernan كان آخر إنسان يسيب أثر رجله على القمر. قبل ما يطلع قال إنهم ماشيين بسلام وأمل للبشر كلهم.', en: 'On 14 December 1972, Cernan was the last person to leave footprints on the Moon. Before climbing aboard he said they were leaving with peace and hope for all mankind.' },
        { kind: 'fact', src: ['lroApod', 'moonWeather'], ar: 'سنة ٢٠١١ مركبة ناسا LRO صوّرتني من فوق، وكانت آثار عجلي لسه باينة. على القمر مفيش رياح ولا مطر يمسحوها.', en: 'In 2011 NASA’s LRO photographed me from above, and my wheel tracks were still visible. There is no wind or rain on the Moon to erase them.' },
      ],
    },
  ],

  // "My life on the Moon": two bars with the same unit
  timelines: {
    surveyor3: {
      planned: 14, actual: 945, unit: { ar: 'يوم', en: 'days' },
      labels: { planned: { ar: 'اشتغل', en: 'Worked' }, actual: { ar: 'استنى لحد ما الرواد زاروه', en: 'Waited until astronauts came' }, stop: { ar: 'سكت', en: 'Went silent' } },
      note: { ar: 'اشتغل حوالي أسبوعين، واستنى في السكوت سنتين ونص لحد ما Apollo 12 وصلت.', en: 'It worked for about two weeks, then waited in silence for two and a half years until Apollo 12 arrived.' },
      items: [
        { date: { ar: '١٧ أبريل ١٩٦٧', en: '17 Apr 1967' }, t: { ar: 'اتطلق من فلوريدا', en: 'Launched from Florida' } },
        { date: { ar: '٢٠ أبريل ١٩٦٧', en: '20 Apr 1967' }, t: { ar: 'نزل على القمر بعد ما نطّ مرتين', en: 'Landed on the Moon after bouncing twice' } },
        { date: { ar: 'أبريل ١٩٦٧', en: 'Apr 1967' }, t: { ar: 'حفر خنادق صغيرة في التربة بالجاروف', en: 'Dug small trenches in the soil with its scoop' } },
        { date: { ar: '٤ مايو ١٩٦٧', en: '4 May 1967' }, t: { ar: 'آخر اتصال، بعد ما الليل بدأ', en: 'Last contact, after night began' }, end: true },
        { date: { ar: '٢٠ نوفمبر ١٩٦٩', en: '20 Nov 1969' }, t: { ar: 'Conrad وBean من Apollo 12 زاروه', en: 'Conrad and Bean of Apollo 12 visited it' } },
      ],
    },
    eagle: {
      planned: 2.5, actual: 21.6, unit: { ar: 'ساعة', en: 'hours' },
      labels: { planned: { ar: 'المشي برّه', en: 'Moonwalk' }, actual: { ar: 'القعدة كلها على القمر', en: 'Whole stay on the Moon' }, stop: { ar: 'رجعوا جوه', en: 'Back inside' } },
      note: { ar: 'المشي برّه كان ساعتين ونص بس، والباقي قضّوه جوه Eagle بيرتاحوا ويجهزوا للرجوع.', en: 'The moonwalk was only about two and a half hours; they spent the rest inside Eagle resting and preparing to leave.' },
      items: [
        { date: { ar: '١٦ يوليو ١٩٦٩', en: '16 Jul 1969' }, t: { ar: 'Apollo 11 اتطلقت', en: 'Apollo 11 launched' } },
        { date: { ar: '٢٠ يوليو ١٩٦٩', en: '20 Jul 1969' }, t: { ar: '«Eagle هبطت» في بحر الهدوء', en: '“The Eagle has landed” in the Sea of Tranquility' } },
        { date: { ar: '٢١ يوليو ١٩٦٩', en: '21 Jul 1969' }, t: { ar: 'Armstrong ثم Aldrin مشيوا على القمر', en: 'Armstrong, then Aldrin, walked on the Moon' } },
        { date: { ar: '٢١ يوليو ١٩٦٩', en: '21 Jul 1969' }, t: { ar: 'النص الفوقاني طار، والنص التحتاني فضل هنا', en: 'The top half flew off; the bottom half stayed' }, end: true },
      ],
    },
    lrv: {
      planned: 22, actual: 75, unit: { ar: 'ساعة', en: 'hours' },
      labels: { planned: { ar: 'خرجات بالعربية', en: 'Moonwalks' }, actual: { ar: 'القعدة كلها على القمر', en: 'Whole stay on the Moon' }, stop: { ar: 'آخر خرجة', en: 'Last moonwalk' } },
      note: { ar: 'قعدوا ٧٥ ساعة، منهم حوالي ٢٢ ساعة برّه بيسوقوا ويجمعوا صخور.', en: 'They stayed 75 hours, about 22 of them outside driving and collecting rocks.' },
      items: [
        { date: { ar: '١١ ديسمبر ١٩٧٢', en: '11 Dec 1972' }, t: { ar: 'Apollo 17 نزلت في Taurus-Littrow', en: 'Apollo 17 landed at Taurus-Littrow' } },
        { date: { ar: '١١–١٣ ديسمبر', en: '11–13 Dec' }, t: { ar: 'تلات خرجات بالعربية: ٣٥٫٩ كم', en: 'Three drives: 35.9 km' } },
        { date: { ar: '١٤ ديسمبر ١٩٧٢', en: '14 Dec 1972' }, t: { ar: 'آخر أثر رجل، والعربية اتركنت', en: 'The last footprint; the rover is parked' }, end: true },
        { date: { ar: '٢٠١١', en: '2011' }, t: { ar: 'LRO صوّرت العربية وآثار عجلها', en: 'LRO photographed the rover and its tracks' } },
      ],
    },
  },

  cards: {
    surveyor3: [
      { k: 'scoop', title: { ar: 'أول جاروف على القمر', en: 'The first scoop on the Moon' }, src: ['nsS3', 's3Nasa'], body: { ar: 'Surveyor 3 كان أول مهمة معاها جاروف يحفر في التربة. الحفر أثبت إن أرض القمر تشيل وزن مركبة، وده كان مهم جدًا قبل ما يبعتوا بشر.', en: 'Surveyor 3 was the first mission with a scoop to dig the soil. Digging showed the ground could carry a spacecraft’s weight, which mattered before sending people.' } },
      { k: 'visit', title: { ar: 'روبوت استقبل ضيوف', en: 'A robot that got visitors' }, src: ['s3Visit', 's3Apollo12'], body: { ar: 'Apollo 12 جرّبت أول هبوط دقيق على عالم تاني ونزلت جنبه بالظبط. الرواد فكّوا الكاميرا والجاروف ورجعوهم، والعلما درسوا إيه اللي القمر عمله فيهم في سنتين ونص.', en: 'Apollo 12 tried the first precision landing on another world and set down right beside it. The astronauts brought back its camera and scoop so scientists could study what two and a half years on the Moon had done to them.' } },
    ],
    eagle: [
      { k: 'first', title: { ar: 'أول خطوة', en: 'The first step' }, src: ['a11Overview'], body: { ar: 'يوم ٢٠ يوليو ١٩٦٩ Eagle نزلت في بحر الهدوء، وArmstrong وAldrin قعدوا على القمر ٢١ ساعة و٣٦ دقيقة.', en: 'On 20 July 1969 Eagle landed in the Sea of Tranquility, and Armstrong and Aldrin spent 21 hours 36 minutes on the Moon.' } },
      { k: 'laser', title: { ar: 'مراية لسه شغالة', en: 'A mirror that still works' }, src: ['a11Laser', 'a11Lro'], body: { ar: 'مراية الليزر اللي سابوها جنب Eagle هي التجربة الوحيدة من Apollo 11 اللي لسه بتستخدم. وبيها العلما لسه بيقيسوا المسافة للقمر بدقة كبيرة.', en: 'The laser mirror left beside Eagle is the Apollo 11 experiment still in use today. With it, scientists keep measuring the distance to the Moon very precisely.' } },
    ],
    lrv: [
      { k: 'drive', title: { ar: 'أبعد مشوار', en: 'The longest drive' }, src: ['lrvNssdc'], body: { ar: 'عربيات القمر التلاتة اشتغلوا مع Apollo 15 و16 و17. عربية Apollo 17 هي اللي مشيت أكتر: ٣٥٫٩ كم.', en: 'Three lunar rovers drove on Apollo 15, 16 and 17. The Apollo 17 rover went farthest: 35.9 km.' } },
      { k: 'tracks', title: { ar: 'آثار لسه باينة', en: 'Tracks still visible' }, src: ['lroApod', 'moonWeather'], body: { ar: 'سنة ٢٠١١ مركبة LRO صوّرت المكان من ارتفاع حوالي ٢٢ كم: المركبة والعربية وخطوط العجل ومشي الرواد. على القمر مفيش رياح ولا مطر، فالأثر بيفضل سنين طويلة جدًا.', en: 'In 2011 LRO imaged the site from about 22 km up: the lander, the rover, the wheel tracks and the astronauts’ paths. With no wind or rain on the Moon, tracks last a very long time.' } },
    ],
  },

  last: {
    surveyor3: {
      last: { src: ['s3Apollo12', 's3Nasa'], ar: 'آخر مكان: على حافة فوهة صغيرة في محيط العواصف. آخر اتصال كان ٤ مايو ١٩٦٧، بعد يومين من بداية الليل على القمر.', en: 'My last place: the slope of a shallow crater in the Ocean of Storms. My last contact was on 4 May 1967, two days after night began on the Moon.' },
      now: { src: ['s3Visit'], ar: 'دلوقتي: لسه واقف مكاني على رجليا التلاتة، ومركبة LRO صوّرتني من فوق جنب مكان هبوط Apollo 12.', en: 'Now: I still stand on my three legs, and NASA’s LRO has photographed me from above next to the Apollo 12 landing site.' },
    },
    eagle: {
      last: { src: ['a11Overview', 'apollo11Home'], ar: 'آخر لحظة: يوم ٢١ يوليو ١٩٦٩ موتور النص الفوقاني اشتغل وطار من فوقي ورجع للرواد Columbia.', en: 'My last moment: on 21 July 1969 my top half fired its engine, lifted off from me and flew back to Columbia.' },
      now: { src: ['a11Lro', 'a11Laser'], ar: 'دلوقتي: واقفة في Tranquility Base، وLRO صوّرت المكان وآثار مشي الرواد حواليا، ومراية الليزر جنبي لسه شغالة.', en: 'Now: I stand at Tranquility Base. LRO has imaged the site and the astronauts’ paths around me, and the laser mirror beside me still works.' },
    },
    lrv: {
      last: { src: ['a17Home', 'lroApod'], ar: 'آخر مكان: Cernan ركنني على بعد حوالي ١٥٨ متر من المركبة عشان الكاميرا بتاعتي تصوّر الطلوع.', en: 'My last place: Cernan parked me about 158 m from the lander so my camera could film the liftoff.' },
      now: { src: ['lroApod', 'artemis2'], ar: 'دلوقتي: لسه مركونة هناك، وصور LRO بتبيّني أنا وآثار عجلي. ومن ١٩٧٢ محدش نزل على القمر تاني.', en: 'Now: I’m still parked there, and LRO images show me and my wheel tracks. Nobody has landed on the Moon since 1972.' },
    },
  },

  compare: {
    rovers: ['surveyor3', 'eagle', 'lrv'],
    names: ['Surveyor 3', 'Eagle', 'LRV'],
    rows: [
      { k: 'mcWhen', v: [{ ar: '٢٠ أبريل ١٩٦٧', en: '20 Apr 1967' }, { ar: '٢٠ يوليو ١٩٦٩', en: '20 Jul 1969' }, { ar: '١١ ديسمبر ١٩٧٢', en: '11 Dec 1972' }] },
      { k: 'mcWho', v: [{ ar: 'روبوت لوحده', en: 'A robot alone' }, { ar: 'Armstrong وAldrin', en: 'Armstrong & Aldrin' }, { ar: 'Cernan وSchmitt', en: 'Cernan & Schmitt' }] },
      { k: 'cSite', v: [{ ar: 'Oceanus Procellarum', en: 'Oceanus Procellarum' }, { ar: 'بحر الهدوء', en: 'Sea of Tranquility' }, { ar: 'وادي Taurus-Littrow', en: 'Taurus-Littrow valley' }] },
      { k: 'mcDid', v: [{ ar: 'أول حفر في تربة القمر', en: 'First digging in lunar soil' }, { ar: 'أول بشر على القمر', en: 'First humans on the Moon' }, { ar: 'أبعد مشوار بعربية: ٣٥٫٩ كم', en: 'Longest drive: 35.9 km' }] },
      { k: 'cPower', v: [{ ar: 'ألواح شمسية', en: 'Solar panels' }, { ar: 'بطاريات', en: 'Batteries' }, { ar: 'بطاريات', en: 'Batteries' }] },
      { k: 'mcNow', v: [{ ar: 'واقف مكانه', en: 'Still standing there' }, { ar: 'النص التحتاني مكانه', en: 'Lower half still there' }, { ar: 'مركونة مكانها', en: 'Still parked' }] },
    ],
  },

  legacy: [
    { id: 'surveyor3', name: 'Surveyor 3', year: 1967, ended: true, src: ['s3Nasa', 'nsS3'],
      found: { ar: 'حفر في تربة القمر لأول مرة وأثبت إنها بتشيل وزن مركبة.', en: 'It dug the Moon’s soil for the first time and showed it could carry a spacecraft.' },
      gave: { ar: 'الثقة إن مركبة فيها بشر تقدر تنزل بأمان.', en: 'The confidence that a crewed lander could touch down safely.' } },
    { id: 'eagle', name: 'Apollo 11', year: 1969, ended: true, src: ['a11Overview', 'a11Laser'],
      found: { ar: 'أول بشر على القمر، ورجعوا بأول عينات صخور، وسابوا مراية ليزر لسه بتشتغل.', en: 'The first humans on the Moon brought back the first rock samples and left a laser mirror that still works.' },
      gave: { ar: 'إثبات إن البشر يقدروا يوصلوا ويرجعوا، فالرحلات اللي بعدها راحت أماكن أصعب وقعدت أكتر.', en: 'Proof that people could get there and back, so later crews went to harder places and stayed longer.' } },
    { id: 'lrv', name: 'Apollo 17', year: 1972, ended: true, src: ['a17Land', 'lrvNssdc', 'a17Mission'],
      found: { ar: 'عربية القمر وصّلت الرواد ٣٥٫٩ كم، ورجعوا بحوالي ١١٥ كيلو صخور من وادي بين الجبال.', en: 'The rover carried the crew 35.9 km, and they brought back about 115 kg of rock from a mountain valley.' },
      gave: { ar: 'آخر أثر رجل على القمر، وصخور العلما لسه بيدرسوها لحد النهارده.', en: 'The last footprint on the Moon, and rocks scientists still study today.' } },
    { id: 'lro', name: 'LRO', year: 2009, ended: false, src: ['lroApod', 'a11Lro'],
      found: { ar: 'مركبة ناسا اللي بتلف حوالين القمر صوّرت أماكن Apollo، والآثار لسه باينة.', en: 'NASA’s orbiter photographed the Apollo sites, with the tracks still visible.' },
      gave: { ar: 'خرايط دقيقة للقمر بتساعد تختار أماكن الهبوط الجاية.', en: 'Detailed maps of the Moon that help choose future landing sites.' } },
    { id: 'artemis', name: 'Artemis II', year: 2026, ended: true, src: ['artemis2'],
      found: { ar: 'في أبريل ٢٠٢٦، أربع رواد لفّوا حوالين القمر ورجعوا الأرض، أول رحلة بشر للقمر من ١٩٧٢.', en: 'In April 2026 four astronauts flew around the Moon and came home, the first crewed trip to the Moon since 1972.' },
      gave: { ar: 'الخطوة الجاية: إن البشر ينزلوا على القمر تاني ويسيبوا آثار جديدة.', en: 'The next step: people landing on the Moon again and leaving new footprints.' } },
  ],

  finalQuiz: [
    { s: { ar: 'إيه أهم حاجة Surveyor 3 عملها قبل ما البشر ينزلوا؟', en: 'What important thing did Surveyor 3 do before people landed?' },
      options: [
        { t: { ar: 'حفر في تربة القمر وأثبت إنها بتشيل وزن مركبة', en: 'Dug the Moon’s soil and showed it could hold a spacecraft' }, ok: true },
        { t: { ar: 'لقى مية في بحر الهدوء', en: 'Found water in the Sea of Tranquility' } },
        { t: { ar: 'رجّع رواد الفضاء للأرض', en: 'Brought astronauts back to Earth' } },
      ],
      why: { ar: 'Surveyor 3 كان أول واحد معاه جاروف، وتجاربه ساعدت تتأكد إن المركبات مش هتغرز في التراب.', en: 'Surveyor 3 carried the first scoop, and its tests helped make sure landers would not sink into the dust.' } },
    { s: { ar: 'إيه الحاجة اللي Apollo 11 سابتها ولسه العلما بيستخدموها؟', en: 'What did Apollo 11 leave that scientists still use?' },
      options: [
        { t: { ar: 'عربية بتمشي لوحدها', en: 'A self-driving car' } },
        { t: { ar: 'مراية بتعكس الليزر لقياس المسافة للقمر', en: 'A mirror that reflects lasers to measure the distance to the Moon' }, ok: true },
        { t: { ar: 'تليسكوب بيصوّر النجوم', en: 'A telescope photographing stars' } },
      ],
      why: { ar: 'العلما بيبعتوا ليزر من الأرض للمراية ويحسبوا الوقت اللي بياخده يرجع، فيعرفوا المسافة بدقة كبيرة.', en: 'Scientists fire a laser at the mirror and time how long it takes to come back, which gives the distance very precisely.' } },
    { s: { ar: 'ليه آثار عجل عربية Apollo 17 لسه باينة؟', en: 'Why can we still see the Apollo 17 rover’s tracks?' },
      options: [
        { t: { ar: 'ناسا بتعيد رسمها', en: 'NASA redraws them' } },
        { t: { ar: 'العربية لسه بتتحرك', en: 'The rover still moves' } },
        { t: { ar: 'مفيش رياح ولا مطر على القمر يمسحوها', en: 'There is no wind or rain on the Moon to erase them' }, ok: true },
      ],
      why: { ar: 'القمر تقريبًا ملوش هوا، فمفيش طقس يمسح الأثر. صور LRO سنة ٢٠١١ لسه كانت بتبيّنها.', en: 'The Moon has almost no air, so there is no weather to wipe tracks away. LRO images from 2011 still show them.' } },
    { s: { ar: 'إزاي كل مهمة ساعدت اللي بعدها؟', en: 'How did each mission help the next one?' },
      options: [
        { t: { ar: 'الروبوتات اختبرت الأرض، وبعدين البشر نزلوا، وبعدين راحوا أماكن أبعد وقعدوا أكتر', en: 'Robots tested the ground, then people landed, then they went farther and stayed longer' }, ok: true },
        { t: { ar: 'كل مهمة كانت لوحدها ومالهاش علاقة باللي قبلها', en: 'Each mission was on its own' } },
        { t: { ar: 'كلهم نزلوا في نفس المكان', en: 'They all landed in the same spot' } },
      ],
      why: { ar: 'زي المريخ: كل خطوة بتبني على اللي قبلها، من روبوت صغير لحد آخر عربية ساقها إنسان.', en: 'Just like on Mars: each step builds on the last, from a small robot to the last car a human drove.' } },
    { s: { ar: 'إيه اللي حصل سنة ٢٠٢٦؟', en: 'What happened in 2026?' },
      options: [
        { t: { ar: 'رواد نزلوا على القمر', en: 'Astronauts landed on the Moon' } },
        { t: { ar: 'أربع رواد لفّوا حوالين القمر في Artemis II ورجعوا', en: 'Four astronauts flew around the Moon on Artemis II and came back' }, ok: true },
        { t: { ar: 'عربية Apollo 17 رجعت الأرض', en: 'The Apollo 17 rover came back to Earth' } },
      ],
      why: { ar: 'Artemis II كانت أول رحلة بشر للقمر من ١٩٧٢، وهي خطوة على الطريق إن البشر ينزلوا تاني.', en: 'Artemis II was the first crewed trip to the Moon since 1972, a step towards people landing again.' } },
  ],

  strings: {
    loading: { ar: 'بنضبط الإريال على القمر…', en: 'Tuning the antenna to the Moon…' },
    silentA: { ar: 'محدش مشي على القمر من', en: 'No one has walked on the Moon for' },
    warpDesc: { ar: 'انزل علطول جنب الأجهزة وصحّيها', en: 'Drop straight to the machines and wake them' },
    marsTime: { ar: 'الوقت على القمر', en: 'Moon local time' },
    guideHello: { ar: 'أهلًا يا مستكشف! أنا SOL، والنهارده إحنا على القمر.', en: 'Hi, explorer! I’m SOL, and today we are on the Moon.' },
    guideChoose: { ar: 'فيه تلات أجهزة نايمة هنا من أيام Apollo. اختار واحد وأنا أنزّلك جنبه.', en: 'Three machines have been asleep here since the Apollo days. Pick one and I’ll drop you right next to it.' },
    guideHint: { ar: 'لفّ القمر، أو دوس على علامة أو اسم.', en: 'Spin the Moon, or tap a pin or a name.' },
    guide_surveyor3: { ar: 'Surveyor 3: روبوت نزل سنة ١٩٦٧ قبل البشر، وأول واحد يحفر في تربة القمر.', en: 'Surveyor 3: a robot that landed in 1967, before any human, and the first to dig the Moon’s soil.' },
    guide_eagle: { ar: 'Eagle: المركبة اللي نزّلت أول بشر على القمر سنة ١٩٦٩.', en: 'Eagle: the lander that brought the first humans to the Moon in 1969.' },
    guide_lrv: { ar: 'عربية Apollo 17: آخر عربية ساقها إنسان على القمر، سنة ١٩٧٢.', en: 'The Apollo 17 rover: the last car a human drove on the Moon, in 1972.' },
    holdHint: { ar: 'اضغط كمّل على Power Pulse عشان تشحن البدلة وتصحّي الجهاز', en: 'Press and hold Power Pulse to charge your suit and wake the machine' },
    dragHint: { ar: 'اسحب الشاشة عشان تلف الجهاز', en: 'Drag the screen to turn the machine' },
    navLabel: { ar: 'اختار جهاز', en: 'Choose a machine' },
    credit: { ar: 'Surveyor 3 وEagle والعربية: نماذج مبسطة عملها الفريق', en: 'Surveyor 3, Eagle and the LRV: simplified team-made models' },
    creditHome: { ar: 'سطح القمر والسما مرسومين بالكود · مكان الشمس فوق القمر محسوب تقريبيًا من مرحلة القمر', en: 'Moon surface and sky drawn in code · the Sun’s position over the Moon is estimated from today’s lunar phase' },
    myLife: { ar: 'حياتي على القمر', en: 'My Life on the Moon' },
    endA: { ar: 'عملتها! صحّيت Surveyor 3 وEagle والعربية. المهمات بتخلص… بس آثارها بتفضل.', en: 'You did it! You woke Surveyor 3, Eagle and the rover. Missions end… but their footprints remain.' },
    endB: { ar: 'وسنة ٢٠٢٦، أربع رواد رجعوا يلفّوا حوالين القمر في Artemis II. الآثار الجاية جاية!', en: 'And in 2026, four astronauts flew around the Moon again on Artemis II. New footprints are coming!' },
    certTitle: { ar: 'شهادة مستكشف القمر', en: 'Moon Explorer Certificate' },
    certLine: { ar: 'صحّى Surveyor 3 وEagle وعربية Apollo 17، واتعلم إن المهمة ممكن تخلص… بس أثرها بيفضل.', en: 'woke Surveyor 3, Eagle and the Apollo 17 rover, and learned that a mission may end, but its footprint remains.' },
    jNow1: { ar: 'صحّي التلات أجهزة', en: 'Wake the three machines' },
    j2: { ar: 'صحّيت Surveyor 3', en: 'Woke Surveyor 3' },
    j3: { ar: 'صحّيت Eagle', en: 'Woke Eagle' },
    j4: { ar: 'صحّيت العربية', en: 'Woke the rover' },
    youBody: { ar: 'كل مهمة سلّمت اللي اتعلمته للي بعدها: من روبوت بيحفر، لأول خطوة، لآخر عربية، للرحلة الجاية', en: 'Each mission handed what it learned to the next: from a robot that dug, to the first step, to the last rover, to the next journey' },
    scoreAll: { ar: 'ممتاز! فهمت إزاي كل مهمة بنت على اللي قبلها، وده بالظبط تفكير مهندسين ناسا.', en: 'Excellent! You understand how each mission built on the one before — that’s exactly how NASA engineers think.' },
    compareNote: { ar: 'المصادر كلها في «ⓘ ← المصادر».', en: 'Sources are in “ⓘ → Sources”.' },
    lastImgAlt: { ar: 'صورة حقيقية من ناسا لآخر مكان', en: 'A real NASA picture of the last place' },
    mcWhen: { ar: 'نزل', en: 'Landed' },
    mcWho: { ar: 'مين كان معاه', en: 'Who was there' },
    mcDid: { ar: 'أهم إنجاز', en: 'Biggest first' },
    mcNow: { ar: 'دلوقتي', en: 'Now' },
    lifeAria: { ar: '{p} مقابل {a}', en: '{p} compared with {a}' },
  },
};
