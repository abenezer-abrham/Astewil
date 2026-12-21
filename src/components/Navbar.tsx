import { BookOpen, Gamepad2 } from 'lucide-react';
import { AdeyLogo } from './AdeyLogo';

export type AppTab = 'games' | 'learning';

interface NavbarProps {
  activeTab: AppTab;
  onChangeTab: (tab: AppTab) => void;
}

export function Navbar({ activeTab, onChangeTab }: NavbarProps) {
  return (
    <header className="topbar">
      <button
        type="button"
        className="brand-mark"
        onClick={() => onChangeTab('games')}
        aria-label="አስተውል"
      >
        <AdeyLogo size={32} />
        <span>አስተውል</span>
      </button>

      <nav className="nav-tabs" aria-label="ዋና ማውጫ">
        <button
          type="button"
          className={`nav-tab ${activeTab === 'games' ? 'active' : ''}`}
          onClick={() => onChangeTab('games')}
          aria-current={activeTab === 'games' ? 'page' : undefined}
        >
          <Gamepad2 size={17} />
          <span>ጨዋታ</span>
        </button>
        <button
          type="button"
          className={`nav-tab ${activeTab === 'learning' ? 'active' : ''}`}
          onClick={() => onChangeTab('learning')}
          aria-current={activeTab === 'learning' ? 'page' : undefined}
        >
          <BookOpen size={17} />
          <span>ትምህርት</span>
        </button>
      </nav>
    </header>
  );
}
