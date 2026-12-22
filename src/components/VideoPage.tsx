import { ArrowRight, PlayCircle } from 'lucide-react';
import type { GamePhaseIndex } from '../data/phases';

interface VideoPageProps {
  onOpenPhase: (phase: GamePhaseIndex) => void;
}

export function VideoPage({ onOpenPhase }: VideoPageProps) {
  const videoSrc = `${import.meta.env.BASE_URL}videos/lesson.mp4`;

  return (
    <main className="video-stack" aria-label="የትምህርት ቪዲዮ">
      <section className="video-card">
        <div className="video-card-head">
          <span className="video-badge">
            <PlayCircle size={14} />
            <span>የትምህርት ቪዲዮ</span>
          </span>
          <h1>ስለ አየር ሁኔታና ልብሶች እንማር</h1>
          <p>ቪዲዮውን ተመልክተው በጨዋታው ውስጥ ትክክለኛ ልብሶችን ይምረጡ!</p>
        </div>

        <div className="video-frame">
          <video
            src={videoSrc}
            controls
            playsInline
            preload="metadata"
            aria-label="የአስተውል ትምህርታዊ ቪዲዮ"
          >
            የእርስዎ አሳሽ ቪዲዮ ማጫወት አይችልም።
          </video>
        </div>

        <div className="video-card-foot">
          <button
            type="button"
            className="action-btn accent"
            onClick={() => onOpenPhase(0)}
          >
            <span>አሁን በጨዋታ ሞክር</span>
            <ArrowRight size={17} />
          </button>
        </div>
      </section>
    </main>
  );
}
