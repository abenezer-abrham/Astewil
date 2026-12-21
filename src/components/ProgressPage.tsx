import {
  Award,
  BookOpen,
  CloudRain,
  Layers,
  Mountain,
  RotateCcw,
  Star,
  Sun,
} from 'lucide-react';
import type { Language, PageId, ProgressState } from '../types';
import { WEATHER_SCENARIOS } from '../data/scenarios';
import { LESSONS } from '../data/lessons';
import { ACHIEVEMENTS } from '../data/achievements';
import { UI_TEXT, t } from '../data/translations';

interface ProgressPageProps {
  language: Language;
  progress: ProgressState;
  onReset: () => void;
  onNavigate: (page: PageId) => void;
}

const BADGE_ICONS = {
  sun: Sun,
  'cloud-rain': CloudRain,
  mountain: Mountain,
  layers: Layers,
  book: BookOpen,
  award: Award,
};

export function ProgressPage({ language, progress, onReset, onNavigate }: ProgressPageProps) {
  const completedScenesCount = Object.keys(progress.completedScenarios).length;
  const totalScenes = WEATHER_SCENARIOS.length;
  const lessonsCount = progress.completedLessons.length;
  const totalLessons = LESSONS.length;
  const badgesCount = progress.unlockedAchievements.length;

  const handleReset = () => {
    if (window.confirm(t(UI_TEXT.progress.resetConfirm, language))) {
      onReset();
    }
  };

  return (
    <div>
      <div className="section-header">
        <div>
          <span className="eyebrow">
            <Award size={14} />
            {t(UI_TEXT.progress.eyebrow, language)}
          </span>
          <h1>{t(UI_TEXT.progress.title, language)}</h1>
          <p>{t(UI_TEXT.progress.subtitle, language)}</p>
        </div>
        <button className="btn btn-secondary btn-sm" onClick={handleReset}>
          <RotateCcw size={14} />
          {t(UI_TEXT.progress.resetBtn, language)}
        </button>
      </div>

      {/* Stat Cards */}
      <div className="stats-grid">
        <div className="card stat-card">
          <span className="stat-label">{t(UI_TEXT.progress.totalStars, language)}</span>
          <span className="stat-value" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Star size={26} fill="#D9A426" color="#9C710A" />
            {progress.stars}
          </span>
        </div>
        <div className="card stat-card">
          <span className="stat-label">{t(UI_TEXT.progress.scenariosDone, language)}</span>
          <span className="stat-value">
            {completedScenesCount}/{totalScenes}
          </span>
        </div>
        <div className="card stat-card">
          <span className="stat-label">{t(UI_TEXT.progress.lessonsDone, language)}</span>
          <span className="stat-value">
            {lessonsCount}/{totalLessons}
          </span>
        </div>
        <div className="card stat-card">
          <span className="stat-label">{t(UI_TEXT.progress.achievementsUnlocked, language)}</span>
          <span className="stat-value">
            {badgesCount}/{ACHIEVEMENTS.length}
          </span>
        </div>
      </div>

      <div className="progress-grid">
        {/* Progress Breakdown */}
        <section className="card progress-card">
          <h2 style={{ fontSize: '1.35rem' }}>{t(UI_TEXT.progress.breakdownTitle, language)}</h2>

          <div className="progress-row">
            <div className="progress-row-head">
              <span>{t(UI_TEXT.progress.scenariosDone, language)}</span>
              <span>{Math.round((completedScenesCount / totalScenes) * 100)}%</span>
            </div>
            <div className="meter">
              <div
                className="meter-fill"
                style={{ width: `${(completedScenesCount / totalScenes) * 100}%` }}
              />
            </div>
          </div>

          <div className="progress-row">
            <div className="progress-row-head">
              <span>{t(UI_TEXT.progress.lessonsDone, language)}</span>
              <span>{Math.round((lessonsCount / totalLessons) * 100)}%</span>
            </div>
            <div className="meter">
              <div
                className="meter-fill gold"
                style={{ width: `${(lessonsCount / totalLessons) * 100}%` }}
              />
            </div>
          </div>

          <div className="progress-row">
            <div className="progress-row-head">
              <span>{t(UI_TEXT.progress.achievementsUnlocked, language)}</span>
              <span>{Math.round((badgesCount / ACHIEVEMENTS.length) * 100)}%</span>
            </div>
            <div className="meter">
              <div
                className="meter-fill red"
                style={{ width: `${(badgesCount / ACHIEVEMENTS.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Per-scenario checklist */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
            {WEATHER_SCENARIOS.map((scene) => {
              const earned = progress.completedScenarios[scene.id] ?? 0;
              return (
                <div
                  key={scene.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '10px 12px',
                    borderRadius: 12,
                    background: earned > 0 ? 'var(--forest-tint)' : 'var(--cream)',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                  }}
                >
                  <span>
                    {scene.temperatureC}°C · {t(scene.title, language)}
                  </span>
                  <span style={{ display: 'flex', gap: 2 }}>
                    {[1, 2, 3].map((n) => (
                      <Star
                        key={n}
                        size={14}
                        fill={n <= earned ? '#D9A426' : 'none'}
                        color={n <= earned ? '#9C710A' : '#B7B2A7'}
                      />
                    ))}
                  </span>
                </div>
              );
            })}
          </div>

          <button
            className="btn btn-primary btn-sm"
            style={{ alignSelf: 'flex-start' }}
            onClick={() => onNavigate('games')}
          >
            {t(UI_TEXT.progress.playMissing, language)}
          </button>
        </section>

        {/* Achievements */}
        <section className="card progress-card">
          <h2 style={{ fontSize: '1.35rem' }}>{t(UI_TEXT.progress.badgesTitle, language)}</h2>
          <div className="achievements-grid">
            {ACHIEVEMENTS.map((ach) => {
              const unlocked = progress.unlockedAchievements.includes(ach.id);
              const Icon = BADGE_ICONS[ach.icon];
              return (
                <div key={ach.id} className={`achievement-tile ${unlocked ? 'unlocked' : ''}`}>
                  <div className="achievement-icon">
                    <Icon size={18} />
                  </div>
                  <div>
                    <h4>{t(ach.title, language)}</h4>
                    <p>{t(ach.description, language)}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
