import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  CloudRain,
  Flame,
  Moon,
  RotateCcw,
  Snowflake,
  Sparkles,
  Sun,
  Volume2,
  VolumeX,
  Wind,
  X,
} from 'lucide-react';
import type { CharacterId, ClothingItemId } from '../types';
import { PHASES, type GamePhaseDef, type GamePhaseIndex, type PhaseItemDef } from '../data/phases';
import { EnvironmentScene } from './EnvironmentScene';
import { CharacterSvg, ClothingThumbnail, type CharacterMood } from './CharacterSvg';
import { ThermometerWidget } from './ThermometerWidget';
import {
  playCelebrateSound,
  playGentleWarnSound,
  playPositiveSound,
  playRemoveSound,
} from '../utils/sound';

export type { GamePhaseIndex };

interface ClothingGamePageProps {
  initialPhase?: GamePhaseIndex;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

function ToneIcon({ tone, size = 13 }: { tone: GamePhaseDef['tone']; size?: number }) {
  if (tone === 'rain') return <CloudRain size={size} />;
  if (tone === 'wind') return <Wind size={size} />;
  if (tone === 'sunny') return <Sun size={size} />;
  if (tone === 'hot') return <Flame size={size} />;
  if (tone === 'dusk') return <Moon size={size} />;
  return <Snowflake size={size} />;
}

function adaptForDawit(text: string): string {
  return text
    .replace(/ሰላምን/g, 'ዳዊትን')
    .replace(/ሰላም/g, 'ዳዊት')
    .replace(/ምረጥላት/g, 'ምረጥለት')
    .replace(/እንዳትርስ/g, 'እንዳይርስ')
    .replace(/እንድትገባ/g, 'እንዲገባ')
    .replace(/ሞቃለች/g, 'ሞቋል')
    .replace(/ደርቃለች/g, 'ደርቋል')
    .replace(/ተጠብቃለች/g, 'ተጠብቋል')
    .replace(/ብላለች/g, 'ብሏል')
    .replace(/ሰውነቷን/g, 'ሰውነቱን');
}

export function ClothingGamePage({
  initialPhase = 0,
  soundEnabled,
  onToggleSound,
}: ClothingGamePageProps) {
  const [phaseIdx, setPhaseIdx] = useState<GamePhaseIndex>(initialPhase);
  const [completedPhases, setCompletedPhases] = useState<GamePhaseIndex[]>([]);
  const [character, setCharacter] = useState<CharacterId>('selam');
  const [worn, setWorn] = useState<ClothingItemId[]>([PHASES[initialPhase].baseBottom]);
  const [wrongFlashId, setWrongFlashId] = useState<ClothingItemId | null>(null);
  const [toast, setToast] = useState<{ type: 'neutral' | 'good' | 'warn'; text: string } | null>(
    null
  );
  const [anim, setAnim] = useState<'none' | 'pop' | 'shiver' | 'celebrate'>('none');
  const [mood, setMood] = useState<CharacterMood>(initialPhase === 0 ? 'cold' : 'neutral');

  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const wrongTimerRef = useRef<number | null>(null);

  const phase = PHASES[phaseIdx];
  const matchedCount = phase.requiredIds.filter((id) => worn.includes(id)).length;
  const phaseComplete = matchedCount === phase.requiredIds.length;
  const displayPrompt = character === 'dawit' ? adaptForDawit(phase.prompt) : phase.prompt;
  const displayCompleteText =
    character === 'dawit' ? adaptForDawit(phase.completeText) : phase.completeText;

  const triggerAnim = (next: 'pop' | 'shiver') => {
    setAnim('none');
    requestAnimationFrame(() => {
      setAnim(next);
      setTimeout(() => {
        setAnim((curr) => (curr === next ? 'none' : curr));
      }, 480);
    });
  };

  const resetPhase = (nextIdx: GamePhaseIndex) => {
    if (wrongTimerRef.current) window.clearTimeout(wrongTimerRef.current);
    setWrongFlashId(null);
    setPhaseIdx(nextIdx);
    setWorn([PHASES[nextIdx].baseBottom]);
    setToast(null);
    setAnim('none');
    setMood(PHASES[nextIdx].tempC <= 10 ? 'cold' : 'neutral');
  };

  const handleToggleItem = (itemDef: PhaseItemDef) => {
    if (!itemDef.correct) {
      playGentleWarnSound(soundEnabled);
      setMood(phase.tempC <= 14 ? 'cold' : 'thinking');
      triggerAnim('shiver');
      setWrongFlashId(itemDef.id);
      if (wrongTimerRef.current) window.clearTimeout(wrongTimerRef.current);
      wrongTimerRef.current = window.setTimeout(() => setWrongFlashId(null), 1300);
      setToast({ type: 'warn', text: itemDef.badMsg ?? 'ሌላ ልብስ ሞክር!' });
      return;
    }

    if (worn.includes(itemDef.id)) {
      setWorn((prev) => prev.filter((id) => id !== itemDef.id));
      playRemoveSound(soundEnabled);
      setMood(phase.tempC <= 10 ? 'cold' : 'neutral');
      setAnim('none');
      setToast({ type: 'neutral', text: `${itemDef.label} ተወልቋል` });
      return;
    }

    const nextWorn = [...worn, itemDef.id];
    setWorn(nextWorn);
    setWrongFlashId(null);

    const allDone = phase.requiredIds.every((id) => nextWorn.includes(id));
    if (allDone) {
      playCelebrateSound(soundEnabled);
      setMood('celebrating');
      setAnim('celebrate');
      setCompletedPhases((prev) => (prev.includes(phaseIdx) ? prev : [...prev, phaseIdx]));
      setToast({ type: 'good', text: displayCompleteText });
    } else {
      playPositiveSound(soundEnabled);
      setMood('happy');
      triggerAnim('pop');
      setToast({
        type: 'good',
        text: character === 'dawit' ? adaptForDawit(itemDef.goodMsg) : itemDef.goodMsg,
      });
    }
  };

  useEffect(() => {
    return () => {
      if (wrongTimerRef.current) window.clearTimeout(wrongTimerRef.current);
    };
  }, []);

  useEffect(() => {
    setWorn([PHASES[initialPhase].baseBottom]);
    setPhaseIdx(initialPhase);
    setMood(PHASES[initialPhase].tempC <= 10 ? 'cold' : 'neutral');
    setToast(null);
    setAnim('none');
  }, [initialPhase]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      const key = e.key.toLowerCase();
      if (key >= '1' && key <= '9') {
        const idx = Number(key) - 1;
        const item = phase.items[idx];
        if (item) {
          e.preventDefault();
          btnRefs.current[idx]?.focus();
          handleToggleItem(item);
        }
        return;
      }

      if (key === 'r') {
        e.preventDefault();
        resetPhase(phaseIdx);
        return;
      }

      if (key === 'enter' && phaseComplete && document.activeElement?.tagName !== 'BUTTON') {
        e.preventDefault();
        const nextIdx = ((phaseIdx + 1) % PHASES.length) as GamePhaseIndex;
        resetPhase(nextIdx);
        return;
      }

      const activeIdx = btnRefs.current.findIndex((el) => el === document.activeElement);
      const count = phase.items.length;
      if (['arrowright', 'arrowleft', 'arrowdown', 'arrowup'].includes(key)) {
        e.preventDefault();
        const current = activeIdx === -1 ? 0 : activeIdx;
        let next = current;
        if (key === 'arrowright') next = (current + 1) % count;
        if (key === 'arrowleft') next = (current + count - 1) % count;
        if (key === 'arrowdown') next = (current + 3) % count;
        if (key === 'arrowup') next = (current + count - 3) % count;
        btnRefs.current[next]?.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const nextPhaseIdx = ((phaseIdx + 1) % PHASES.length) as GamePhaseIndex;

  return (
    <main style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {/* Compact 6-Phase Stepper (3 x 2 grid) */}
      <div className="phase-stepper" role="tablist" aria-label="የጨዋታ ምዕራፎች">
        {PHASES.map((p, idx) => {
          const isCurrent = idx === phaseIdx;
          const isDone = completedPhases.includes(idx as GamePhaseIndex);
          return (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              className={`step-pill ${isCurrent ? 'active' : ''} ${isDone ? 'done' : ''}`}
              onClick={() => resetPhase(idx as GamePhaseIndex)}
            >
              {isDone ? <Check size={12} strokeWidth={3} /> : <ToneIcon tone={p.tone} size={12} />}
              <span>{p.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Instruction Card */}
      <section className="prompt-card" aria-live="polite">
        <div className="prompt-meta">
          <span className={`phase-badge ${phase.tone}`}>
            <ToneIcon tone={phase.tone} />
            <span>{phase.badge}</span>
          </span>
          <div className="mini-controls">
            <button
              type="button"
              className="icon-pill-btn"
              onClick={() => {
                setCharacter((c) => (c === 'selam' ? 'dawit' : 'selam'));
                triggerAnim('pop');
              }}
              aria-label="ገጸ-ባሕርይ ቀይር"
            >
              {character === 'selam' ? 'ሰላም' : 'ዳዊት'}
            </button>
            <button
              type="button"
              className="icon-pill-btn"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'ድምጽ አጥፋ' : 'ድምጽ ክፈት'}
              title={soundEnabled ? 'ድምጽ አጥፋ' : 'ድምጽ ክፈት'}
            >
              {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
            </button>
          </div>
        </div>
        <p className="prompt-text">{displayPrompt}</p>
      </section>

      {/* Main Character Stage with Left Thermometer */}
      <section className="stage-card" aria-label="የገጸ-ባሕርይ መድረክ">
        <EnvironmentScene scene={phase.scene} />

        <div className="thermometer-overlay" aria-label={`ሙቀት ${phase.tempC} ዲግሪ`}>
          <ThermometerWidget tempC={phase.tempC} />
          <span className="thermo-temp">{phase.tempC}°</span>
        </div>

        <div className="goal-counter" aria-label="የተመረጡ ልብሶች">
          <Sparkles size={13} />
          <span>
            {matchedCount} / {phase.requiredIds.length}
          </span>
        </div>

        <button
          type="button"
          className={`stage-char-btn ${anim !== 'none' ? anim : ''}`}
          onClick={() => {
            playPositiveSound(soundEnabled);
            triggerAnim('pop');
          }}
          aria-label="ገጸ-ባሕርዩን ይንኩ"
        >
          <CharacterSvg character={character} worn={worn} mood={mood} />
        </button>

        {toast && (
          <div
            className={`stage-toast ${toast.type !== 'neutral' ? toast.type : ''}`}
            role="status"
          >
            {toast.text}
          </div>
        )}
      </section>

      {/* 3 × 3 Clothing Choice Buttons (Click or Keys 1–9) */}
      <section className="clothes-grid" aria-label="የልብስ ምርጫዎች">
        {phase.items.map((item, idx) => {
          const isSelected = worn.includes(item.id);
          const isWrongFlash = wrongFlashId === item.id;
          return (
            <button
              key={`${phase.id}-${item.id}`}
              ref={(el) => {
                btnRefs.current[idx] = el;
              }}
              type="button"
              className={`cloth-btn ${
                isSelected ? 'selected good' : isWrongFlash ? 'selected bad' : ''
              }`}
              onClick={() => handleToggleItem(item)}
              aria-pressed={isSelected}
            >
              <span className="cloth-key-badge" aria-hidden="true">
                {idx + 1}
              </span>
              {(isSelected || isWrongFlash) && (
                <span className="cloth-check-badge" aria-hidden="true">
                  {isSelected ? <Check size={12} strokeWidth={3} /> : <X size={12} strokeWidth={3} />}
                </span>
              )}
              <div className="cloth-thumb">
                <ClothingThumbnail itemId={item.id} />
              </div>
              <span className="cloth-label">{item.label}</span>
            </button>
          );
        })}
      </section>

      {/* Phase Transition / Reset Controls */}
      {phaseComplete ? (
        <div className="action-banner">
          <p>{displayCompleteText}</p>
          <button
            type="button"
            className={`action-btn ${phaseIdx < PHASES.length - 1 ? 'accent' : ''}`}
            onClick={() => resetPhase(nextPhaseIdx)}
          >
            {phaseIdx < PHASES.length - 1 ? (
              <>
                <span>{phase.nextLabel}</span>
                <ArrowRight size={18} />
              </>
            ) : (
              <>
                <RotateCcw size={17} />
                <span>{phase.nextLabel}</span>
              </>
            )}
          </button>
        </div>
      ) : (
        <div className="key-hint">
          ቁልፎችን (1–9) ወይም ቀስቶችን በመጠቀም ይምረጡ · R ዳግም ለማስጀመር
        </div>
      )}
    </main>
  );
}
