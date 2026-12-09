import { Phone, Mail, MapPin, Globe, Award, Heart } from 'lucide-react';
import { ATTORNEYS, FIRM_INFO } from '../data/burchettaData';

export function ProfileView({ savedCards, onOpenCard, onOpenMap }) {
  return (
    <div className="app-scroll">
      <div className="screen-header">
        <h2 className="screen-title">Firm &amp; Profile</h2>
        <a
          href={FIRM_INFO.website}
          target="_blank"
          rel="noreferrer"
          className="see-all-btn"
          style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 4 }}
        >
          <Globe size={14} /> Website
        </a>
      </div>

      {/* Principal & Of Counsel Bios */}
      <h3 style={{ fontSize: 13.5, fontWeight: 800, margin: '4px 0 10px' }}>
        Leadership &amp; Counsel
      </h3>
      {ATTORNEYS.map((att) => (
        <div key={att.id} className="case-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginBottom: 8 }}>
            <div className="avatar-circle" style={{ width: 40, height: 40, fontSize: 13 }}>
              {att.initials}
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 800 }}>{att.name}</div>
              <div style={{ fontSize: 11.5, color: '#0B4EA2', fontWeight: 600 }}>
                {att.role} · {att.experience}
              </div>
            </div>
          </div>
          <p style={{ fontSize: 12, color: '#4b5563', lineHeight: 1.45, margin: '0 0 8px' }}>
            {att.bio}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
            {att.specialties.map((sp) => (
              <span
                key={sp}
                style={{
                  fontSize: 10.5,
                  fontWeight: 600,
                  background: '#f3f4f6',
                  color: '#374151',
                  padding: '3px 8px',
                  borderRadius: 999,
                }}
              >
                {sp}
              </span>
            ))}
          </div>
        </div>
      ))}

      {/* Saved Practice Areas */}
      {savedCards.length > 0 && (
        <>
          <h3 style={{ fontSize: 13.5, fontWeight: 800, margin: '14px 0 10px', display: 'flex', alignItems: 'center', gap: 6 }}>
            <Heart size={14} color="#ef4444" fill="#ef4444" /> Saved Practice Areas
          </h3>
          {savedCards.map((c) => (
            <div
              key={c.id}
              className="case-card"
              style={{ cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
              onClick={() => onOpenCard(c)}
            >
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 700 }}>{c.title}</div>
                <div style={{ fontSize: 11.5, color: '#6b7280' }}>{c.location}</div>
              </div>
              <span className="status-pill">View</span>
            </div>
          ))}
        </>
      )}

      {/* Offices & Direct Contact */}
      <h3 style={{ fontSize: 13.5, fontWeight: 800, margin: '14px 0 10px' }}>
        Offices &amp; Direct Contact
      </h3>
      <div className="case-card">
        {FIRM_INFO.offices.map((off, i) => (
          <div
            key={off.id}
            style={{
              paddingBottom: i === 0 ? 10 : 0,
              marginBottom: i === 0 ? 10 : 0,
              borderBottom: i === 0 ? '1px solid #f1f5f9' : 'none',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>
              <div style={{ fontSize: 13, fontWeight: 700 }}>{off.city} Office</div>
              <div style={{ fontSize: 11.5, color: '#4b5563' }}>
                {off.address}, {off.cityStateZip}
              </div>
            </div>
            <button
              type="button"
              className="see-all-btn"
              onClick={() => onOpenMap(off.id)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}
            >
              <MapPin size={13} /> Map
            </button>
          </div>
        ))}

        <div
          style={{
            marginTop: 12,
            paddingTop: 10,
            borderTop: '1px solid #f1f5f9',
            display: 'grid',
            gap: 6,
            fontSize: 12,
            color: '#374151',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <Phone size={13} color="#0B4EA2" />
            <span>
              Phone: <strong>{FIRM_INFO.phone}</strong> · Fax: {FIRM_INFO.fax}
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <Mail size={13} color="#0B4EA2" />
            <span>{FIRM_INFO.email}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <Award size={13} color="#0B4EA2" />
            <span>CyberSettle.com · DebtResolve.com · Why My Child</span>
          </div>
        </div>
      </div>
    </div>
  );
}
