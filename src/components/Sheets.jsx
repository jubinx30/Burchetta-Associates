import { useState } from 'react';
import { X, MapPin, Phone, CheckCircle2, ShieldCheck, Calendar } from 'lucide-react';
import { FIRM_INFO, PRACTICE_CARDS } from '../data/burchettaData';

export function PracticeDetailSheet({ card, onClose, onBook }) {
  if (!card) return null;
  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle" />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
          <div>
            <span className="status-pill" style={{ marginBottom: 6, display: 'inline-block' }}>
              {card.badge}
            </span>
            <h3 style={{ fontSize: 19, fontWeight: 800, margin: '4px 0 2px' }}>{card.title}</h3>
            <div style={{ fontSize: 12, color: '#6b7280', display: 'flex', alignItems: 'center', gap: 4 }}>
              <MapPin size={12} color="#0B4EA2" /> {card.location}
            </div>
          </div>
          <button
            type="button"
            className="notif-btn"
            style={{ width: 32, height: 32 }}
            onClick={onClose}
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </div>

        <p style={{ fontSize: 13, color: '#374151', lineHeight: 1.5, margin: '10px 0 14px' }}>
          {card.summary}
        </p>

        <div className="case-card" style={{ background: '#f8fafc', marginBottom: 14 }}>
          <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 8 }}>Key Capabilities</div>
          {card.highlights.map((h) => (
            <div
              key={h}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 7,
                fontSize: 12,
                color: '#374151',
                marginBottom: 6,
              }}
            >
              <CheckCircle2 size={14} color="#0B4EA2" />
              <span>{h}</span>
            </div>
          ))}
        </div>

        <button type="button" className="primary-btn" onClick={() => onBook(card)}>
          <Calendar size={16} />
          <span>Request Free Case Review</span>
        </button>
      </div>
    </div>
  );
}

export function ConsultationSheet({ initialCard, onClose, onSubmit }) {
  const [name, setName] = useState('');
  const [practice, setPractice] = useState(initialCard?.title || PRACTICE_CARDS[0].title);
  const [office, setOffice] = useState('New York (100 Park Ave)');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      clientName: name.trim() || 'Prospective Client',
      practice,
      office,
      notes: notes.trim() || 'Initial free case review requested via mobile app.',
    });
  };

  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle" />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div>
            <h3 style={{ fontSize: 18, fontWeight: 800, margin: 0 }}>Free Case Review</h3>
            <span style={{ fontSize: 11.5, color: '#6b7280' }}>
              Confidential intake with Burchetta &amp; Associates
            </span>
          </div>
          <button
            type="button"
            className="notif-btn"
            style={{ width: 32, height: 32 }}
            onClick={onClose}
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-field">
            <label>Your Full Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Jordan Vance"
            />
          </div>
          <div className="form-field">
            <label>Practice Area</label>
            <select value={practice} onChange={(e) => setPractice(e.target.value)}>
              {PRACTICE_CARDS.map((p) => (
                <option key={p.id} value={p.title}>
                  {p.title}
                </option>
              ))}
            </select>
          </div>
          <div className="form-field">
            <label>Preferred Office / Format</label>
            <select value={office} onChange={(e) => setOffice(e.target.value)}>
              <option value="New York (100 Park Ave)">New York — 100 Park Ave, Suite 1700</option>
              <option value="Greenwich (140 Milbank Ave)">Greenwich, CT — 140 Milbank Ave</option>
              <option value="Video / Phone Consultation">Video or Phone Consultation</option>
            </select>
          </div>
          <div className="form-field">
            <label>Brief Matter Summary</label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Share key dates, jurisdiction, or questions..."
            />
          </div>
          <button type="submit" className="primary-btn">
            <ShieldCheck size={16} />
            <span>Submit Confidential Request</span>
          </button>
        </form>
      </div>
    </div>
  );
}

export function OfficeMapSheet({ selectedOfficeId, onClose, onBook }) {
  const [activeId, setActiveId] = useState(selectedOfficeId || 'ny');
  const activeOffice =
    FIRM_INFO.offices.find((o) => o.id === activeId) || FIRM_INFO.offices[0];

  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle" />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h3 style={{ fontSize: 18, fontWeight: 800, margin: 0 }}>Office Locations</h3>
          <button
            type="button"
            className="notif-btn"
            style={{ width: 32, height: 32 }}
            onClick={onClose}
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </div>

        {/* Interactive Stylized Map */}
        <div
          style={{
            height: 155,
            borderRadius: 16,
            background: 'linear-gradient(135deg, #dbeafe 0%, #eff6ff 55%, #e0e7ff 100%)',
            position: 'relative',
            overflow: 'hidden',
            border: '1px solid #bfdbfe',
            marginBottom: 12,
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage:
                'radial-gradient(#93c5fd 1px, transparent 1px)',
              backgroundSize: '18px 18px',
              opacity: 0.55,
            }}
          />
          {FIRM_INFO.offices.map((off) => {
            const isSel = off.id === activeOffice.id;
            return (
              <button
                key={off.id}
                type="button"
                onClick={() => setActiveId(off.id)}
                style={{
                  position: 'absolute',
                  left: off.mapCoords.x,
                  top: off.mapCoords.y,
                  transform: 'translate(-50%, -50%)',
                  background: isSel ? '#0B4EA2' : '#ffffff',
                  color: isSel ? '#ffffff' : '#111827',
                  border: '2px solid #0B4EA2',
                  borderRadius: 999,
                  padding: '5px 11px',
                  fontSize: 11,
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                  cursor: 'pointer',
                  boxShadow: '0 6px 14px rgba(11, 78, 162, 0.25)',
                }}
              >
                <MapPin size={12} />
                <span>{off.city}</span>
              </button>
            );
          })}
        </div>

        <div className="case-card" style={{ marginBottom: 12 }}>
          <div style={{ fontSize: 14, fontWeight: 800, marginBottom: 2 }}>
            {activeOffice.label}
          </div>
          <div style={{ fontSize: 12.5, color: '#374151', marginBottom: 4 }}>
            {activeOffice.address}, {activeOffice.cityStateZip}
          </div>
          <div style={{ fontSize: 11.5, color: '#6b7280' }}>
            {activeOffice.hours} · Direct: {activeOffice.phone}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <a
            href={`tel:${activeOffice.phone}`}
            className="secondary-btn"
            style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}
          >
            <Phone size={14} /> Call Office
          </a>
          <button type="button" className="primary-btn" onClick={() => onBook(null)}>
            Book Visit
          </button>
        </div>
      </div>
    </div>
  );
}

export function NotificationsSheet({ notifications, onClose, onMarkAllRead }) {
  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle" />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h3 style={{ fontSize: 18, fontWeight: 800, margin: 0 }}>Notifications</h3>
          <button type="button" className="see-all-btn" onClick={onMarkAllRead}>
            Mark all read
          </button>
        </div>
        {notifications.map((n) => (
          <div key={n.id} className="case-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
              <strong style={{ fontSize: 13 }}>{n.title}</strong>
              <span style={{ fontSize: 10.5, color: '#6b7280' }}>{n.time}</span>
            </div>
            <p style={{ fontSize: 12, color: '#4b5563', margin: 0 }}>{n.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function FilterSheet({ jurisdiction, onSelectJurisdiction, onClose }) {
  const options = [
    { id: 'all', label: 'All Jurisdictions (NY, CT & Intl)' },
    { id: 'ny', label: 'New York Office (100 Park Ave)' },
    { id: 'ct', label: 'Greenwich, CT Office (140 Milbank Ave)' },
  ];
  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle" />
        <h3 style={{ fontSize: 18, fontWeight: 800, margin: '0 0 12px' }}>
          Filter by Office &amp; Jurisdiction
        </h3>
        {options.map((opt) => (
          <button
            key={opt.id}
            type="button"
            className="case-card"
            onClick={() => {
              onSelectJurisdiction(opt.id);
              onClose();
            }}
            style={{
              width: '100%',
              textAlign: 'left',
              cursor: 'pointer',
              borderColor: jurisdiction === opt.id ? '#0B4EA2' : '#edf0f5',
              background: jurisdiction === opt.id ? '#eff6ff' : '#ffffff',
              fontWeight: jurisdiction === opt.id ? 700 : 500,
              fontSize: 13,
            }}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
