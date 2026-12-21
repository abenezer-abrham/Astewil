export type Language = 'en' | 'am' | 'om';

export type AgeBand = '6-9' | '10-14' | '15-19';

export type PageId = 'home' | 'learning' | 'games' | 'challenges' | 'progress';

export type CharacterId = 'selam' | 'dawit';

export type WeatherSceneId =
  | 'cold-highlands'
  | 'sunny-neighborhood'
  | 'rainy-kiremt'
  | 'breezy-bega'
  | 'hot-lowlands'
  | 'highland-dusk';

export type ClothingSlot =
  | 'head'
  | 'innerTop'
  | 'midTop'
  | 'outerTop'
  | 'neck'
  | 'hands'
  | 'bottom'
  | 'feet'
  | 'accessory';

export type ClothingItemId =
  | 'beanie'
  | 'sunhat'
  | 'cap'
  | 'tshirt'
  | 'longsleeve'
  | 'sweater'
  | 'coat'
  | 'raincoat'
  | 'gabi'
  | 'scarf'
  | 'gloves'
  | 'shorts'
  | 'pants'
  | 'rainboots'
  | 'boots'
  | 'sandals'
  | 'sneakers'
  | 'umbrella'
  | 'sunglasses'
  | 'waterbottle';

export type LocalizedText = Record<Language, string>;

export interface ClothingItem {
  id: ClothingItemId;
  slot: ClothingSlot;
  name: LocalizedText;
  shortDesc: LocalizedText;
  warmth: number; // -1 (cooling) to 3 (very warm)
  waterproof?: boolean;
  sunProtection?: boolean;
  windProtection?: boolean;
  minAgeBand?: AgeBand;
  /** Which card group tab/section it belongs to */
  group: 'head' | 'tops' | 'bottomsFeet' | 'accessories';
  /** Cropped SVG viewBox for crisp 1:1 card thumbnail reusing the exact character art */
  thumbViewBox: string;
}

export interface WeatherScenario {
  id: WeatherSceneId;
  title: LocalizedText;
  subtitle: LocalizedText;
  instruction: LocalizedText;
  shortInstruction: LocalizedText;
  advancedBrief: LocalizedText;
  locationLabel: LocalizedText;
  temperatureC: number;
  humidityPct: number;
  windKmh: number;
  uvLevel: 'Low' | 'Moderate' | 'High' | 'Very High';
  rainChancePct: number;
  conditionLabel: LocalizedText;
  minAgeBand: AgeBand;
  /** Items shown in the tray for this scenario (or age band filter) */
  availableItems: ClothingItemId[];
  /** Each requirement group is satisfied if at least one listed item is worn */
  essentialGroups: {
    id: string;
    label: LocalizedText;
    anyOf: ClothingItemId[];
    hint: LocalizedText;
  }[];
  /** Bonus recommended items for 3-star mastery (especially for older learners) */
  bonusAnyOf: ClothingItemId[];
  /** Items clearly unsuitable for this weather (triggers gentle educational warning) */
  discouragedItems: Partial<Record<ClothingItemId, LocalizedText>>;
  /** Items that are ideal (triggers cheerful micro-feedback when picked) */
  idealItems: ClothingItemId[];
  celebrationMessage: LocalizedText;
  learningTakeaway: LocalizedText;
  accentColor: string;
}

export type LessonCategoryId =
  | 'weather'
  | 'seasons'
  | 'clothing'
  | 'daily'
  | 'environment';

export interface Lesson {
  id: string;
  category: LessonCategoryId;
  title: LocalizedText;
  summary: LocalizedText;
  explanation: Record<AgeBand, LocalizedText>;
  didYouKnow: LocalizedText;
  scenePreview: WeatherSceneId;
  keyTakeaways: LocalizedText[];
}

export interface QuizQuestion {
  id: string;
  minAgeBand: AgeBand;
  scene: WeatherSceneId;
  question: LocalizedText;
  options: {
    id: string;
    label: LocalizedText;
    isCorrect: boolean;
    feedback: LocalizedText;
  }[];
  explanation: LocalizedText;
}

export interface AchievementDef {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  icon: 'sun' | 'cloud-rain' | 'mountain' | 'layers' | 'book' | 'award';
}

export interface ProgressState {
  stars: number;
  completedScenarios: Partial<Record<WeatherSceneId, number>>; // stars earned 1-3
  completedLessons: string[];
  bestQuizScore: Partial<Record<AgeBand, number>>; // count correct
  quizAttempts: number;
  triedGabi: boolean;
  unlockedAchievements: string[];
  selectedCharacter: CharacterId;
  soundEnabled: boolean;
}
