import { ArrowRight } from 'lucide-react';
import { EnvironmentScene } from './EnvironmentScene';
import type { GamePhaseIndex } from './ClothingGamePage';

interface LearningPageProps {
  onOpenPhase: (phase: GamePhaseIndex) => void;
}

const MINI_LESSONS: {
  id: string;
  scene: 'cold-highlands' | 'rainy-kiremt' | 'breezy-bega' | 'sunny-neighborhood';
  badge: string;
  title: string;
  body: string;
  items: string[];
  phase: GamePhaseIndex;
}[] = [
  {
    id: 'cold',
    scene: 'cold-highlands',
    badge: 'ምዕራፍ 1 · ብርድ (8°C)',
    title: 'ብርድ ሲሆን ምን እንለብሳለን?',
    body: 'ጠዋት በደጋ አካባቢ ጭጋግና ብርድ ይኖራል። ሙቀታችን እንዳይወጣ ድርብ የጥጥ ጋቢ፣ ሹራብ፣ የሱፍ ኮፍያ እና ቦት ጫማ መልበስ ይጠቅመናል።',
    items: ['ሹራብ', 'ኮፍያ', 'ቦት', 'ጋቢ'],
    phase: 0,
  },
  {
    id: 'rain',
    scene: 'rainy-kiremt',
    badge: 'ምዕራፍ 2 · ዝናብ (14°C)',
    title: 'ክረምት ሲዘንብ ምን እንለብሳለን?',
    body: 'በክረምት ዝናብ መንገዱ ኩሬና ጭቃ ይሆናል። ውሃ የማያስገባ ካፖርት፣ የዝናብ ቦት እና ጃንጥላ ከውስጥ ሹራብ ጋር እንድንደርቅና እንድንሞቅ ይረዱናል።',
    items: ['ካፖርት', 'የዝናብ ቦት', 'ጃንጥላ', 'ሹራብ'],
    phase: 1,
  },
  {
    id: 'wind',
    scene: 'breezy-bega',
    badge: 'ምዕራፍ 3 · ነፋስ (16°C)',
    title: 'ነፋስና አቧራ ሲኖር ምን እንለብሳለን?',
    body: 'በነፋሻማ የበጋ ማለዳ አየሩ ቀዝቀዝ ብሎ አቧራ ያነሳል። ረጅም ሸሚዝ፣ ስካርፍ፣ ዝግ ጫማ እና ካፕ አንገትንና እግርን በደንብ ይጠብቃሉ።',
    items: ['ረጅም ሸሚዝ', 'ስካርፍ', 'ጫማ', 'ካፕ'],
    phase: 2,
  },
  {
    id: 'sunny',
    scene: 'sunny-neighborhood',
    badge: 'ምዕራፍ 4 · ፀሐይ (28°C)',
    title: 'ፀሐይ ሲሆን ምን እንለብሳለን?',
    body: 'ቀኑ ሲሞቅ አየር የሚያስገባ ቀላል የጥጥ ቲሸርትና ሳንዳል ምቾት ይሰጣሉ። ባርኔጣና የፀሐይ መነጽር ደግሞ ፊታችንን እና ዓይናችንን ከፀሐይ ይጠብቃሉ።',
    items: ['ቲሸርት', 'ባርኔጣ', 'ሳንዳል', 'መነጽር'],
    phase: 3,
  },
];

export function LearningPage({ onOpenPhase }: LearningPageProps) {
  return (
    <main className="learning-stack" aria-label="የትምህርት ካርዶች">
      {MINI_LESSONS.map((lesson) => (
        <article key={lesson.id} className="lesson-mini-card">
          <div className="lesson-mini-art">
            <EnvironmentScene scene={lesson.scene} compact />
            <span className="lesson-mini-badge">{lesson.badge}</span>
          </div>
          <div className="lesson-mini-body">
            <h2>{lesson.title}</h2>
            <p>{lesson.body}</p>
            <div className="lesson-items-row">
              {lesson.items.map((label) => (
                <span key={label} className="lesson-item-chip">
                  ✓ {label}
                </span>
              ))}
            </div>
            <button
              type="button"
              className="action-btn"
              onClick={() => onOpenPhase(lesson.phase)}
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
