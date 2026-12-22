import { useState } from 'react';
import { Navbar, type AppTab } from './components/Navbar';
import { ClothingGamePage, type GamePhaseIndex } from './components/ClothingGamePage';
import { LearningPage } from './components/LearningPage';
import { VideoPage } from './components/VideoPage';
import { PrintablePage } from './components/PrintablePage';
import { SocialMediaPlan } from './components/SocialMediaPlan';

export function App() {
  const [tab, setTab] = useState<AppTab>('games');
  const [initialPhase, setInitialPhase] = useState<GamePhaseIndex>(0);
  const [launchKey, setLaunchKey] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const handleOpenPhase = (phase: GamePhaseIndex) => {
    setInitialPhase(phase);
    setLaunchKey((k) => k + 1);
    setTab('games');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={`phone-viewport ${tab === 'print' ? 'print-mode' : ''}`}>
      <div className={`phone-app ${tab === 'print' ? 'wide-print' : tab === 'video' ? 'wide-video' : ''}`}>
        <Navbar activeTab={tab} onChangeTab={setTab} />
        <div className="tibeb-line no-print" aria-hidden="true" />

        {tab === 'games' && (
          <ClothingGamePage
            key={launchKey}
            initialPhase={initialPhase}
            soundEnabled={soundEnabled}
            onToggleSound={() => setSoundEnabled((s) => !s)}
          />
        )}

        {tab === 'learning' && (
          <LearningPage
            onOpenPhase={handleOpenPhase}
            onOpenPrint={() => {
              setTab('print');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {tab === 'video' && <VideoPage onOpenPhase={handleOpenPhase} />}

        {tab === 'print' && <PrintablePage />}
      </div>

      {tab !== 'print' && <SocialMediaPlan />}
    </div>
  );
}

export default App;
