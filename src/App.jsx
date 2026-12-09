import { useMemo, useState } from 'react';
import { Home, Briefcase, MessageCircle, User } from 'lucide-react';
import {
  CATEGORIES,
  PRACTICE_CARDS,
  INITIAL_CASES,
  INITIAL_MESSAGES,
  INITIAL_NOTIFICATIONS,
} from './data/burchettaData';
import { StatusBar } from './components/StatusBar';
import { TopAppBar } from './components/TopAppBar';
import { HomeView } from './components/HomeView';
import { CasesView } from './components/CasesView';
import { MessagesView } from './components/MessagesView';
import { ProfileView } from './components/ProfileView';
import {
  PracticeDetailSheet,
  ConsultationSheet,
  OfficeMapSheet,
  NotificationsSheet,
  FilterSheet,
} from './components/Sheets';

export function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeSegment, setActiveSegment] = useState('all');
  const [jurisdiction, setJurisdiction] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortMode, setSortMode] = useState('featured');

  const [savedIds, setSavedIds] = useState(['complex-litigation']);
  const [cases, setCases] = useState(INITIAL_CASES);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

  const [detailCard, setDetailCard] = useState(null);
  const [consultModal, setConsultModal] = useState({ open: false, card: null });
  const [mapModal, setMapModal] = useState({ open: false, officeId: 'ny' });
  const [notifOpen, setNotifOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  const filteredCards = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = PRACTICE_CARDS.filter((item) => {
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (activeSegment !== 'all' && item.segment !== activeSegment) return false;
      if (jurisdiction !== 'all' && item.officeId !== jurisdiction) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.meta.lead.toLowerCase().includes(q)
      );
    });

    if (sortMode === 'alpha') {
      list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }, [activeCategory, activeSegment, jurisdiction, searchQuery, sortMode]);

  const savedCards = useMemo(
    () => PRACTICE_CARDS.filter((c) => savedIds.includes(c.id)),
    [savedIds]
  );

  const unreadNotifs = notifications.filter((n) => n.unread).length;

  const handleToggleSave = (id) => {
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      showToast(exists ? 'Removed from saved' : 'Saved to your profile');
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
  };

  const handleBookSubmit = ({ clientName, practice, office, notes }) => {
    const newId = `BA-2026-${105 + cases.length}`;
    const newCase = {
      id: newId,
      title: `${practice} Consultation`,
      category: practice,
      office,
      status: 'New Intake',
      step: 1,
      totalSteps: 4,
      updated: 'Just now',
      lead: 'James D. Burchetta, Esq.',
      nextAction: `${clientName}: ${notes}`,
    };
    setCases((prev) => [newCase, ...prev]);
    setMessages((prev) => [
      ...prev,
      {
        id: `m-${Date.now()}`,
        sender: 'Intake Coordinator',
        role: 'Burchetta & Associates',
        time: 'Just now',
        text: `Case inquiry ${newId} (${practice}) received for ${office}. A team member will call you shortly.`,
        incoming: true,
      },
    ]);
    setConsultModal({ open: false, card: null });
    setDetailCard(null);
    setActiveTab('cases');
    showToast(`Inquiry ${newId} submitted`);
  };

  const handleSendMessage = (text) => {
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMessages((prev) => [
      ...prev,
      {
        id: `m-${Date.now()}`,
        sender: 'You',
        role: 'Client',
        time: now,
        text,
        incoming: false,
      },
    ]);
  };

  return (
    <main className="phone-shell" aria-label="Burchetta & Associates Mobile App Prototype">
      <StatusBar />
      <TopAppBar
        activeTab={activeTab}
        unreadNotifs={unreadNotifs}
        onOpenNotifications={() => setNotifOpen(true)}
        onGoHome={() => setActiveTab('home')}
      />

      {toast && (
        <div
          role="status"
          style={{
            position: 'absolute',
            top: 52,
            left: '50%',
            transform: 'translateX(-50%)',
            background: '#111827',
            color: '#ffffff',
            fontSize: 12,
            fontWeight: 600,
            padding: '8px 14px',
            borderRadius: 999,
            zIndex: 60,
            boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
            whiteSpace: 'nowrap',
          }}
        >
          {toast}
        </div>
      )}

      {activeTab === 'home' && (
        <HomeView
          categories={CATEGORIES}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          activeSegment={activeSegment}
          onSelectSegment={setActiveSegment}
          sortMode={sortMode}
          onToggleSort={() => setSortMode((m) => (m === 'featured' ? 'alpha' : 'featured'))}
          cards={filteredCards}
          savedIds={savedIds}
          onToggleSave={handleToggleSave}
          onOpenCard={(card) => setDetailCard(card)}
          onOpenConsult={(card) => setConsultModal({ open: true, card })}
          onOpenMap={(officeId) => setMapModal({ open: true, officeId })}
          onOpenFilter={() => setFilterOpen(true)}
          onSeeAll={() => {
            setActiveCategory('all');
            setActiveSegment('all');
            setJurisdiction('all');
            setSearchQuery('');
            showToast('Showing all practice areas');
          }}
        />
      )}

      {activeTab === 'cases' && (
        <CasesView
          cases={cases}
          onOpenConsult={(card) => setConsultModal({ open: true, card })}
        />
      )}

      {activeTab === 'messages' && (
        <MessagesView messages={messages} onSendMessage={handleSendMessage} />
      )}

      {activeTab === 'profile' && (
        <ProfileView
          savedCards={savedCards}
          onOpenCard={(card) => setDetailCard(card)}
          onOpenMap={(officeId) => setMapModal({ open: true, officeId })}
        />
      )}

      {/* Bottom Navigation Bar */}
      <nav className="bottom-nav" aria-label="Main Navigation">
        <button
          type="button"
          className={`nav-tab ${activeTab === 'home' ? 'active' : ''}`}
          onClick={() => setActiveTab('home')}
        >
          <Home size={20} strokeWidth={activeTab === 'home' ? 2.4 : 1.9} />
          <span>Home</span>
        </button>

        <button
          type="button"
          className={`nav-tab ${activeTab === 'cases' ? 'active' : ''}`}
          onClick={() => setActiveTab('cases')}
        >
          <Briefcase size={20} strokeWidth={activeTab === 'cases' ? 2.4 : 1.9} />
          <span>My Cases</span>
        </button>

        <button
          type="button"
          className={`nav-tab ${activeTab === 'messages' ? 'active' : ''}`}
          onClick={() => setActiveTab('messages')}
        >
          <MessageCircle size={20} strokeWidth={activeTab === 'messages' ? 2.4 : 1.9} />
          <span className="nav-badge-dot" />
          <span>Messages</span>
        </button>

        <button
          type="button"
          className={`nav-tab ${activeTab === 'profile' ? 'active' : ''}`}
          onClick={() => setActiveTab('profile')}
        >
          <User size={20} strokeWidth={activeTab === 'profile' ? 2.4 : 1.9} />
          <span>Profile</span>
        </button>
      </nav>

      {/* Modals / Bottom Sheets */}
      <PracticeDetailSheet
        card={detailCard}
        onClose={() => setDetailCard(null)}
        onBook={(card) => setConsultModal({ open: true, card })}
      />

      {consultModal.open && (
        <ConsultationSheet
          initialCard={consultModal.card}
          onClose={() => setConsultModal({ open: false, card: null })}
          onSubmit={handleBookSubmit}
        />
      )}

      {mapModal.open && (
        <OfficeMapSheet
          selectedOfficeId={mapModal.officeId}
          onClose={() => setMapModal({ open: false, officeId: 'ny' })}
          onBook={(card) => {
            setMapModal({ open: false, officeId: 'ny' });
            setConsultModal({ open: true, card });
          }}
        />
      )}

      {notifOpen && (
        <NotificationsSheet
          notifications={notifications}
          onClose={() => setNotifOpen(false)}
          onMarkAllRead={() => {
            setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
            showToast('All notifications marked read');
          }}
        />
      )}

      {filterOpen && (
        <FilterSheet
          jurisdiction={jurisdiction}
          onSelectJurisdiction={setJurisdiction}
          onClose={() => setFilterOpen(false)}
        />
      )}
    </main>
  );
}

export default App;
