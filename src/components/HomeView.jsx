import {
  Bell,
  Search,
  SlidersHorizontal,
  Scale,
  Gavel,
  Handshake,
  HeartPulse,
  Building2,
  Globe,
  ArrowUpDown,
  MapPin,
  Plus,
  Heart,
  Briefcase,
  ShieldCheck,
  Clock,
  PhoneCall,
} from 'lucide-react';

const ICON_MAP = {
  Scale,
  Gavel,
  Handshake,
  HeartPulse,
  Building2,
  Globe,
};

export function HomeView({
  categories,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  activeSegment,
  onSelectSegment,
  sortMode,
  onToggleSort,
  cards,
  savedIds,
  onToggleSave,
  onOpenCard,
  onOpenConsult,
  onOpenMap,
  onOpenFilter,
  onOpenNotifications,
  unreadNotifs,
  onSeeAll,
}) {
  return (
    <div className="app-scroll">
      {/* Top Greeting Header */}
      <header className="top-header">
        <div className="user-greeting">
          <div className="avatar-circle" title="Burchetta & Associates Client Portal">
            BA
          </div>
          <div>
            <div className="greeting-sub">Hello 👋</div>
            <div className="greeting-name">Burchetta &amp; Associates</div>
          </div>
        </div>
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

      {/* Search & Filter Row */}
      <div className="search-row">
        <div className="search-box">
          <Search size={16} color="#8B95A5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search practice area, attorney, NY/CT"
            aria-label="Search practice areas"
          />
        </div>
        <button
          type="button"
          className="filter-square-btn"
          onClick={onOpenFilter}
          aria-label="Filter jurisdictions"
        >
          <SlidersHorizontal size={18} strokeWidth={2.2} />
        </button>
      </div>

      {/* Circular Category Icons */}
      <div className="category-strip" role="tablist" aria-label="Practice Categories">
        {categories.slice(1).map((cat) => {
          const IconComp = ICON_MAP[cat.icon] || Scale;
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`category-item ${isActive ? 'active' : ''}`}
              onClick={() => onSelectCategory(isActive ? 'all' : cat.id)}
            >
              <div className="category-circle">
                <IconComp size={20} strokeWidth={1.9} />
              </div>
              <span className="category-label">{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Hero Promo Banner */}
      <section className="hero-banner" aria-label="Free Case Review">
        <div className="hero-copy">
          <h2 className="hero-title">
            Request a Case Review for <em>Free</em>
          </h2>
          <p className="hero-sub">
            Direct counsel from James D. Burchetta, Esq. &amp; team
          </p>
          <button
            type="button"
            className="hero-cta-btn"
            onClick={() => onOpenConsult(null)}
          >
            Book consultation
          </button>
        </div>
        <div className="hero-art">
          <img src="/images/hero-legal-3d.jpg" alt="Scales of Justice" />
        </div>
      </section>

      {/* Segmented Toggle + Sort Row */}
      <div className="segment-sort-row">
        <div className="segment-pills" role="group" aria-label="Client Segment">
          <button
            type="button"
            className={`segment-pill ${activeSegment === 'all' ? 'active' : ''}`}
            onClick={() => onSelectSegment('all')}
          >
            All Areas
          </button>
          <button
            type="button"
            className={`segment-pill ${activeSegment === 'individual' ? 'active' : ''}`}
            onClick={() => onSelectSegment('individual')}
          >
            Individuals
          </button>
          <button
            type="button"
            className={`segment-pill ${activeSegment === 'corporate' ? 'active' : ''}`}
            onClick={() => onSelectSegment('corporate')}
          >
            Corporate
          </button>
        </div>

        <button
          type="button"
          className="sort-pill-btn"
          onClick={onToggleSort}
          title="Toggle sort order"
        >
          <ArrowUpDown size={13} />
          <span>{sortMode === 'featured' ? 'Sort' : 'A–Z'}</span>
        </button>
      </div>

      {/* Featured Practice Areas Header */}
      <div className="section-header">
        <h3 className="section-title">Featured Practice Areas</h3>
        <button type="button" className="see-all-btn" onClick={onSeeAll}>
          See All
        </button>
      </div>

      {/* Horizontal Carousel */}
      {cards.length === 0 ? (
        <div className="case-card" style={{ textAlign: 'center', padding: '24px 16px' }}>
          <p style={{ fontSize: 13, color: '#6b7280', marginBottom: 10 }}>
            No practice areas match "{searchQuery}".
          </p>
          <button
            type="button"
            className="see-all-btn"
            onClick={() => {
              onSearchChange('');
              onSelectCategory('all');
              onSelectSegment('all');
            }}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="cards-carousel">
          {cards.map((item) => {
            const isSaved = savedIds.includes(item.id);
            return (
              <article
                key={item.id}
                className="featured-card"
                onClick={() => onOpenCard(item)}
              >
                <div
                  className="card-media"
                  style={{ background: item.gradientFallback }}
                >
                  <img src={item.image} alt={item.title} />
                  <div className="card-media-overlay" />
                  <span className="card-badge-top">{item.badge}</span>

                  <div className="card-actions-right">
                    <button
                      type="button"
                      className="card-icon-pill"
                      aria-label="Quick consultation"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenConsult(item);
                      }}
                    >
                      <Plus size={14} />
                    </button>
                    <button
                      type="button"
                      className="card-icon-pill"
                      aria-label="Compare practice area"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenCard(item);
                      }}
                    >
                      <Scale size={13} />
                    </button>
                    <button
                      type="button"
                      className={`card-icon-pill ${isSaved ? 'saved' : ''}`}
                      aria-label="Save practice area"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleSave(item.id);
                      }}
                    >
                      <Heart size={13} fill={isSaved ? '#fff' : 'none'} />
                    </button>
                  </div>

                  <button
                    type="button"
                    className="floating-map-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenMap(item.officeId);
                    }}
                  >
                    <span>Map</span>
                    <MapPin size={13} />
                  </button>
                </div>

                <div className="card-body">
                  <div className="card-title-row">
                    <h4 className="card-title">{item.title}</h4>
                    <span className="card-stat">{item.headlineStat}</span>
                  </div>
                  <div className="card-location">
                    <MapPin size={12} color="#0B4EA2" />
                    <span>{item.location}</span>
                  </div>
                  <div className="card-meta-grid">
                    <div className="meta-cell">
                      <Briefcase size={12} color="#6B7280" />
                      <span>{item.meta.lead}</span>
                    </div>
                    <div className="meta-cell">
                      <ShieldCheck size={12} color="#6B7280" />
                      <span>{item.meta.track}</span>
                    </div>
                    <div className="meta-cell">
                      <PhoneCall size={12} color="#6B7280" />
                      <span>{item.meta.consultation}</span>
                    </div>
                    <div className="meta-cell">
                      <Clock size={12} color="#6B7280" />
                      <span>{item.meta.availability}</span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
