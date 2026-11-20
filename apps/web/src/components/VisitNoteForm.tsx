'use client';

import { useState } from 'react';

interface Note {
  id: string;
  text: string;
  date: string;
}

interface VisitNoteFormProps {
  patientId: string;
  initialNotes?: Note[];
}

export default function VisitNoteForm({ patientId, initialNotes = [] }: VisitNoteFormProps) {
  const [notes, setNotes] = useState<Note[]>(initialNotes);
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    if (!text.trim()) return;
    const note: Note = {
      id: crypto.randomUUID(),
      text: text.trim(),
      date: new Date().toLocaleDateString('fil-PH', { year: 'numeric', month: 'short', day: 'numeric' }),
    };
    const updated = [note, ...notes];
    setNotes(updated);
    setText('');
    setOpen(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Existing notes */}
      {notes.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {notes.map((n) => (
            <div
              key={n.id}
              style={{
                background: '#fff',
                border: '2px solid var(--color-border)',
                borderRadius: '12px',
                padding: '1rem',
              }}
            >
              <div style={{ fontSize: '0.85rem', color: 'var(--color-muted)', marginBottom: '0.25rem' }}>{n.date}</div>
              <div style={{ fontSize: '1rem' }}>{n.text}</div>
            </div>
          ))}
        </div>
      )}

      {/* Saved flash */}
      {saved && (
        <div style={{ color: '#16a34a', fontWeight: 700, textAlign: 'center' }}>✓ Nai-save ang tala!</div>
      )}

      {/* Add note toggle */}
      {!open ? (
        <button
          onClick={() => setOpen(true)}
          style={{
            width: '100%', minHeight: '56px', borderRadius: '9999px',
            background: '#fff', color: 'var(--color-navy)',
            border: '2px solid var(--color-navy)', fontWeight: 700,
            fontSize: '1rem', cursor: 'pointer',
          }}
        >
          + Magdagdag ng Visit Note
        </button>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Isulat ang tala ng pagbisita…"
            rows={4}
            autoFocus
            style={{
              width: '100%', padding: '0.75rem 1rem', fontSize: '1rem',
              border: '2px solid var(--color-navy)', borderRadius: '12px',
              background: '#fff', color: 'var(--color-text)',
              resize: 'vertical', fontFamily: 'inherit',
            }}
          />
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button
              onClick={handleSave}
              style={{
                flex: 2, minHeight: '52px', borderRadius: '9999px',
                background: 'var(--color-navy)', color: '#fff',
                fontWeight: 700, fontSize: '1rem', border: 'none', cursor: 'pointer',
              }}
            >
              I-save ang Tala
            </button>
            <button
              onClick={() => { setOpen(false); setText(''); }}
              style={{
                flex: 1, minHeight: '52px', borderRadius: '9999px',
                background: '#fff', color: 'var(--color-muted)',
                border: '2px solid var(--color-border)', fontWeight: 600,
                fontSize: '1rem', cursor: 'pointer',
              }}
            >
              Kanselahin
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
