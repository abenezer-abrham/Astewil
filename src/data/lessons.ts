import type { Lesson } from '../types';

export const LESSONS: Lesson[] = [
  {
    id: 'weather-elevation',
    category: 'weather',
    scenePreview: 'cold-highlands',
    title: {
      en: 'Why Highlands Feel Chilly',
      am: 'ደጋማ ቦታዎች ለምን ይቀዘቅዛሉ?',
      om: 'Baddaan Maaliif Qorra?',
    },
    summary: {
      en: 'How height above sea level shapes Ethiopia’s morning weather.',
      am: 'ከፍታ ቦታ የኢትዮጵያን የማለዳ አየር ሁኔታ እንዴት እንደሚቀርጽ።',
      om: 'Olka’iinsi lafaa qilleensa ganama Itoophiyaa akkamitti akka murteessu.',
    },
    explanation: {
      '6-9': {
        en: 'Higher mountains like Entoto are closer to cool clouds, so mornings feel chilly even when the sun comes out later!',
        am: 'እንደ እንጦጦ ያሉ ከፍተኛ ተራሮች ቀዝቃዛ አየር አላቸው፤ ስለዚህ ፀሐይ ብትወጣም ጠዋት ላይ ይበርዳል።',
        om: 'Gaarreen olka’oon akka Entootoo qilleensa qorraa waan qabaniif, aduun baatus ganama ni qorra.',
      },
      '10-14': {
        en: 'Air becomes thinner and cooler as you climb higher. That is why Addis Ababa and highland towns enjoy cool mornings while Rift Valley lowlands feel warm.',
        am: 'ወደ ላይ በወጣን ቁጥር አየሩ እየቀዘቀዘ ይሄዳል። ለዚህም ነው አዲስ አበባ እና ደጋማ ከተሞች ቀዝቃዛ ማለዳ ሲኖራቸው፣ ስምጥ ሸለቆ ግን የሚሞቀው።',
        om: 'Yoo ol ba’an qilleensi qallatee qorra. Kanaaf Finfinneefi baddaan ganama qabbanaa’aa yoo ta’an, Sululli Qiinxamaa ni ho’a.',
      },
      '15-19': {
        en: 'Temperature drops roughly 6.5°C per 1,000 meters of elevation (the lapse rate). Understanding altitude explains Ethiopia’s Dega, Woina Dega, and Kolla climate zones.',
        am: 'በየ1,000 ሜትር ከፍታ ሙቀት በግምት 6.5°C ይቀንሳል። ይህ የኢትዮጵያን የደጋ፣ ወይና ደጋ እና ቆላ የአየር ንብረት ክፍሎች ያብራራል።',
        om: 'Olka’iinsa meetira 1,000 hundaaf ho’inni gara 6.5°C gadi bu’a. Kunis qilleensa Baddaa, Badda-daree fi Gammoojjii Itoophiyaa ibsa.',
      },
    },
    didYouKnow: {
      en: 'Addis Ababa sits around 2,355 meters above sea level — making it one of the highest capital cities in the world!',
      am: 'አዲስ አበባ ከባሕር ጠለል በላይ 2,355 ሜትር ከፍታ ላይ ትገኛለች — ከዓለም ከፍተኛ ዋና ከተሞች አንዷ!',
      om: 'Finfinneen olka’iinsa meetira 2,355 irra argamti — magaalota gurguddoo olka’oo addunyaa keessaa tokko!',
    },
    keyTakeaways: [
      { en: 'Highlands cool down fast overnight.', am: 'ደጋማ ቦታዎች ሌሊት ላይ በፍጥነት ይቀዘቅዛሉ።', om: 'Baddaan halkan dafee qorra.' },
      { en: 'Layers work better than one thin top.', am: 'ከአንድ ቀላል ልብስ መደራረብ ይሻላል።', om: 'Uffata tokko qofa caalaa walirra uffachuun wayya.' },
    ],
  },
  {
    id: 'seasons-four',
    category: 'seasons',
    scenePreview: 'rainy-kiremt',
    title: {
      en: 'Ethiopia’s Four Seasons',
      am: 'የኢትዮጵያ አራቱ ወቅቶች',
      om: 'Waqtiiwwan Arfan Itoophiyaa',
    },
    summary: {
      en: 'Meet Kiremt, Tsedey, Bega, and Belg and what each brings.',
      am: 'ክረምት፣ ፀደይ፣ በጋ እና በልግ ምን እንደሚያመጡ ይወቁ።',
      om: 'Ganna, Birraa, Bona fi Arfaasaa fi wanta isaan fidan bari.',
    },
    explanation: {
      '6-9': {
        en: 'In Kiremt big rains fall and grass grows green. In Tsedey yellow Adey flowers bloom. Bega brings sunny dry days, and Belg brings gentle spring showers.',
        am: 'በክረምት ብዙ ዝናብ ይዘንባል። በፀደይ ቢጫ የአደይ አበባ ያብባል። በጋ ፀሐያማና ደረቅ ሲሆን በልግ ቀላል ዝናብ ያመጣል።',
        om: 'Ganna keessa roobni guddaan rooba. Birraa keessa abaaboon keelloon ni daraara. Bonni aduu fi gogaa yoo ta’u, Arfaasaan rooba salphaa fida.',
      },
      '10-14': {
        en: 'Ethiopian seasons guide farming, holidays, and what you wear every day — waterproof boots in Kiremt, light layers in sunny Bega, and dust scarves on breezy days.',
        am: 'የኢትዮጵያ ወቅቶች ግብርናን፣ በዓላትን እና የዕለት ልብሳችንን ይመራሉ — በክረምት የዝናብ ቦት፣ በበጋ ቀላል ልብስ።',
        om: 'Waqtiiwwan Itoophiyaa qonna, ayyaana fi uffata guyyaa guyyaa keenya geggeessu.',
      },
      '15-19': {
        en: 'The Intertropical Convergence Zone (ITCZ) and Indian Ocean moisture drive Ethiopia’s bimodal rainfall pattern — main Kiremt rains (Jun–Sep) and shorter Belg rains (Feb–May).',
        am: 'ዋናው የክረምት ዝናብ (ሰኔ–መስከረም) እና አጭሩ የበልግ ዝናብ (የካቲት–ግንቦት) በዓለም አቀፍ የነፋስና የውቅያኖስ እርጥበት ዑደት ይመራሉ።',
        om: 'Roobni Gannaa guddaan (Waxabajjii–Fulbaana) fi roobni Arfaasaa gabaabaan (Guraandhala–Caamsaa) sochii qilleensaa fi jiidha galaanaatiin hoogganamu.',
      },
    },
    didYouKnow: {
      en: 'Golden Adey Abeba daisies bloom right after Kiremt ends, signaling the Ethiopian New Year (Enkutatash)!',
      am: 'ቢጫው የአደይ አበባ ክረምት ሲያበቃ ያብባል — የኢትዮጵያ አዲስ ዓመት (እንቁጣጣሽ) ምልክት!',
      om: 'Abaaboon Adey Abeba keelloon yeroo Ganni xumuramu daraara — mallattoo Bara Haaraa Itoophiyaa!',
    },
    keyTakeaways: [
      { en: 'Kiremt (Jun–Sep): heavy rain & cool air.', am: 'ክረምት (ሰኔ–መስከረም)፡ ብዙ ዝናብና ቅዝቃዜ።', om: 'Ganna: rooba guddaa fi qorra.' },
      { en: 'Bega (Oct–Jan): dry, sunny & crisp mornings.', am: 'በጋ (ጥቅምት–ጥር)፡ ደረቅ፣ ፀሐያማና ቀዝቃዛ ማለዳ።', om: 'Bona: gogaa, aduu fi ganama qorraa.' },
    ],
  },
  {
    id: 'clothing-gabi',
    category: 'clothing',
    scenePreview: 'cold-highlands',
    title: {
      en: 'The Smart Science of Layering & Gabi',
      am: 'የልብስ መደራረብ እና የጋቢ ጥበብ',
      om: 'Saayinsii Uffata Walirra Buusuu fi Gaabii',
    },
    summary: {
      en: 'How traditional woven cotton keeps warmth like modern jackets.',
      am: 'ባሕላዊ የተሸመነ ጥጥ እንደ ዘመናዊ ጃኬት ሙቀትን እንዴት እንደሚይዝ።',
      om: 'Jirbiin aadaa dhahame akkamitti akka jaakkeettii ammayyaa ho’a qabatu.',
    },
    explanation: {
      '6-9': {
        en: 'A Gabi has folded layers of soft cotton! Air hides between the folds and keeps your body cozy like a blanket.',
        am: 'ጋቢ የታጠፉ የጥጥ ድርቦች አሉት! አየር በድርቦቹ መካከል ተደብቆ ሰውነትን እንደ ብርድ ልብስ ያሞቃል።',
        om: 'Gaabiin dacha jirbii lallaafaa qaba! Qilleensi gidduu isaa keessatti qabamee qaama ho’isa.',
      },
      '10-14': {
        en: 'Instead of one heavy coat, wearing a base tee, warm sweater, and outer Gabi or coat lets you remove a layer easily when the sun warms up by noon.',
        am: 'ከአንድ ከባድ ኮት ይልቅ ቲሸርት፣ ሹራብ እና ጋቢ/ኮት መደራረብ ፀሐይ ሲወጣ በቀላሉ አንዱን ለማውለቅ ያስችላል።',
        om: 'Koottii ulfaataa tokko qofa caalaa t-shartii, shuraabii fi gaabii/koottii walirra uffachuun guyyaa yoo ho’e tokko baasuuf salphaadha.',
      },
      '15-19': {
        en: 'Trapped dead air is nature’s best insulator. Cotton excels when dry (as in cool Bega mornings), while synthetic waterproof shells are crucial in rain because wet cotton conducts heat away.',
        am: 'የተያዘ የማይንቀሳቀስ አየር ምርጥ የሙቀት መከላከያ ነው። ጥጥ ደረቅ ሲሆን ምርጥ ነው፤ በዝናብ ግን የዝናብ ካፖርት ያስፈልጋል።',
        om: 'Qilleensi qabame ittisa ho’aa isa gaariidha. Jirbiin yoo gogaa ta’e gaariidha; rooba keessa garuu uffanni roobaa barbaachisaa dha.',
      },
    },
    didYouKnow: {
      en: 'Traditional Ethiopian weavers craft the Gabi from hand-spun cotton with colorful tibeb borders along the edge.',
      am: 'የኢትዮጵያ ሸማኔዎች ጋቢን በእጅ ከተፈተለ ጥጥ ከውብ የጥበብ ጠርዝ ጋር ይሸምናሉ።',
      om: 'Hojjettoonni aadaa Itoophiyaa gaabii jirbii harkaan qophaa’e irraa daangaa miidhagaa waliin dhahu.',
    },
    keyTakeaways: [
      { en: 'Layering adapts from chilly dawn to sunny noon.', am: 'መደራረብ ከጠዋት ብርድ እስከ ቀን ሙቀት ያስተካክላል።', om: 'Walirra uffachuun ganama irraa hanga guyyaa ni mijata.' },
      { en: 'Switch from cotton wrap to waterproof coat when rain starts.', am: 'ዝናብ ሲጀምር ወደ ውሃ የማያስገባ ካፖርት ይቀይሩ።', om: 'Yoo roobni eegale uffata roobaa filadhu.' },
    ],
  },
  {
    id: 'clothing-sun',
    category: 'clothing',
    scenePreview: 'sunny-neighborhood',
    title: {
      en: 'Staying Cool & Sun-Smart',
      am: 'ቀዝቀዝ ብሎ ከፀሐይ መጠበቅ',
      om: 'Qabbanaa’anii Aduu Irraa Of Eeguu',
    },
    summary: {
      en: 'Why hats, sunglasses, and water matter even on pleasant days.',
      am: 'አየሩ ደስ ቢልም ባርኔጣ፣ መነጽር እና ውሃ ለምን እንደሚያስፈልጉ።',
      om: 'Qilleensi gaarii ta’us kofiyyaa, manatsarii fi bishaan maaliif barbaachisu.',
    },
    explanation: {
      '6-9': {
        en: 'Bright sunshine helps trees grow, and wearing a sun hat and drinking water keeps us happy and energetic while we play!',
        am: 'ደማቅ ፀሐይ ዛፎች እንዲያድጉ ይረዳል፤ የፀሐይ ባርኔጣ ማድረግና ውሃ መጠጣት ደግሞ በደስታ እንድንጫወት ያደርገናል!',
        om: 'Aduun mukeen akka guddatan gargaara; kofiyyaa aduu kaa’achuu fi bishaan dhuguun gammachuun akka taphannu taasisa!',
      },
      '10-14': {
        en: 'Ethiopia sits near the equator, so sunlight arrives strongly year-round — especially between 11 AM and 3 PM. Shade, hats, and breathable cotton prevent fatigue.',
        am: 'ኢትዮጵያ ለምድር ወገብ ቅርብ ስለሆነች የፀሐይ ጨረር በዓመቱ ውስጥ ጠንካራ ነው። ጥላ፣ ባርኔጣ እና ቀዝቃዛ ጥጥ ድካምን ይከላከላሉ።',
        om: 'Itoophiyaan sarara mudhii lafaatti dhihoo waan taateef ifni aduu cimaadha. Gaaddisni, kofiyyaan fi jirbiin dadhabbii ittisu.',
      },
      '15-19': {
        en: 'High elevation + equatorial latitude compounds UV exposure. Remember: cool air temperature does not guarantee low UV — combine sunglasses, hats, and hydration.',
        am: 'ከፍታ ቦታ እና ለምድር ወገብ መቅረብ የUV ጨረርን ያጠናክራሉ። ቀዝቃዛ አየር ዝቅተኛ UV ማለት አይደለም።',
        om: 'Olka’iinsa lafaa fi dhiyaannaan mudhii lafaa ifa UV dabala. Qilleensi qorraan UV xiqqaa jechuu miti.',
      },
    },
    didYouKnow: {
      en: 'Even on a 20°C sunny day in Addis Ababa, the UV index can reach "Very High" around noon!',
      am: 'በአዲስ አበባ 20°C ፀሐያማ ቀን ላይ እንኳን በእኩለ ቀን የUV መጠን "በጣም ከፍተኛ" ሊሆን ይችላል!',
      om: 'Finfinnee keessatti guyyaa aduu 20°C irrattis UV walakkaa guyyaa "Baay’ee Olaanaa" ta’uu danda’a!',
    },
    keyTakeaways: [
      { en: 'Drink water before you feel thirsty.', am: 'ሳይጠማዎት አስቀድመው ውሃ ይጠጡ።', om: 'Osoo hin dheebotin dura bishaan dhugi.' },
      { en: 'Wide-brimmed hats shield both face and neck.', am: 'ሰፊ ባርኔጣ ፊትንም አንገትንም ይጠብቃል።', om: 'Kofiyyaan bal’aan fuulaa fi morma eega.' },
    ],
  },
  {
    id: 'daily-school-walk',
    category: 'daily',
    scenePreview: 'breezy-bega',
    title: {
      en: 'Planning Your Morning Walk',
      am: 'የማለዳ ጉዞዎን ማቀድ',
      om: 'Deemsa Ganamaa Kee Karoorsuu',
    },
    summary: {
      en: 'How morning temperatures shift from 7 AM to noon.',
      am: 'የማለዳ ሙቀት ከጠዋት 1 ሰዓት እስከ እኩለ ቀን እንዴት እንደሚቀየር።',
      om: 'Ho’inni ganamaa sa’aatii 1 irraa hanga walakkaa guyyaatti akkamitti akka jijjiiramu.',
    },
    explanation: {
      '6-9': {
        en: 'You might leave home wearing a warm coat, then carry your scarf in your bag once the neighborhood warms up!',
        am: 'ጠዋት ኮት ለብሰው ይወጣሉ፣ ቀኑ ሲሞቅ ደግሞ ስካርፍዎን በቦርሳዎ ውስጥ ማስቀመጥ ይችላሉ!',
        om: 'Ganama koottii uffattee baatee, guyyaa yoo ho’e iskaarfii kee boorsaa kee keessa kaa’achuu dandeessa!',
      },
      '10-14': {
        en: 'In highland Ethiopia, temperatures can jump 12–15°C between sunrise and 2 PM. Choosing removable layers keeps you ready for the whole day.',
        am: 'በኢትዮጵያ ደጋማ ቦታዎች ከንጋት እስከ ከሰዓት ሙቀቱ በ12–15°C ሊጨምር ይችላል። የሚወልቁ ልብሶችን መምረጥ ለሙሉ ቀን ያዘጋጃል።',
        om: 'Baddaa Itoophiyaa keessatti ho’inni ganamaa hanga guyyaa 12–15°C dabala. Uffata salphaatti baafamu filadhu.',
      },
      '15-19': {
        en: 'Large diurnal temperature swings are typical of dry Bega highlands. Packable shells and light backpacks help students commute comfortably without overheating midday.',
        am: 'ሰፊ የቀንና የሌሊት የሙቀት ልዩነት የበጋ ደጋ መለያ ነው። የሚታጠፉ ጃኬቶች ለተማሪዎች ጉዞ ምቹ ናቸው።',
        om: 'Garaagarummaan ho’aa guyyaa fi halkanii baddaa Bonaaf amaloota. Jaakkeetti salphaatti dachaafamu barattootaaf mijata.',
      },
    },
    didYouKnow: {
      en: 'Many highland mornings start near 7°C and comfortably reach 22°C by early afternoon!',
      am: 'ብዙ የደጋ ማለዳዎች በ7°C ጀምረው ከሰዓት በኋላ 22°C ይደርሳሉ!',
      om: 'Ganamni baddaa hedduun 7°C irraa eegalee sa’aatii booda 22°C gaha!',
    },
    keyTakeaways: [
      { en: 'Check the sky before stepping outside.', am: 'ከቤት ከመውጣትዎ በፊት ሰማዩን ይመልከቱ።', om: 'Osoo hin bahin dura samii ilaali.' },
      { en: 'Bring an umbrella if afternoon clouds build.', am: 'ከሰዓት ደመና ከታየ ጃንጥላ ይያዙ።', om: 'Yoo duumessi mul’ate jaantila qabadhu.' },
    ],
  },
  {
    id: 'env-eucalyptus',
    category: 'environment',
    scenePreview: 'highland-dusk',
    title: {
      en: 'Reading Clouds & Caring for Trees',
      am: 'ደመናን ማንበብ እና ዛፎችን መንከባከብ',
      om: 'Duumessa Dubbisuu fi Mukeen Kunuunsuu',
    },
    summary: {
      en: 'How highland trees shape cool shade, clean air, and local rain.',
      am: 'የደጋ ዛፎች ጥላን፣ ንጹህ አየርን እና ዝናብን እንዴት እንደሚደግፉ።',
      om: 'Mukeen baddaa gaaddisa, qilleensa qulqulluu fi rooba akkamitti akka deeggaran.',
    },
    explanation: {
      '6-9': {
        en: 'Trees give us cool shade on sunny walks and hold soil safely on the hills when Kiremt rain falls.',
        am: 'ዛፎች በፀሐያማ ጉዞ ጥላ ይሰጡናል፤ ክረምት ሲዘንብ ደግሞ አፈሩን በተራራው ላይ ይይዛሉ።',
        om: 'Mukeen aduu keessa gaaddisa nuuf kennu; yeroo Gannaa ammoo biyyoo gaarreen irraa qabu.',
      },
      '10-14': {
        en: 'Healthy watersheds around towns prevent muddy floods during Kiremt and help store clean groundwater for the dry Bega season.',
        am: 'ጤናማ የዛፍ ሽፋን በክረምት ጎርፍን ይቀንሳል፤ ለደረቁ በጋም ንጹህ ውሃ በመሬት ውስጥ ያከማቻል።',
        om: 'Naannoon bosonaa fayyaan yeroo Gannaa lolaa ittisee, Bonaaf bishaan qulqulluu lafa jala kuusa.',
      },
      '15-19': {
        en: 'Native highland species like Tid (juniper), Kosso, and Zigba alongside managed eucalyptus support biodiversity, soil retention, and cooler neighborhood microclimates.',
        am: 'እንደ ጽድ፣ ኮሶ እና ዝግባ ያሉ ሀገር በቀል ዛፎች ብዝሃ-ሕይወትን፣ የአፈር ጥበቃን እና ቀዝቃዛ የሰፈር አየርን ይጠብቃሉ።',
        om: 'Mukeen biyya keessaa akka Gaattiraa fi Heexoo biyyaaf qilleensa qabbanaa’aa fi eegumsa biyyoo deeggaru.',
      },
    },
    didYouKnow: {
      en: 'Millions of seedlings are planted across Ethiopia each Kiremt season to restore hills and protect drinking water.',
      am: 'በየዓመቱ ክረምት ሚሊዮኖች ችግኞች ተራሮችን ለማደስና ውሃን ለመጠበቅ ይተከላሉ።',
      om: 'Ganna hunda biqiltuuwwan miliyoonaan lakkaa’aman gaarreen deebisanii misoomsuuf dhaabamu.',
    },
    keyTakeaways: [
      { en: 'Dark, towering clouds signal rain is approaching.', am: 'ጥቁርና ከፍ ያሉ ደመናዎች ዝናብ መቃረቡን ያሳያሉ።', om: 'Duumessi gurraachii fi olka’aan roobni dhiyaachuu mul’isa.' },
      { en: 'Collecting rainwater saves water for gardens.', am: 'የዝናብ ውሃ ማጠራቀም ለአትክልት ይረዳል።', om: 'Bishaan roobaa kuusuun biqiltootaaf gargaara.' },
    ],
  },
];
