import type { ClothingItemId, WeatherSceneId } from '../types';

export type GamePhaseIndex = 0 | 1 | 2 | 3 | 4 | 5;

export interface PhaseItemDef {
  id: ClothingItemId;
  label: string;
  correct: boolean;
  goodMsg: string;
  badMsg?: string;
}

export interface GamePhaseDef {
  id: string;
  scene: WeatherSceneId;
  shortLabel: string;
  badge: string;
  tone: 'cold' | 'rain' | 'wind' | 'sunny' | 'hot' | 'dusk';
  tempC: number;
  baseBottom: ClothingItemId;
  prompt: string;
  items: PhaseItemDef[];
  requiredIds: ClothingItemId[];
  completeText: string;
  nextLabel: string;
  lessonTitle: string;
  lessonBody: string;
  checklistPrompt: string;
}

export const PHASES: GamePhaseDef[] = [
  {
    id: 'cold',
    scene: 'cold-highlands',
    shortLabel: 'ብርድ',
    badge: 'ምዕራፍ 1 / 6 · ብርድ',
    tone: 'cold',
    tempC: 8,
    baseBottom: 'pants',
    prompt: 'አያት፡ ሰላም የኔ ልጅ፣ ውጭ ብርድ ነው! ለሰላም ሞቅ የሚያደርግ ልብስ ምረጥላት።',
    items: [
      { id: 'sweater', label: 'ሹራብ', correct: true, goodMsg: 'ጎበዝ! ሹራቡ ሰውነቷን ያሞቃል።' },
      { id: 'gabi', label: 'ጋቢ', correct: true, goodMsg: 'ድንቅ! ባሕላዊ ጋቢ ሙቀትን በደንብ ይይዛል።' },
      { id: 'beanie', label: 'ኮፍያ', correct: true, goodMsg: 'ጥሩ ምርጫ! የሱፍ ኮፍያ ራስን ይጠብቃል።' },
      { id: 'scarf', label: 'ስካርፍ', correct: true, goodMsg: 'በጣም ጥሩ! ስካርፍ አንገትን ከብርድ ይጠብቃል።' },
      { id: 'gloves', label: 'ጓንት', correct: true, goodMsg: 'ጎበዝ! ጓንት ጣቶችን ያሞቃል።' },
      { id: 'boots', label: 'ቦት', correct: true, goodMsg: 'ትክክል! ቦት ጫማ እግርን ያሞቃል።' },
      { id: 'sandals', label: 'ሳንዳል', correct: false, goodMsg: '', badMsg: 'ሳንዳል ለብርድ አይሆንም — ቦት ጫማ ይሻላል!' },
      { id: 'shorts', label: 'ቁምጣ', correct: false, goodMsg: '', badMsg: 'በ8°C ብርድ ቁምጣ እግርን ያበርዳል።' },
      { id: 'sunglasses', label: 'መነጽር', correct: false, goodMsg: '', badMsg: 'ዛሬ ጭጋግ ነው፣ ፀሐይ የለም — ሙቅ ልብስ ምረጥ።' },
    ],
    requiredIds: ['sweater', 'gabi', 'beanie', 'scarf', 'gloves', 'boots'],
    completeText: 'ድንቅ ነው! ሰላም በደንብ ሞቃለች። ወደ ዝናባማው ክረምት እንሂድ!',
    nextLabel: 'ቀጣይ ምዕራፍ · ዝናባማ ክረምት',
    lessonTitle: 'ብርድ ሲሆን ምን እንለብሳለን?',
    lessonBody: 'ጠዋት በደጋ አካባቢ ጭጋግና ብርድ ይኖራል። ሙቀታችን እንዳይወጣ ድርብ የጥጥ ጋቢ፣ ሹራብ፣ ስካርፍ፣ ጓንት፣ የሱፍ ኮፍያ እና ቦት ጫማ መልበስ ይጠቅመናል።',
    checklistPrompt: 'በብርድ ማለዳ የሚያስፈልጉ ልብሶችን አክብብ፦',
  },
  {
    id: 'rain',
    scene: 'rainy-kiremt',
    shortLabel: 'ዝናብ',
    badge: 'ምዕራፍ 2 / 6 · ዝናብ',
    tone: 'rain',
    tempC: 14,
    baseBottom: 'pants',
    prompt: 'አያት፡ ክረምቱ ገብቶ እየዘነበ ነው! ሰላም እንዳትርስ የዝናብ ልብስ ምረጥላት።',
    items: [
      { id: 'raincoat', label: 'ካፖርት', correct: true, goodMsg: 'ጎበዝ! የዝናብ ካፖርት ውሃን ይከላከላል።' },
      { id: 'sweater', label: 'ሹራብ', correct: true, goodMsg: 'ድንቅ! ከካፖርት በታች ሹራብ ያሞቃል።' },
      { id: 'scarf', label: 'ስካርፍ', correct: true, goodMsg: 'በጣም ጥሩ! ስካርፍ አንገትን ከብርድ ይጠብቃል።' },
      { id: 'rainboots', label: 'የዝናብ ቦት', correct: true, goodMsg: 'ትክክል! በኩሬ ውስጥ እግርን ያደርቃል።' },
      { id: 'umbrella', label: 'ጃንጥላ', correct: true, goodMsg: 'ጎበዝ! ጃንጥላ ራስን ከዝናብ ይጠብቃል።' },
      { id: 'sandals', label: 'ሳንዳል', correct: false, goodMsg: '', badMsg: 'ሳንዳል በዝናብ ኩሬ ወዲያውኑ ይርሳል — የዝናብ ቦት ይሻላል!' },
      { id: 'shorts', label: 'ቁምጣ', correct: false, goodMsg: '', badMsg: 'ዝናብና ነፋስ ሲኖር ረጅም ሱሪ ይሻላል።' },
      { id: 'sunhat', label: 'ባርኔጣ', correct: false, goodMsg: '', badMsg: 'የፀሐይ ባርኔጣ በዝናብ ይርሳል — ጃንጥላ ይያዝ!' },
      { id: 'sunglasses', label: 'መነጽር', correct: false, goodMsg: '', badMsg: 'ሰማዩ ደመናማ ነው — የፀሐይ መነጽር አያስፈልግም።' },
    ],
    requiredIds: ['raincoat', 'sweater', 'scarf', 'rainboots', 'umbrella'],
    completeText: 'አበጀህ! ሰላም ከዝናብ ተጠብቃ ደርቃለች። ወደ ነፋሻማው በጋ እንሂድ!',
    nextLabel: 'ቀጣይ ምዕራፍ · ነፋሻማ በጋ',
    lessonTitle: 'ክረምት ሲዘንብ ምን እንለብሳለን?',
    lessonBody: 'በክረምት ዝናብ መንገዱ ኩሬና ጭቃ ይሆናል። ውሃ የማያስገባ ካፖርት፣ የዝናብ ቦት እና ጃንጥላ ከውስጥ ሹራብና ስካርፍ ጋር እንድንደርቅና እንድንሞቅ ይረዱናል።',
    checklistPrompt: 'በክረምት ዝናብ የሚያስፈልጉ ልብሶችን አክብብ፦',
  },
  {
    id: 'wind',
    scene: 'breezy-bega',
    shortLabel: 'ነፋስ',
    badge: 'ምዕራፍ 3 / 6 · ነፋስ',
    tone: 'wind',
    tempC: 16,
    baseBottom: 'pants',
    prompt: 'አያት፡ ዛሬ ነፋስና አቧራ አለ! ሰላምን ከነፋስ የሚጠብቅ ልብስ ምረጥላት።',
    items: [
      { id: 'longsleeve', label: 'ረጅም ሸሚዝ', correct: true, goodMsg: 'ጎበዝ! ባሕላዊ ረጅም ሸሚዝ እጅን ይከላከላል።' },
      { id: 'coat', label: 'ኮት', correct: true, goodMsg: 'በጣም ጥሩ! ኮት ፈጣን ነፋስን ይከላከላል።' },
      { id: 'scarf', label: 'ስካርፍ', correct: true, goodMsg: 'ድንቅ! ስካርፍ አንገትን ከአቧራና ነፋስ ይጠብቃል።' },
      { id: 'sneakers', label: 'ጫማ', correct: true, goodMsg: 'ትክክል! ዝግ ጫማ አቧራ ወደ እግር እንዳይገባ ያደርጋል።' },
      { id: 'cap', label: 'ካፕ', correct: true, goodMsg: 'ጎበዝ! ካፕ ራስንና ዓይንን ከነፋስ ይጠብቃል።' },
      { id: 'shorts', label: 'ቁምጣ', correct: false, goodMsg: '', badMsg: 'በጠንካራ ነፋስ ቁምጣ እግርን ያበርዳል — ረጅም ሱሪ ይሻላል።' },
      { id: 'sandals', label: 'ሳንዳል', correct: false, goodMsg: '', badMsg: 'ደረቅ ነፋስ አቧራ ያነሳል — ዝግ ጫማ ይሻላል!' },
      { id: 'umbrella', label: 'ጃንጥላ', correct: false, goodMsg: '', badMsg: 'ጠንካራ ነፋስ ጃንጥላን ሊገለብጠው ይችላል!' },
      { id: 'rainboots', label: 'የዝናብ ቦት', correct: false, goodMsg: '', badMsg: 'ዛሬ ዝናብ የለም፣ ደረቅ ቀን ነው — ቀላል ዝግ ጫማ ይበቃል።' },
    ],
    requiredIds: ['longsleeve', 'coat', 'scarf', 'sneakers', 'cap'],
    completeText: 'ድንቅ ስራ! ሰላም ከነፋስና አቧራ ተጠብቃለች። ወደ ፀሐያማው ቀን እንሂድ!',
    nextLabel: 'ቀጣይ ምዕራፍ · ፀሐያማ ቀን',
    lessonTitle: 'ነፋስና አቧራ ሲኖር ምን እንለብሳለን?',
    lessonBody: 'በነፋሻማ የበጋ ማለዳ አየሩ ቀዝቀዝ ብሎ አቧራ ያነሳል። ረጅም ሸሚዝ፣ ኮት፣ ስካርፍ፣ ዝግ ጫማ እና ካፕ አንገትንና እግርን በደንብ ይጠብቃሉ።',
    checklistPrompt: 'በነፋሻማ በጋ የሚያስፈልጉ ልብሶችን አክብብ፦',
  },
  {
    id: 'sunny',
    scene: 'sunny-neighborhood',
    shortLabel: 'ፀሐይ',
    badge: 'ምዕራፍ 4 / 6 · ፀሐይ',
    tone: 'sunny',
    tempC: 28,
    baseBottom: 'shorts',
    prompt: 'አያት፡ ፀሐዩ ወጣ! ዛሬ ይሞቃል — ለሰላም ቀላልና ከፀሐይ የሚጠብቅ ልብስ ምረጥላት።',
    items: [
      { id: 'tshirt', label: 'ቲሸርት', correct: true, goodMsg: 'ጎበዝ! ቀላል የጥጥ ቲሸርት አየር ያስገባል።' },
      { id: 'sunhat', label: 'ባርኔጣ', correct: true, goodMsg: 'በጣም ጥሩ! ባርኔጣ ፊትን ከፀሐይ ይከላከላል።' },
      { id: 'sandals', label: 'ሳንዳል', correct: true, goodMsg: 'ትክክል! ሳንዳል እግርን ቀዝቀዝ ያደርጋል።' },
      { id: 'sunglasses', label: 'መነጽር', correct: true, goodMsg: 'ድንቅ! መነጽር ዓይንን ከደማቅ ፀሐይ ይጠብቃል።' },
      { id: 'waterbottle', label: 'የውሃ ጠርሙስ', correct: true, goodMsg: 'ብልህ ምርጫ! በሞቃት ቀን ውሃ መጠጣት አስፈላጊ ነው።' },
      { id: 'gabi', label: 'ጋቢ', correct: false, goodMsg: '', badMsg: 'በ28°C ፀሐይ ጋቢ በጣም ያሞቃል — ቲሸርት ይሻላል!' },
      { id: 'beanie', label: 'ኮፍያ', correct: false, goodMsg: '', badMsg: 'የሱፍ ኮፍያ ለብርድ ነው — የፀሐይ ባርኔጣ ምረጥ!' },
      { id: 'boots', label: 'ቦት', correct: false, goodMsg: '', badMsg: 'ከባድ ቦት እግርን ያልባል — ሳንዳል ይሻላል።' },
      { id: 'gloves', label: 'ጓንት', correct: false, goodMsg: '', badMsg: 'በፀሐያማ ሙቀት ጓንት አያስፈልግም!' },
    ],
    requiredIds: ['tshirt', 'sunhat', 'sandals', 'sunglasses', 'waterbottle'],
    completeText: 'አበጀህ! ሰላም ከፀሐይ ተጠብቃለች። ወደ ሞቃቱ ቆላ እንሂድ!',
    nextLabel: 'ቀጣይ ምዕራፍ · ሞቃት ቆላ',
    lessonTitle: 'ፀሐይ ሲሆን ምን እንለብሳለን?',
    lessonBody: 'ቀኑ ሲሞቅ አየር የሚያስገባ ቀላል የጥጥ ቲሸርትና ሳንዳል ምቾት ይሰጣሉ። ባርኔጣ፣ መነጽር እና የውሃ ጠርሙስ ደግሞ ከፀሐይ ጉዳት ይጠብቁናል።',
    checklistPrompt: 'በፀሐያማ ቀን የሚያስፈልጉ ልብሶችን አክብብ፦',
  },
  {
    id: 'hot',
    scene: 'hot-lowlands',
    shortLabel: 'ቆላ',
    badge: 'ምዕራፍ 5 / 6 · ቆላ',
    tone: 'hot',
    tempC: 34,
    baseBottom: 'shorts',
    prompt: 'አያት፡ በስምጥ ሸለቆ በጣም ይሞቃል (34°C)! ለሰላም ጥላና ውሃ የሚሰጡ ነገሮችን ምረጥላት።',
    items: [
      { id: 'tshirt', label: 'ቲሸርት', correct: true, goodMsg: 'ጎበዝ! ቀላል ቲሸርት በቆላ ሙቀት ምቾት ይሰጣል።' },
      { id: 'cap', label: 'ካፕ', correct: true, goodMsg: 'በጣም ጥሩ! ካፕ ግንባርን ከጠንካራ ፀሐይ ይከላከላል።' },
      { id: 'sandals', label: 'ሳንዳል', correct: true, goodMsg: 'ትክክል! ሳንዳል አየር እንዲገባ ያደርጋል።' },
      { id: 'umbrella', label: 'ጃንጥላ', correct: true, goodMsg: 'ድንቅ! ጃንጥላ ለጠንካራ ፀሐይም እንደ ጥላ ያገለግላል!' },
      { id: 'waterbottle', label: 'የውሃ ጠርሙስ', correct: true, goodMsg: 'በጣም ጎበዝ! በ34°C ውሃ መጠጣት ወሳኝ ነው።' },
      { id: 'coat', label: 'ኮት', correct: false, goodMsg: '', badMsg: 'በ34°C ሙቀት ወፍራም ኮት አደገኛ ሙቀት ያስከትላል!' },
      { id: 'sweater', label: 'ሹራብ', correct: false, goodMsg: '', badMsg: 'ሹራብ ሙቀትን ያፍናል — ቲሸርት ይሻላል!' },
      { id: 'beanie', label: 'ኮፍያ', correct: false, goodMsg: '', badMsg: 'የሱፍ ኮፍያ ለብርድ እንጂ ለቆላ ሙቀት አይሆንም።' },
      { id: 'scarf', label: 'ስካርፍ', correct: false, goodMsg: '', badMsg: 'በከፍተኛ ሙቀት ስካርፍ አንገትን ያሞቃል።' },
    ],
    requiredIds: ['tshirt', 'cap', 'sandals', 'umbrella', 'waterbottle'],
    completeText: 'ድንቅ ጥንቃቄ! ሰላም በቆላ ሙቀት ቀዝቀዝ ብላለች። ወደ መጨረሻው ምዕራፍ እንሂድ!',
    nextLabel: 'ቀጣይ ምዕራፍ · የደጋ ምሽት',
    lessonTitle: 'በቆላ ሙቀት (34°C) እንዴት እንጠበቃለን?',
    lessonBody: 'በቆላማ ቦታዎች ጠንካራ ፀሐይና ሙቀት አለ። ቀላል ቲሸርት፣ ሳንዳል፣ ካፕ፣ የፀሐይ ጥላ (ጃንጥላ) እና የውሃ ጠርሙስ ሰውነታችንን ከድርቀት ይጠብቃሉ።',
    checklistPrompt: 'በቆላ ሙቀት የሚያስፈልጉ ልብሶችን አክብብ፦',
  },
  {
    id: 'dusk',
    scene: 'highland-dusk',
    shortLabel: 'ምሽት',
    badge: 'ምዕራፍ 6 / 6 · ምሽት',
    tone: 'dusk',
    tempC: 10,
    baseBottom: 'pants',
    prompt: 'አያት፡ መሽቶ ብርድና ዝናብ መጣ! ሰላም በሰላም እንድትገባ ሙቅና የዝናብ ልብስ ምረጥላት።',
    items: [
      { id: 'sweater', label: 'ሹራብ', correct: true, goodMsg: 'ጎበዝ! ከውስጥ ሹራብ መልበስ ሙቀትን ይይዛል።' },
      { id: 'raincoat', label: 'ካፖርት', correct: true, goodMsg: 'በጣም ጥሩ! የዝናብ ካፖርት ዝናብና ነፋስን ይከላከላል።' },
      { id: 'scarf', label: 'ስካርፍ', correct: true, goodMsg: 'ትክክል! ስካርፍ የምሽት ብርድን ከአንገት ያርቃል።' },
      { id: 'gloves', label: 'ጓንት', correct: true, goodMsg: 'ድንቅ! ጓንት በ10°C ጣቶችን ያሞቃል።' },
      { id: 'rainboots', label: 'የዝናብ ቦት', correct: true, goodMsg: 'ጎበዝ! የዝናብ ቦት ለእርጥብ መንገድ ምርጥ ነው።' },
      { id: 'umbrella', label: 'ጃንጥላ', correct: true, goodMsg: 'አበጀህ! ጃንጥላ ከምሽት ዝናብ ይጠብቃል።' },
      { id: 'sandals', label: 'ሳንዳል', correct: false, goodMsg: '', badMsg: 'በ10°C ምሽትና ዝናብ ሳንዳል እግርን ያበርዳል!' },
      { id: 'shorts', label: 'ቁምጣ', correct: false, goodMsg: '', badMsg: 'የምሽት ቅዝቃዜ ለቁምጣ አይሆንም — ረጅም ሱሪ ይሻላል።' },
      { id: 'sunglasses', label: 'መነጽር', correct: false, goodMsg: '', badMsg: 'ማታ ጨልሟል — የፀሐይ መነጽር ማየት ይከብዳል!' },
    ],
    requiredIds: ['sweater', 'raincoat', 'scarf', 'gloves', 'rainboots', 'umbrella'],
    completeText: 'አበጀህ! ስድስቱንም ምዕራፎች በድንቅ ሁኔታ ጨርሰሃል!',
    nextLabel: 'ከመጀመሪያው እንደገና ጀምር',
    lessonTitle: 'በቀዝቃዛና ዝናባማ ምሽት እንዴት እንለብሳለን?',
    lessonBody: 'ምሽት ላይ ብርድ፣ ነፋስና ዝናብ አንድ ላይ ሊመጡ ይችላሉ። ከውስጥ ሙቅ ሹራብ፣ ከውጭ የዝናብ ካፖርት፣ ስካርፍ፣ ጓንት፣ የዝናብ ቦትና ጃንጥላ አንድ ላይ ማጣመር ምርጥ ጥበቃ ይሰጣል።',
    checklistPrompt: 'በምሽት ብርድና ዝናብ የሚያስፈልጉ ልብሶችን አክብብ፦',
  },
];
