import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, HelpCircle, RotateCcw, Star, XCircle } from 'lucide-react';
import type { AgeBand, Language } from '../types';
import { QUIZ_QUESTIONS } from '../data/quizzes';
import { UI_TEXT, t } from '../data/translations';
import { EnvironmentScene } from './EnvironmentScene';
import { AgeBandSelector } from './AgeBandSelector';
import { playCelebrateSound, playGentleWarnSound, playPositiveSound } from '../utils/sound';

interface ChallengesPageProps {
  language: Language;
  ageBand: AgeBand;
  onAgeBandChange: (band: AgeBand) => void;
  soundEnabled: boolean;
  onQuizFinish: (ageBand: AgeBand, correctCount: number) => void;
}

const BAND_ORDER: Record<AgeBand, number> = {
  '6-9': 1,
  '10-14': 2,
  '15-19': 3,
};

export function ChallengesPage({
  language,
  ageBand,
  onAgeBandChange,
  soundEnabled,
  onQuizFinish,
}: ChallengesPageProps) {
  const questions = useMemo(() => {
    const rank = BAND_ORDER[ageBand];
    return QUIZ_QUESTIONS.filter((q) => BAND_ORDER[q.minAgeBand] <= rank);
  }, [ageBand]);

  const [idx, setIdx] = useState(0);
  const [selectedOptId, setSelectedOptId] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const safeIdx = idx < questions.length ? idx : 0;
  const currentQ = questions[safeIdx];
  const selectedOpt = currentQ.options.find((o) => o.id === selectedOptId) ?? null;

  const handleRestart = (nextBand?: AgeBand) => {
    if (nextBand) onAgeBandChange(nextBand);
    setIdx(0);
    setSelectedOptId(null);
    setCorrectCount(0);
    setFinished(false);
  };

  const handleSelectOption = (optionId: string) => {
    if (selectedOptId !== null) return;
    setSelectedOptId(optionId);
    const chosen = currentQ.options.find((o) => o.id === optionId);
    if (chosen?.isCorrect) {
      setCorrectCount((c) => c + 1);
      playPositiveSound(soundEnabled);
    } else {
      playGentleWarnSound(soundEnabled);
    }
  };

  const handleNext = () => {
    if (safeIdx + 1 >= questions.length) {
      setFinished(true);
      playCelebrateSound(soundEnabled);
      onQuizFinish(ageBand, correctCount);
    } else {
      setIdx(safeIdx + 1);
      setSelectedOptId(null);
    }
  };

  const pct = finished
    ? 100
    : Math.round(((safeIdx + (selectedOptId ? 1 : 0)) / questions.length) * 100);

  return (
    <div>
      <div className="section-header">
        <div>
          <span className="eyebrow">
            <HelpCircle size={14} />
            {t(UI_TEXT.challenges.eyebrow, language)}
          </span>
          <h1>{t(UI_TEXT.challenges.title, language)}</h1>
          <p>{t(UI_TEXT.challenges.subtitle, language)}</p>
        </div>
        <AgeBandSelector value={ageBand} onChange={handleRestart} language={language} />
      </div>

      <div className="card quiz-shell">
        <div className="quiz-progress-bar">
          <div className="quiz-progress-fill" style={{ width: `${pct}%` }} />
        </div>

        {finished ? (
          <div className="quiz-body" style={{ textAlign: 'center', alignItems: 'center', padding: 40 }}>
            <div style={{ display: 'flex', gap: 8 }}>
              {[1, 2, 3].map((n) => (
                <Star
                  key={n}
                  size={34}
                  fill={correctCount >= Math.ceil((n / 3) * questions.length) ? '#D9A426' : 'none'}
                  color="#9C710A"
                />
              ))}
            </div>
            <h2 style={{ fontSize: '2rem' }}>{t(UI_TEXT.challenges.resultTitle, language)}</h2>
            <p style={{ fontSize: '1.08rem', color: 'var(--charcoal-muted)' }}>
              {t(UI_TEXT.challenges.correctCount, language)}:{' '}
              <strong style={{ color: 'var(--forest)' }}>
                {correctCount} / {questions.length}
              </strong>
            </p>
            <button className="btn btn-primary" onClick={() => handleRestart()}>
              <RotateCcw size={17} />
              {t(UI_TEXT.challenges.retake, language)}
            </button>
          </div>
        ) : (
          <>
            <div className="quiz-scene-banner">
              <EnvironmentScene scene={currentQ.scene} compact />
              <span className="lesson-cat-badge">
                {t(UI_TEXT.challenges.questionOf, language)} {safeIdx + 1} / {questions.length}
              </span>
            </div>

            <div className="quiz-body">
              <h2 style={{ fontSize: '1.38rem' }}>{t(currentQ.question, language)}</h2>

              <div className="quiz-options">
                {currentQ.options.map((opt) => {
                  const isChosen = selectedOptId === opt.id;
                  let cls = 'quiz-option';
                  if (selectedOptId !== null) {
                    if (opt.isCorrect) cls += ' correct';
                    else if (isChosen && !opt.isCorrect) cls += ' incorrect';
                  }
                  return (
                    <button
                      key={opt.id}
                      className={cls}
                      onClick={() => handleSelectOption(opt.id)}
                      disabled={selectedOptId !== null}
                    >
                      {selectedOptId !== null && opt.isCorrect && <CheckCircle2 size={18} style={{ flexShrink: 0 }} />}
                      {selectedOptId !== null && isChosen && !opt.isCorrect && <XCircle size={18} style={{ flexShrink: 0 }} />}
                      <span>{t(opt.label, language)}</span>
                    </button>
                  );
                })}
              </div>

              {selectedOpt && (
                <div className={`quiz-feedback ${selectedOpt.isCorrect ? 'correct' : 'incorrect'}`}>
                  <strong style={{ display: 'block', marginBottom: 4 }}>
                    {t(selectedOpt.feedback, language)}
                  </strong>
                  <span>{t(currentQ.explanation, language)}</span>
                </div>
              )}

              {selectedOptId !== null && (
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button className="btn btn-primary" onClick={handleNext}>
                    {safeIdx + 1 >= questions.length
                      ? t(UI_TEXT.challenges.finishQuiz, language)
                      : t(UI_TEXT.challenges.nextQuestion, language)}
                    <ArrowRight size={17} />
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
