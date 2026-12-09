import { useState } from 'react';
import { Send, Phone } from 'lucide-react';
import { FIRM_INFO } from '../data/burchettaData';

export function MessagesView({ messages, onSendMessage }) {
  const [draft, setDraft] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    onSendMessage(trimmed);
    setDraft('');
  };

  return (
    <div className="app-scroll" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="screen-header">
        <div>
          <h2 className="screen-title">Messages</h2>
          <span style={{ fontSize: 11.5, color: '#6b7280' }}>
            Direct Client &amp; Intake Channel
          </span>
        </div>
        <a
          href={`tel:${FIRM_INFO.phone}`}
          className="notif-btn"
          aria-label="Call Burchetta & Associates"
          style={{ textDecoration: 'none' }}
        >
          <Phone size={16} color="#0B4EA2" />
        </a>
      </div>

      <div className="chat-list" style={{ flex: 1 }}>
        {messages.map((m) => (
          <div
            key={m.id}
            className={`chat-bubble ${m.incoming ? 'incoming' : 'outgoing'}`}
          >
            <div
              style={{
                fontSize: 10,
                fontWeight: 700,
                opacity: m.incoming ? 0.65 : 0.85,
                marginBottom: 3,
              }}
            >
              {m.sender} · {m.time}
            </div>
            <div>{m.text}</div>
          </div>
        ))}
      </div>

      <form className="chat-composer" onSubmit={handleSubmit}>
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Message James D. Burchetta, Esq. or Intake..."
          aria-label="Message input"
        />
        <button type="submit" className="send-btn" aria-label="Send message">
          <Send size={15} />
        </button>
      </form>
    </div>
  );
}
