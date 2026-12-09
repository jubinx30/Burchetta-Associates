import { Bell } from 'lucide-react';

const PAGE_TITLES = {
  cases: 'My Cases',
  messages: 'Messages',
  profile: 'Firm & Profile',
};

export function TopAppBar({ activeTab, unreadNotifs, onOpenNotifications, onGoHome }) {
  const isHome = activeTab === 'home';
  const pageTitle = PAGE_TITLES[activeTab];

  return (
    <header className="top-app-bar">
      <button
        type="button"
        className="user-greeting"
        onClick={onGoHome}
        style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', textAlign: 'left' }}
      >
        <div className="avatar-circle" title="Burchetta & Associates">
          BA
        </div>
        <div>
          {isHome && <div className="greeting-sub">Hello 👋</div>}
          <div className="greeting-name">
            {isHome ? 'Burchetta & Associates' : pageTitle}
          </div>
        </div>
      </button>

      <button
        type="button"
        className="notif-btn"
        onClick={onOpenNotifications}
        aria-label="Notifications"
      >
        <Bell size={18} strokeWidth={2} />
        {unreadNotifs > 0 && <span className="notif-badge">{unreadNotifs}</span>}
      </button>
    </header>
  );
}
