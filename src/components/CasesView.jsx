import { Plus, MapPin, UserCheck, ArrowRight } from 'lucide-react';

export function CasesView({ cases, onOpenConsult }) {
  return (
    <div className="app-scroll">
      <div className="screen-header">
        <h2 className="screen-title">My Cases</h2>
        <button
          type="button"
          className="see-all-btn"
          style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
          onClick={() => onOpenConsult(null)}
        >
          <Plus size={15} /> New Inquiry
        </button>
      </div>

      <div
        className="hero-banner"
        style={{ padding: '14px 16px', marginBottom: 16, borderRadius: 16 }}
      >
        <div style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ fontSize: 13.5, fontWeight: 700, marginBottom: 3 }}>
            Online Dispute Resolution (ODR)
          </div>
          <div style={{ fontSize: 11.5, opacity: 0.9 }}>
            Powered by patented CyberSettle &amp; DebtResolve mediation workflows
          </div>
        </div>
      </div>

      {cases.map((c) => (
        <div key={c.id} className="case-card">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 6,
            }}
          >
            <span style={{ fontSize: 11, fontWeight: 700, color: '#6b7280' }}>
              {c.id} · {c.updated}
            </span>
            <span className="status-pill">{c.status}</span>
          </div>

          <h3 style={{ fontSize: 15, fontWeight: 800, margin: '0 0 4px' }}>
            {c.title}
          </h3>
          <div style={{ fontSize: 12, color: '#0B4EA2', fontWeight: 600, marginBottom: 6 }}>
            {c.category}
          </div>

          <div className="progress-track" aria-label={`Step ${c.step} of ${c.totalSteps}`}>
            {Array.from({ length: c.totalSteps }).map((_, idx) => (
              <div
                key={idx}
                className={`progress-seg ${idx < c.step ? 'filled' : ''}`}
              />
            ))}
          </div>

          <p style={{ fontSize: 12, color: '#4b5563', margin: '0 0 10px', lineHeight: 1.4 }}>
            {c.nextAction}
          </p>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: 11,
              color: '#6b7280',
              borderTop: '1px solid #f1f5f9',
              paddingTop: 8,
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <UserCheck size={12} /> {c.lead}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <MapPin size={12} /> {c.office.split(',')[0]}
            </span>
          </div>
        </div>
      ))}

      <button
        type="button"
        className="primary-btn"
        style={{ marginTop: 6 }}
        onClick={() => onOpenConsult(null)}
      >
        <span>Request Free Case Evaluation</span>
        <ArrowRight size={16} />
      </button>
    </div>
  );
}
