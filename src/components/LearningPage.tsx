import { ArrowRight, Printer } from 'lucide-react';
import { PHASES, type GamePhaseIndex } from '../data/phases';
import { EnvironmentScene } from './EnvironmentScene';

interface LearningPageProps {
  onOpenPhase: (phase: GamePhaseIndex) => void;
  onOpenPrint: () => void;
}

export function LearningPage({ onOpenPhase, onOpenPrint }: LearningPageProps) {
  return (
    <main className="learning-stack" aria-label="የትምህርት ካርዶች">
      <div className="print-callout-card">
        <div>
          <h2>የሚታተም መልመጃ ወረቀት</h2>
          <p>ልጆች የሚስማሙትን ልብሶች በእርሳስ የሚያከብቡበት ስዕላዊ ገጾች</p>
        </div>
        <button type="button" className="action-btn accent" onClick={onOpenPrint}>
          <Printer size={16} />
          <span>ማተሚያ ክፈት</span>
        </button>
      </div>

      {PHASES.map((phase, idx) => (
        <article key={phase.id} className="lesson-mini-card">
          <div className="lesson-mini-art">
            <EnvironmentScene scene={phase.scene} compact />
            <span className="lesson-mini-badge">
              {phase.badge} ({phase.tempC}°C)
            </span>
          </div>
          <div className="lesson-mini-body">
            <h2>{phase.lessonTitle}</h2>
            <p>{phase.lessonBody}</p>
            <div className="lesson-items-row">
              {phase.items
                .filter((i) => i.correct)
                .map((item) => (
                  <span key={item.id} className="lesson-item-chip">
                    ✓ {item.label}
                  </span>
                ))}
            </div>
            <button
              type="button"
              className="action-btn"
              onClick={() => onOpenPhase(idx as GamePhaseIndex)}
              style={{ marginTop: 4 }}
            >
              <span>በጨዋታ ሞክር</span>
              <ArrowRight size={17} />
            </button>
          </div>
        </article>
      ))}
    </main>
  );
}
