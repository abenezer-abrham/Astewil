import { BookOpen, CalendarDays, Gamepad2, PlayCircle, Printer } from 'lucide-react';
import { AdeyLogo } from './AdeyLogo';

export type AppTab = 'games' | 'learning' | 'video' | 'print' | 'plan';

interface NavbarProps {
  activeTab: AppTab;
  onChangeTab: (tab: AppTab) => void;
}

export function Navbar({ activeTab, onChangeTab }: NavbarProps) {
  return (
    <header className="topbar no-print">
      <button
        type="button"
        className="brand-mark"
        onClick={() => onChangeTab('games')}
        aria-label="አስተውል"
      >
        <AdeyLogo size={28} />
        <span>አስተውል</span>
      </button>

      <nav className="nav-tabs" aria-label="ዋና ማውጫ">
        <button
          type="button"
          className={`nav-tab ${activeTab === 'games' ? 'active' : ''}`}
          onClick={() => onChangeTab('games')}
          aria-current={activeTab === 'games' ? 'page' : undefined}
        >
          <Gamepad2 size={15} />
          <span>ጨዋታ</span>
        </button>
        <button
          type="button"
          className={`nav-tab ${activeTab === 'learning' ? 'active' : ''}`}
          onClick={() => onChangeTab('learning')}
          aria-current={activeTab === 'learning' ? 'page' : undefined}
        >
          <BookOpen size={15} />
          <span>ትምህርት</span>
        </button>
        <button
          type="button"
          className={`nav-tab ${activeTab === 'video' ? 'active' : ''}`}
          onClick={() => onChangeTab('video')}
          aria-current={activeTab === 'video' ? 'page' : undefined}
        >
          <PlayCircle size={15} />
          <span>ቪዲዮ</span>
        </button>
        <button
          type="button"
          className={`nav-tab ${activeTab === 'print' ? 'active' : ''}`}
          onClick={() => onChangeTab('print')}
          aria-current={activeTab === 'print' ? 'page' : undefined}
        >
          <Printer size={15} />
          <span>ማተሚያ</span>
        </button>
        <button
          type="button"
          className={`nav-tab ${activeTab === 'plan' ? 'active' : ''}`}
          onClick={() => onChangeTab('plan')}
          aria-current={activeTab === 'plan' ? 'page' : undefined}
        >
          <CalendarDays size={15} />
          <span>ዕቅድ</span>
        </button>
      </nav>
    </header>
  );
}
