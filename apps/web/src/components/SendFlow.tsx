'use client';

import { useState, useEffect } from 'react';

interface Reading {
  id: string;
  systolic: number;
  diastolic: number;
  heartRate: number;
  datetime: string;
  measuredBy: string;
  note?: string;
}

const DEMO_READINGS: Reading[] = [
  { id: '1', systolic: 145, diastolic: 92, heartRate: 82, datetime: '2026-09-28T08:00', measuredBy: 'Myself' },
  { id: '2', systolic: 138, diastolic: 88, heartRate: 79, datetime: '2026-09-26T07:45', measuredBy: 'Family member' },
  { id: '3', systolic: 142, diastolic: 90, heartRate: 80, datetime: '2026-09-24T08:15', measuredBy: 'Myself' },
];

type SendStep = 'choose' | 'confirm' | 'transfer' | 'done';

export default function SendFlow() {
  const [readings, setReadings] = useState<Reading[]>([]);
  const [step, setStep] = useState<SendStep>('choose');
  const [bhwName, setBhwName] = useState('');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const stored = localStorage.getItem('bp_readings');
    const parsed: Reading[] = stored ? JSON.parse(stored) : [];
    setReadings(parsed.length > 0 ? parsed : DEMO_READINGS);
  }, []);

  // Fake 3-second progress
  useEffect(() => {
    if (step !== 'transfer') return;
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => setStep('done'), 400);
          return 100;
        }
        return p + 4;
      });
    }, 120);
    return () => clearInterval(interval);
  }, [step]);

  const cardStyle: React.CSSProperties = {
    background: '#fff',
    border: '2px solid var(--color-border)',
    borderRadius: 'var(--radius-card)',
    padding: '1.25rem',
  };

  // Step 1: Choose patient record
  if (step === 'choose') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <p style={{ color: 'var(--color-muted)', fontSize: '1rem' }}>
          Piliin ang rekord na ipapadala.
        </p>
        <div style={cardStyle}>
          <div style={{ fontWeight: 800, fontSize: '1.25rem', color: 'var(--color-navy)' }}>
            Juan dela Cruz
          </div>
          <div style={{ color: 'var(--color-muted)', marginTop: '0.25rem' }}>
            {readings.length} na readings
          </div>
          <div style={{ color: 'var(--color-muted)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
            Pinakabago: {readings[0]?.systolic ?? '—'}/{readings[0]?.diastolic ?? '—'} mmHg
          </div>
        </div>
        <button
          onClick={() => setStep('confirm')}
          style={{
            width: '100%', minHeight: '56px', borderRadius: '9999px',
            background: 'var(--color-navy)', color: '#fff',
            fontWeight: 800, fontSize: '1.125rem', border: 'none', cursor: 'pointer',
          }}
        >
          Piliin ang Rekord na Ito →
        </button>
      </div>
    );
  }

  // Step 2: Confirm with BHW name
  if (step === 'confirm') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div style={cardStyle}>
          <div style={{ fontWeight: 800, fontSize: '1.125rem', color: 'var(--color-navy)', marginBottom: '0.25rem' }}>
            Rekord na Ipapadala
          </div>
          <div>Pasyente: <strong>Juan dela Cruz</strong></div>
          <div style={{ color: 'var(--color-muted)' }}>{readings.length} readings</div>
        </div>

        <div>
          <label
            htmlFor="bhwName"
            style={{ display: 'block', fontWeight: 700, fontSize: '1rem', color: 'var(--color-navy)', marginBottom: '0.5rem' }}
          >
            Pangalan ng BHW o Device
          </label>
          <input
            id="bhwName"
            type="text"
            placeholder="Halimbawa: Ate Rosa / Device-03"
            value={bhwName}
            onChange={(e) => setBhwName(e.target.value)}
            style={{
              width: '100%', padding: '0.75rem 1rem', fontSize: '1.125rem',
              border: '2px solid var(--color-border)', borderRadius: '12px',
              background: '#fff', color: 'var(--color-text)', minHeight: '56px',
            }}
          />
        </div>

        <button
          onClick={() => { if (bhwName.trim()) setStep('transfer'); }}
          disabled={!bhwName.trim()}
          style={{
            width: '100%', minHeight: '56px', borderRadius: '9999px',
            background: bhwName.trim() ? 'var(--color-navy)' : 'var(--color-border)',
            color: '#fff', fontWeight: 800, fontSize: '1.125rem',
            border: 'none', cursor: bhwName.trim() ? 'pointer' : 'not-allowed',
          }}
        >
          Simulan ang Paglipat →
        </button>

        <button
          onClick={() => setStep('choose')}
          style={{
            background: 'transparent', border: 'none', color: 'var(--color-muted)',
            fontSize: '1rem', textDecoration: 'underline', cursor: 'pointer', padding: '0.5rem',
          }}
        >
          ← Bumalik
        </button>
      </div>
    );
  }

  // Step 3: Transfer progress
  if (step === 'transfer') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', alignItems: 'center', textAlign: 'center', padding: '1rem 0' }}>
        <div style={{ fontSize: '3rem' }}>📡</div>
        <div style={{ fontWeight: 800, fontSize: '1.25rem', color: 'var(--color-navy)' }}>
          Ipinapadala kay {bhwName}…
        </div>
        <div style={{ width: '100%', background: 'var(--color-border)', borderRadius: '9999px', height: '16px', overflow: 'hidden' }}>
          <div
            style={{
              height: '100%',
              width: `${progress}%`,
              background: 'var(--color-navy)',
              borderRadius: '9999px',
              transition: 'width 0.12s linear',
            }}
          />
        </div>
        <div style={{ color: 'var(--color-muted)', fontSize: '1rem' }}>
          {progress < 100 ? `${Math.round(progress)}%` : 'Tapos na!'}
        </div>
      </div>
    );
  }

  // Step 4: Done
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'center', textAlign: 'center', padding: '1rem 0' }}>
      <div style={{ fontSize: '4rem' }}>✅</div>
      <div style={{ fontWeight: 800, fontSize: '1.5rem', color: 'var(--color-navy)' }}>
        Matagumpay na Naipadala!
      </div>
      <div style={{ color: 'var(--color-muted)' }}>
        {readings.length} readings ang naipadala kay <strong>{bhwName}</strong>.
      </div>
      <a
        href="/patient"
        style={{
          display: 'block', width: '100%', minHeight: '56px', borderRadius: '9999px',
          background: 'var(--color-navy)', color: '#fff', fontWeight: 800, fontSize: '1.125rem',
          textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}
      >
        Bumalik sa Aking Rekord
      </a>
      <button
        onClick={() => { setStep('choose'); setBhwName(''); setProgress(0); }}
        style={{
          background: 'transparent', border: 'none', color: 'var(--color-muted)',
          fontSize: '1rem', textDecoration: 'underline', cursor: 'pointer',
        }}
      >
        Magpadala Muli
      </button>
    </div>
  );
}
