import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CloudRain,
  CloudSun,
  Layers,
  Leaf,
  Mountain,
  ShieldCheck,
  Shirt,
  Sparkles,
  Sun,
} from 'lucide-react';
import type {
  AgeBand,
  CharacterId,
  ClothingItemId,
  Language,
  LessonCategoryId,
  PageId,
  WeatherSceneId,
} from '../types';
import { CLOTHING_ITEMS } from '../data/clothing';
import { UI_TEXT, t } from '../data/translations';
import { EnvironmentScene } from './EnvironmentScene';
import { CharacterSvg } from './CharacterSvg';
import { AgeBandSelector } from './AgeBandSelector';
import { playEquipSound, playRemoveSound } from '../utils/sound';

interface HomePageProps {
  language: Language;
  ageBand: AgeBand;
  onAgeBandChange: (band: AgeBand) => void;
  selectedCharacter: CharacterId;
  onCharacterChange: (char: CharacterId) => void;
  soundEnabled: boolean;
  onNavigate: (page: PageId) => void;
  onOpenGameScene: (sceneId: WeatherSceneId) => void;
  onOpenLessonCategory: (category: LessonCategoryId) => void;
}

const CATEGORY_CARDS: { id: LessonCategoryId; icon: typeof CloudSun; bg: string; color: string }[] = [
  { id: 'weather', icon: CloudSun, bg: 'var(--forest-tint)', color: 'var(--forest)' },
  { id: 'seasons', icon: Calendar, bg: 'var(--gold-tint)', color: '#7D5708' },
  { id: 'clothing', icon: Shirt, bg: 'var(--warm-red-tint)', color: 'var(--warm-red)' },
  { id: 'daily', icon: Sun, bg: 'var(--earth-tint)', color: 'var(--earth)' },
  { id: 'environment', icon: Leaf, bg: 'var(--forest-tint)', color: 'var(--forest-soft)' },
];

type PreviewSceneId = 'cold-highlands' | 'sunny-neighborhood' | 'rainy-kiremt';

const HERO_PRESETS: {
  id: PreviewSceneId;
  temp: string;
  label: Record<Language, string>;
  title: Record<Language, string>;
  sub: Record<Language, string>;
  defaultOutfit: ClothingItemId[];
  quickItems: ClothingItemId[];
  icon: typeof Mountain;
}[] = [
  {
    id: 'cold-highlands',
    temp: '8°C',
    label: { en: 'Cold', am: 'ብርድ', om: 'Qorra' },
    title: { en: 'Highland Morning · Entoto', am: 'የደጋ ማለዳ · እንጦጦ', om: 'Ganama Baddaa · Entootoo' },
    sub: { en: 'Tap items below to dress live!', am: 'ልብሶችን በመንካት ይሞክሩ!', om: 'Uffata tuqii yaali!' },
    defaultOutfit: ['gabi', 'scarf', 'pants', 'boots', 'beanie'],
    quickItems: ['gabi', 'coat', 'sweater', 'scarf', 'beanie'],
    icon: Mountain,
  },
  {
    id: 'sunny-neighborhood',
    temp: '27°C',
    label: { en: 'Sunny', am: 'ፀሐይ', om: 'Aduu' },
    title: { en: 'Sunny Afternoon · Neighborhood', am: 'ፀሐያማ ከሰዓት · ሰፈር', om: 'Guyyaa Aduu · Ollaa' },
    sub: { en: 'Try cool Habesha cotton & shade!', am: 'ቀዝቃዛ የጥጥ ልብስና ባርኔጣ ይሞክሩ!', om: 'Uffata jirbii fi kofiyyaa yaali!' },
    defaultOutfit: ['tshirt', 'shorts', 'sandals', 'sunhat'],
    quickItems: ['tshirt', 'sunhat', 'sunglasses', 'shorts', 'sandals'],
    icon: Sun,
  },
  {
    id: 'rainy-kiremt',
    temp: '14°C',
    label: { en: 'Rainy', am: 'ዝናብ', om: 'Rooba' },
    title: { en: 'Rainy Kiremt · Street', am: 'ዝናባማ ክረምት · መንገድ', om: 'Rooba Gannaa · Karaa' },
    sub: { en: 'Layer rain gear to stay dry!', am: 'ከዝናብ ለመከላከል ይልበሱ!', om: 'Rooba irraa of eeguuf uffadhu!' },
    defaultOutfit: ['raincoat', 'pants', 'rainboots', 'umbrella'],
    quickItems: ['raincoat', 'umbrella', 'rainboots', 'sweater', 'pants'],
    icon: CloudRain,
  },
];

const AGE_DESCRIPTIONS: Record<AgeBand, Record<Language, string>> = {
  '6-9': {
    en: '3 friendly weather scenes · Simple visual choices',
    am: '3 ቀላል የአየር ሁኔታዎች · ግልጽ ምስላዊ ምርጫዎች',
    om: 'Haalawwan qilleensaa 3 · Filannoo mul’ataa salphaa',
  },
  '10-14': {
    en: '5 Ethiopian weather scenes · Wind, rain & layering tips',
    am: '5 የኢትዮጵያ የአየር ሁኔታዎች · የነፋስ፣ የዝናብና የልብስ ምክሮች',
    om: 'Haalawwan Itoophiyaa 5 · Gorsa qilleensaa fi roobaa',
  },
  '15-19': {
    en: 'All 6 scenarios · Multi-factor UV, wind & thermal challenges',
    am: 'ሁሉም 6 ሁኔታዎች · የUV፣ የነፋስና የሙቀት ፈተናዎች',
    om: 'Haalawwan 6 hunda · Qormaata UV, qilleensaa fi ho’aa',
  },
};

export function HomePage({
  language,
  ageBand,
  onAgeBandChange,
  selectedCharacter,
  onCharacterChange,
  soundEnabled,
  onNavigate,
  onOpenGameScene,
  onOpenLessonCategory,
}: HomePageProps) {
  const [heroScene, setHeroScene] = useState<PreviewSceneId>('cold-highlands');
  const [heroWorn, setHeroWorn] = useState<ClothingItemId[]>(HERO_PRESETS[0].defaultOutfit);
  const [bounce, setBounce] = useState(false);

  const preset = HERO_PRESETS.find((p) => p.id === heroScene) ?? HERO_PRESETS[0];

  const triggerBounce = () => {
    setBounce(false);
    requestAnimationFrame(() => {
      setBounce(true);
      setTimeout(() => setBounce(false), 380);
    });
  };

  const handleSelectScene = (id: PreviewSceneId) => {
    const next = HERO_PRESETS.find((p) => p.id === id);
    if (!next) return;
    setHeroScene(id);
    setHeroWorn(next.defaultOutfit);
    playEquipSound(soundEnabled);
    triggerBounce();
  };

  const handleToggleHeroItem = (itemId: ClothingItemId) => {
    const item = CLOTHING_ITEMS[itemId];
    if (heroWorn.includes(itemId)) {
      setHeroWorn((prev) => prev.filter((id) => id !== itemId));
      playRemoveSound(soundEnabled);
    } else {
      setHeroWorn((prev) => {
        const filtered = prev.filter((wornId) => {
          const wornItem = CLOTHING_ITEMS[wornId];
          if (itemId === 'sunglasses') return wornId !== 'sunglasses';
          if (wornId === 'sunglasses') return true;
          return wornItem.slot !== item.slot;
        });
        return [...filtered, itemId];
      });
      playEquipSound(soundEnabled);
    }
    triggerBounce();
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">
            <Sparkles size={14} />
            {t(UI_TEXT.home.eyebrow, language)}
          </span>
          <h1>
            {t(UI_TEXT.home.heroTitleStart, language)}{' '}
            <span>{t(UI_TEXT.home.heroTitleAccent, language)}</span>
          </h1>
          <p className="hero-lead">{t(UI_TEXT.home.heroLead, language)}</p>

          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => onOpenGameScene(heroScene)}>
              {t(UI_TEXT.home.playNow, language)}
              <ArrowRight size={18} />
            </button>
            <button className="btn btn-secondary" onClick={() => onNavigate('learning')}>
              <BookOpen size={17} />
              {t(UI_TEXT.home.exploreLessons, language)}
            </button>
          </div>

          <div className="hero-meta-row" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 10 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
              <span className="hero-meta-label">{t(UI_TEXT.ageBands.label, language)}:</span>
              <AgeBandSelector value={ageBand} onChange={onAgeBandChange} language={language} />
            </div>
            <span style={{ fontSize: '0.84rem', color: 'var(--forest)', fontWeight: 600 }}>
              {t(AGE_DESCRIPTIONS[ageBand], language)}
            </span>
          </div>
        </div>

        {/* Interactive Hero Live Try-On Card */}
        <div className="hero-interactive-wrap">
          <div className="hero-visual">
            <EnvironmentScene scene={heroScene} />

            {/* Top quick weather & character switcher */}
            <div className="hero-top-controls">
              <div className="hero-scene-pills" role="group" aria-label="Switch preview weather">
                {HERO_PRESETS.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    className={`hero-scene-pill ${heroScene === id ? 'active' : ''}`}
                    onClick={() => handleSelectScene(id)}
                    aria-pressed={heroScene === id}
                  >
                    <Icon size={13} />
                    <span>{t(label, language)}</span>
                  </button>
                ))}
              </div>

              <div className="char-toggle" role="group" aria-label="Choose character">
                <button
                  className={selectedCharacter === 'selam' ? 'active' : ''}
                  onClick={() => {
                    onCharacterChange('selam');
                    triggerBounce();
                  }}
                >
                  {language === 'am' ? 'ሰላም' : 'Selam'}
                </button>
                <button
                  className={selectedCharacter === 'dawit' ? 'active' : ''}
                  onClick={() => {
                    onCharacterChange('dawit');
                    triggerBounce();
                  }}
                >
                  {language === 'am' ? 'ዳዊት' : 'Dawit'}
                </button>
              </div>
            </div>

            {/* Interactive character — clicking makes them react! */}
            <button
              type="button"
              className={`hero-char-btn ${bounce ? 'pop' : ''}`}
              onClick={() => {
                playEquipSound(soundEnabled);
                triggerBounce();
              }}
              aria-label="Open full dressing game or bounce character"
            >
              <CharacterSvg character={selectedCharacter} worn={heroWorn} mood="happy" />
            </button>

            <div className="hero-visual-badge">
              <div>
                <strong style={{ display: 'block', fontSize: '0.9rem' }}>
                  {t(preset.title, language)}
                </strong>
                <span className="hero-badge-sub">{t(preset.sub, language)}</span>
              </div>
              <span className="hero-badge-temp">{preset.temp}</span>
            </div>
          </div>

          {/* Instant tap-to-try clothing bar right below the hero stage */}
          <div className="hero-quick-try" role="group" aria-label="Quick try-on clothes">
            {preset.quickItems.map((itemId) => {
              const active = heroWorn.includes(itemId);
              return (
                <button
                  key={itemId}
                  className={`hero-try-chip ${active ? 'active' : ''}`}
                  onClick={() => handleToggleHeroItem(itemId)}
                  aria-pressed={active}
                >
                  {active ? '✓ ' : '+ '}
                  {t(CLOTHING_ITEMS[itemId].name, language)}
                </button>
              );
            })}
            <button
              className="hero-try-chip cta"
              onClick={() => onOpenGameScene(heroScene)}
            >
              {language === 'am' ? 'ሙሉ ጨዋታ →' : language === 'om' ? 'Tapha Guutuu →' : 'Full Game →'}
            </button>
          </div>
        </div>
      </section>

      {/* Three Design Pillars */}
      <section className="pillars-grid" aria-label="Educational philosophy">
        <div className="card pillar-card">
          <div className="pillar-icon" style={{ background: 'var(--forest-tint)', color: 'var(--forest)' }}>
            <Mountain size={22} />
          </div>
          <h3>{t(UI_TEXT.home.pillar1Title, language)}</h3>
          <p>{t(UI_TEXT.home.pillar1Body, language)}</p>
        </div>
        <div className="card pillar-card">
          <div className="pillar-icon" style={{ background: 'var(--gold-tint)', color: '#7D5708' }}>
            <Layers size={22} />
          </div>
          <h3>{t(UI_TEXT.home.pillar2Title, language)}</h3>
          <p>{t(UI_TEXT.home.pillar2Body, language)}</p>
        </div>
        <div className="card pillar-card">
          <div className="pillar-icon" style={{ background: 'var(--warm-red-tint)', color: 'var(--warm-red)' }}>
            <ShieldCheck size={22} />
          </div>
          <h3>{t(UI_TEXT.home.pillar3Title, language)}</h3>
          <p>{t(UI_TEXT.home.pillar3Body, language)}</p>
        </div>
      </section>

      {/* Featured Primary Activity */}
      <section className="home-section">
        <div className="card featured-game-card">
          <button
            type="button"
            className="featured-game-art"
            style={{ border: 'none', padding: 0, cursor: 'pointer', display: 'block', width: '100%' }}
            onClick={() => onOpenGameScene('rainy-kiremt')}
            aria-label="Play Rainy Kiremt dressing scenario"
          >
            <EnvironmentScene scene="rainy-kiremt" />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center',
                paddingBottom: 8,
                paddingTop: 18,
                pointerEvents: 'none',
              }}
            >
              <CharacterSvg
                character="dawit"
                worn={['raincoat', 'pants', 'rainboots', 'umbrella']}
                mood="happy"
              />
            </div>
          </button>
          <div className="featured-game-body">
            <span className="eyebrow" style={{ alignSelf: 'flex-start' }}>
              {t(UI_TEXT.home.featuredEyebrow, language)}
            </span>
            <h3>{t(UI_TEXT.home.featuredTitle, language)}</h3>
            <p>{t(UI_TEXT.home.featuredBody, language)}</p>
            <div className="featured-chips">
              <span className="chip">{t(UI_TEXT.home.featuredChip1, language)}</span>
              <span className="chip">{t(UI_TEXT.home.featuredChip2, language)}</span>
              <span className="chip">{t(UI_TEXT.home.featuredChip3, language)}</span>
            </div>
            <div style={{ marginTop: 8 }}>
              <button className="btn btn-accent" onClick={() => onOpenGameScene('rainy-kiremt')}>
                {t(UI_TEXT.home.playNow, language)}
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Categories Grid */}
      <section className="home-section">
        <div className="home-section-head">
          <div>
            <h2>{t(UI_TEXT.home.categoriesTitle, language)}</h2>
            <p style={{ color: 'var(--charcoal-muted)', marginTop: 4 }}>
              {t(UI_TEXT.home.categoriesSub, language)}
            </p>
          </div>
          <button className="btn btn-secondary btn-sm" onClick={() => onNavigate('learning')}>
            {t(UI_TEXT.home.exploreLessons, language)}
          </button>
        </div>

        <div className="category-grid">
          {CATEGORY_CARDS.map(({ id, icon: Icon, bg, color }) => (
            <button
              key={id}
              className="category-tile"
              onClick={() => onOpenLessonCategory(id)}
            >
              <div className="pillar-icon" style={{ background: bg, color, width: 40, height: 40 }}>
                <Icon size={20} />
              </div>
              <h4>{t(UI_TEXT.categories[id], language)}</h4>
              <p style={{ color: 'var(--forest)', fontWeight: 700, fontSize: '0.78rem' }}>
                {t(UI_TEXT.nav.learning, language)} →
              </p>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
