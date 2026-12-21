import type { QuizQuestion } from '../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    minAgeBand: '6-9',
    scene: 'cold-highlands',
    question: {
      en: 'You wake up to chilly mist in the Entoto hills (8°C). Which pair keeps you warmest?',
      am: 'በእንጦጦ ቀዝቃዛ ጭጋግ (8°C) ነቁ። የትኛው ጥምረት በደንብ ያሞቅዎታል?',
      om: 'Hurrii qorraa Entootoo (8°C) keessatti dammaqxe. Kamtu baay’ee si ho’isa?',
    },
    options: [
      {
        id: 'a',
        label: { en: 'Coat & warm boots', am: 'ኮት እና ሙቅ ቦት', om: 'Koottii fi bootii ho’aa' },
        isCorrect: true,
        feedback: { en: 'Wonderful choice! Both block the cold air.', am: 'በጣም ጥሩ ምርጫ! ሁለቱም ብርድን ይከላከላሉ።', om: 'Filannoo bareedaa! Lamaanuu qorra ittisu.' },
      },
      {
        id: 'b',
        label: { en: 'T-shirt & sandals', am: 'ቲሸርት እና ሳንዳል', om: 'T-shartii fi saandaalii' },
        isCorrect: false,
        feedback: { en: 'Those are great for hot sunny days, not cold mornings.', am: 'እነዚህ ለሞቃት ፀሐያማ ቀን ናቸው፣ ለብርድ አይሆኑም።', om: 'Kun guyyaa aduu ho’aaf malee ganama qorraaf miti.' },
      },
      {
        id: 'c',
        label: { en: 'Shorts & sunglasses', am: 'ቁምጣ እና መነጽር', om: 'Qumxaa fi manatsarii' },
        isCorrect: false,
        feedback: { en: 'Your legs would feel cold in misty morning air.', am: 'በጭጋጋማ ማለዳ እግርዎ ይበርዳል።', om: 'Hurrii ganamaa keessatti miilli kee qorra.' },
      },
      {
        id: 'd',
        label: { en: 'Sun hat only', am: 'የፀሐይ ባርኔጣ ብቻ', om: 'Kofiyyaa aduu qofa' },
        isCorrect: false,
        feedback: { en: 'A sun hat helps in bright sun, not chilly mist.', am: 'ባርኔጣ ለፀሐይ እንጂ ለጭጋጋማ ብርድ አይሆንም።', om: 'Kofiyyaan aduu qorra hin ittisu.' },
      },
    ],
    explanation: {
      en: 'Closed boots and a thick coat (or traditional Gabi) keep body warmth close during chilly highland mornings.',
      am: 'ቦት ጫማ እና ወፍራም ኮት (ወይም ጋቢ) በቀዝቃዛ ማለዳ ሙቀትን በሰውነት አጠገብ ያቆያሉ።',
      om: 'Bootiin fi koottiin furdaan (ykn gaabiin) ganama qorraa ho’a qaamaa eegu.',
    },
  },
  {
    id: 'q2',
    minAgeBand: '6-9',
    scene: 'rainy-kiremt',
    question: {
      en: 'Dark Kiremt clouds start pouring rain over the street. What should you carry?',
      am: 'ጥቁር የክረምት ደመና ዝናብ ጀመረ። ምን መያዝ አለብዎት?',
      om: 'Duumessi Gannaa gurraachi roobuu eegale. Maal qabachuu qabda?',
    },
    options: [
      {
        id: 'a',
        label: { en: 'Sunglasses', am: 'የፀሐይ መነጽር', om: 'Manatsarii aduu' },
        isCorrect: false,
        feedback: { en: 'Sunglasses darken cloudy rainy days even more.', am: 'በደመናማ ቀን መነጽር ማየትን ያጨልማል።', om: 'Guyyaa duumessaa manatsariin ifa hir’isa.' },
      },
      {
        id: 'b',
        label: { en: 'Umbrella & rain boots', am: 'ጃንጥላ እና የዝናብ ቦት', om: 'Jaantila fi bootii roobaa' },
        isCorrect: true,
        feedback: { en: 'Perfect! Head and feet both stay dry.', am: 'ትክክል! ራስዎም እግርዎም ደርቀው ይቆያሉ።', om: 'Sirrii dha! Mataanis miillis gogaa ta’u.' },
      },
      {
        id: 'c',
        label: { en: 'Open sandals', am: 'ክፍት ሳንዳል', om: 'Saandaalii' },
        isCorrect: false,
        feedback: { en: 'Puddles soak through sandals right away.', am: 'ኩሬዎች ሳንዳልን ወዲያውኑ ያርሳሉ።', om: 'Kuufamni bishaanii saandaalii yeruma sanatti jiisa.' },
      },
      {
        id: 'd',
        label: { en: 'Woven sun hat', am: 'የፀሐይ ባርኔጣ', om: 'Kofiyyaa aduu' },
        isCorrect: false,
        feedback: { en: 'A woven hat gets wet in heavy rain.', am: 'የፀሐይ ባርኔጣ በዝናብ ይርሳል።', om: 'Kofiyyaan aduu rooba cimaa keessatti jiidha.' },
      },
    ],
    explanation: {
      en: 'Waterproof boots and an umbrella keep water off your head and feet when streets turn into puddles.',
      am: 'የዝናብ ቦት እና ጃንጥላ መንገዱ ኩሬ ሲሆን ራስን እና እግርን ከውሃ ይጠብቃሉ።',
      om: 'Bootiin roobaa fi jaantilaan yeroo daandiin jiidhu mataa fi miila gogaa taasisu.',
    },
  },
  {
    id: 'q3',
    minAgeBand: '6-9',
    scene: 'sunny-neighborhood',
    question: {
      en: 'It is a bright sunny afternoon at 27°C. Which item protects your head from strong sunlight?',
      am: 'በ27°C ደማቅ ፀሐያማ ከሰዓት ላይ ራስዎን ከፀሐይ የሚጠብቀው የትኛው ነው?',
      om: 'Aduu 27°C keessatti mataa kee ifa aduu cimaa irraa kan eegu kami?',
    },
    options: [
      {
        id: 'a',
        label: { en: 'Wool beanie', am: 'የሱፍ ቆብ', om: 'Kofiyyaa suufii' },
        isCorrect: false,
        feedback: { en: 'That traps heat — too warm for 27°C!', am: 'ያ ሙቀትን ያፍናል — ለ27°C በጣም ያሞቃል!', om: 'Kun ho’a keessatti qaba — 27°C keessatti baay’ee ho’isa!' },
      },
      {
        id: 'b',
        label: { en: 'Woven sun hat', am: 'የፀሐይ ባርኔጣ', om: 'Kofiyyaa aduu' },
        isCorrect: true,
        feedback: { en: 'Yes! It shades your face while letting air flow.', am: 'አዎ! አየር እያስገባ ፊትዎን ይጠልላል።', om: 'Eeyyee! Qilleensa seensisaa fuula gaaddiseessa.' },
      },
      {
        id: 'c',
        label: { en: 'Thick gloves', am: 'ወፍራም ጓንት', om: 'Gilaavii furdaa' },
        isCorrect: false,
        feedback: { en: 'Gloves are meant for chilly mornings.', am: 'ጓንት ለቀዝቃዛ ማለዳ ነው።', om: 'Gilaaviin ganama qorraaf qophaa’e.' },
      },
      {
        id: 'd',
        label: { en: 'Warm scarf', am: 'ሙቅ ስካርፍ', om: 'Iskaarfii ho’aa' },
        isCorrect: false,
        feedback: { en: 'A scarf keeps the neck warm, not cool.', am: 'ስካርፍ አንገትን ያሞቃል እንጂ አያቀዘቅዝም።', om: 'Iskaarfiin morma ho’isa malee hin qabbaneessu.' },
      },
    ],
    explanation: {
      en: 'A wide-brimmed woven sun hat gives cool shade to your face, ears, and neck.',
      am: 'ሰፊ የፀሐይ ባርኔጣ ለፊት፣ ለጆሮ እና ለአንገት ጥሩ ጥላ ይሰጣል።',
      om: 'Kofiyyaan aduu bal’aan fuula, gurra fi mormaaf gaaddisa gaarii kenna.',
    },
  },
  {
    id: 'q4',
    minAgeBand: '10-14',
    scene: 'cold-highlands',
    question: {
      en: 'Why does a traditional Gabi keep you warm on cool mornings?',
      am: 'ባሕላዊ ጋቢ በቀዝቃዛ ማለዳ ለምን ያሞቃል?',
      om: 'Gaabiin aadaa ganama qorraa maaliif ho’isa?',
    },
    options: [
      {
        id: 'a',
        label: { en: 'Folded cotton layers trap warm air', am: 'የታጠፉ የጥጥ ድርቦች ሙቅ አየር ይይዛሉ', om: 'Dachiin jirbii qilleensa ho’aa qaba' },
        isCorrect: true,
        feedback: { en: 'Exactly! Trapped air acts as natural insulation.', am: 'በትክክል! የተያዘ አየር ተፈጥሯዊ የሙቀት መከላከያ ነው።', om: 'Sirrii! Qilleensi qabame ittisa ho’aa uumamaa ta’a.' },
      },
      {
        id: 'b',
        label: { en: 'It is completely waterproof', am: 'ሙሉ በሙሉ ውሃ አያስገባም', om: 'Bishaan gonkumaa hin seensisu' },
        isCorrect: false,
        feedback: { en: 'Cotton absorbs rain, so a raincoat is better in wet weather.', am: 'ጥጥ ዝናብን ይመጣል፣ ስለዚህ በዝናብ ካፖርት ይሻላል።', om: 'Jirbiin bishaan xuuxa, rooba keessa uffanni roobaa wayya.' },
      },
      {
        id: 'c',
        label: { en: 'It cools your body with sweat', am: 'ሰውነትን በላብ ያቀዘቅዛል', om: 'Dafqaan qaama qabbaneessa' },
        isCorrect: false,
        feedback: { en: 'Actually, it slows heat loss so you stay cozy.', am: 'እንደውም ሙቀት እንዳይወጣ ይከላከላል።', om: 'Dhugaatti ho’i akka hin baane ittisa.' },
      },
      {
        id: 'd',
        label: { en: 'It blocks bright UV like sunglasses', am: 'እንደ መነጽር ፀሐይን ይከላከላል', om: 'Akka manatsarii aduu ittisa' },
        isCorrect: false,
        feedback: { en: 'It is mainly used for warmth in chilly air.', am: 'በዋናነት ለቅዝቃዛ አየር ሙቀት ይጠቅማል።', om: 'Irra caalaa qorra keessatti ho’a kennuuf oola.' },
      },
    ],
    explanation: {
      en: 'Layered cotton folds trap still air next to your body — the same insulation principle behind modern jackets.',
      am: 'የታጠፉ የጥጥ ድርቦች የማይንቀሳቀስ አየር ይይዛሉ — የዘመናዊ ጃኬቶችም ተመሳሳይ መርህ ነው።',
      om: 'Dachiin jirbii qilleensa ho’aa qaama biratti qaba — seera jaakkeettii ammayyaa wajjin tokko.',
    },
  },
  {
    id: 'q5',
    minAgeBand: '10-14',
    scene: 'breezy-bega',
    question: {
      en: 'On a dry, windy Bega morning (16°C, 28 km/h wind), which item helps block both chill and dust?',
      am: 'በደረቅና ነፋሻማ የበጋ ማለዳ (16°C) ብርድንም አቧራንም የሚከላከለው የትኛው ነው?',
      om: 'Ganama Bonaa gogaa fi qilleensaa (16°C) qorraa fi awwaara kan ittisu kami?',
    },
    options: [
      {
        id: 'a',
        label: { en: 'Open sandals', am: 'ክፍት ሳንዳል', om: 'Saandaalii' },
        isCorrect: false,
        feedback: { en: 'Sandals let dust and cold gusts right onto your feet.', am: 'ሳንዳል አቧራና ብርድን ወደ እግር ያስገባል።', om: 'Saandaaliin awwaaraa fi qorra miilatti seensisa.' },
      },
      {
        id: 'b',
        label: { en: 'Woven scarf', am: 'ስካርፍ', om: 'Iskaarfii' },
        isCorrect: true,
        feedback: { en: 'Smart! A scarf shields your neck from wind and dust.', am: 'ብልህ ምርጫ! ስካርፍ አንገትን ከነፋስና አቧራ ይጠብቃል።', om: 'Ogummaa! Iskaarfiin morma qilleensaa fi awwaaraa eega.' },
      },
      {
        id: 'c',
        label: { en: 'Cotton shorts', am: 'ቀላል ቁምጣ', om: 'Qumxaa salphaa' },
        isCorrect: false,
        feedback: { en: 'Gusty wind cools bare legs quickly.', am: 'ነፋስ ያልተሸፈነ እግርን በፍጥነት ያበርዳል።', om: 'Qilleensi miila qullaa saffisaan qorrisiisa.' },
      },
      {
        id: 'd',
        label: { en: 'Umbrella', am: 'ጃንጥላ', om: 'Jaantila' },
        isCorrect: false,
        feedback: { en: 'Strong wind can flip an umbrella inside out.', am: 'ጠንካራ ነፋስ ጃንጥላን ሊገለብጠው ይችላል።', om: 'Qilleensi cimaan jaantila garagalchuu danda’a.' },
      },
    ],
    explanation: {
      en: 'During breezy Bega mornings, scarves and closed shoes keep fine dust out while blocking wind chill.',
      am: 'በነፋሻማ የበጋ ማለዳ ስካርፍ እና ዝግ ጫማ አቧራንና ብርድን በደንብ ይከላከላሉ።',
      om: 'Ganama Bonaa qilleensaa iskaarfii fi kopheen cufamaan awwaaraa fi qorra ittisu.',
    },
  },
  {
    id: 'q6',
    minAgeBand: '15-19',
    scene: 'highland-dusk',
    question: {
      en: 'You face 10°C air, 22 km/h wind, and 65% rain probability. Which layering strategy works best?',
      am: '10°C አየር፣ 22 km/h ነፋስ እና 65% የዝናብ እድል አለ። የትኛው የልብስ ዘዴ የተሻለ ነው?',
      om: 'Qilleensa 10°C, qilleensa 22 km/h fi rooba %65 keessatti tooftaan kamtu wayya?',
    },
    options: [
      {
        id: 'a',
        label: { en: 'Thick cotton coat only', am: 'ወፍራም የጥጥ ኮት ብቻ', om: 'Koottii jirbii furdaa qofa' },
        isCorrect: false,
        feedback: { en: 'If rain starts, cotton absorbs water and loses warmth rapidly.', am: 'ዝናብ ከጀመረ ጥጥ ውሃ መጥቶ ሙቀትን በፍጥነት ያጣል።', om: 'Yoo roobe jirbiin bishaan xuuxee ho’a dhaba.' },
      },
      {
        id: 'b',
        label: { en: 'Sweater + waterproof raincoat + rain boots', am: 'ሹራብ + የዝናብ ካፖርት + የዝናብ ቦት', om: 'Shuraabii + uffata roobaa + bootii roobaa' },
        isCorrect: true,
        feedback: { en: 'Spot on! Insulation inside, waterproof barrier outside.', am: 'በትክክል! ሙቀት ከውስጥ፣ የዝናብ መከላከያ ከውጭ።', om: 'Sirrii! Ho’ina keessaa, ittisa roobaa alaa.' },
      },
      {
        id: 'c',
        label: { en: 'Raincoat over a short-sleeve tee & sandals', am: 'ቲሸርት ላይ የዝናብ ካፖርትና ሳንዳል', om: 'T-shartii irratti uffata roobaa fi saandaalii' },
        isCorrect: false,
        feedback: { en: 'Waterproof shells do not insulate by themselves at 10°C.', am: 'የዝናብ ካፖርት ብቻውን በ10°C በቂ ሙቀት አይሰጥም።', om: 'Uffanni roobaa qofti 10°C keessatti ho’a hin kennu.' },
      },
      {
        id: 'd',
        label: { en: 'Gabi & sneakers', am: 'ጋቢ እና የጨርቅ ጫማ', om: 'Gaabii fi kophee ispoortii' },
        isCorrect: false,
        feedback: { en: 'Great when dry, but risky when rain chance hits 65%.', am: 'ደረቅ ሲሆን ጥሩ ነው፣ በ65% ዝናብ እድል ግን አደጋ አለው።', om: 'Yoo gogaa gaariidha, rooba %65 keessa garuu rakkisaa dha.' },
      },
    ],
    explanation: {
      en: 'Pairing an insulating middle layer (sweater) with a waterproof outer shell (raincoat) handles cold, wind, and wet risk simultaneously.',
      am: 'ሙቀት ሰጪ ሹራብን ከዝናብ ካፖርት ጋር ማጣመር ብርድን፣ ነፋስን እና ዝናብን አንድ ላይ ይከላከላል።',
      om: 'Shuraabii ho’isu uffata roobaa waliin walitti qabuun qorra, qilleensaa fi rooba yeroo tokko ittisa.',
    },
  },
];
