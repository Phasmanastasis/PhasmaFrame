'use client';

import { useState, useEffect } from 'react';

type ReceiveStep = 'scanning' | 'found' | 'preview' | 'confirm' | 'done';

export default function ReceiveFlow() {
  const [step, setStep] = useState<ReceiveStep>('scanning');

  // Auto-advance from scanning to found after 2s
  useEffect(() => {
    if (step !== 'scanning') return;
    const t = setTimeout(() => setStep('found'), 2000);
    return () => clearTimeout(t);
  }, [step]);

  const cardStyle: React.CSSProperties = {
    background: '#fff',
    border: '2px solid var(--color-border)',
    borderRadius: 'var(--radius-card)',
    padding: '1.25rem',
  };

  const btnPrimary: React.CSSProperties = {
    width: '100%', minHeight: '56px', borderRadius: '9999px',
    background: 'var(--color-navy)', color: '#fff',
    fontWeight: 800, fontSize: '1.125rem', border: 'none', cursor: 'pointer',
  };

  const btnSecondary: React.CSSProperties = {
    width: '100%', minHeight: '56px', borderRadius: '9999px',
    background: '#fff', color: 'var(--color-red)',
    border: '2px solid var(--color-red)', fontWeight: 800,
    fontSize: '1.125rem', cursor: 'pointer',
  };

  // Step 1: Scanning
  if (step === 'scanning') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem', padding: '2rem 0', textAlign: 'center' }}>
        {/* Pulsing dot animation */}
        <div style={{ position: 'relative', width: '80px', height: '80px' }}>
          <div
            style={{
              position: 'absolute', inset: 0, borderRadius: '9999px',
              background: 'var(--color-navy)', opacity: 0.15,
              animation: 'pulse 1.5s ease-in-out infinite',
            }}
          />
          <div
            style={{
              position: 'absolute', inset: '16px', borderRadius: '9999px',
              background: 'var(--color-navy)', opacity: 0.3,
              animation: 'pulse 1.5s ease-in-out infinite 0.3s',
            }}
          />
          <div
            style={{
              position: 'absolute', inset: '28px', borderRadius: '9999px',
              background: 'var(--color-navy)',
            }}
          />
        </div>
        <style>{`@keyframes pulse { 0%,100%{transform:scale(1)} 50%{transform:scale(1.15)} }`}</style>
        <div style={{ fontWeight: 800, fontSize: '1.25rem', color: 'var(--color-navy)' }}>
          Naghahanap ng malapit na device…
        </div>
        <div style={{ color: 'var(--color-muted)' }}>Looking for nearby device…</div>
      </div>
    );
  }

  // Step 2: Device found — confirm sender
  if (step === 'found') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div
            style={{ width: '12px', height: '12px', borderRadius: '9999px', background: '#22c55e', flexShrink: 0 }}
          />
          <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--color-navy)' }}>
            Nahanap ang device
          </div>
        </div>

        <div style={cardStyle}>
          <div style={{ fontWeight: 800, fontSize: '1.125rem', color: 'var(--color-navy)', marginBottom: '0.5rem' }}>
            Nagpapadala: Maria Santos
          </div>
          <div>
            Rekord ng pasyente: <strong>Juan dela Cruz</strong>
          </div>
          <div style={{ color: 'var(--color-muted)', marginTop: '0.25rem' }}>12 readings</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <button style={btnPrimary} onClick={() => setStep('preview')}>
            Tanggapin ang Rekord ✓
          </button>
          <button style={btnSecondary} onClick={() => setStep('scanning')}>
            Tanggihan ✕
          </button>
        </div>
      </div>
    );
  }

  // Step 3: Transfer preview
  if (step === 'preview') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div style={{ fontWeight: 800, fontSize: '1.125rem', color: 'var(--color-navy)' }}>
          Preview ng Transfer
        </div>

        <div style={cardStyle}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <tbody>
              {[
                ['Pasyente', 'Juan dela Cruz'],
                ['Nagpadala', 'Maria Santos'],
                ['Bilang ng entries', '12 readings'],
                ['Saklaw ng petsa', 'Set. 1 – Set. 28, 2026'],
                ['Duplicate na laktawan', '2 entries'],
                ['Bagong ia-import', '10 entries'],
              ].map(([k, v]) => (
                <tr key={k} style={{ borderBottom: '1px solid var(--color-border)' }}>
                  <td style={{ padding: '0.6rem 0', color: 'var(--color-muted)', fontSize: '0.95rem', width: '55%' }}>{k}</td>
                  <td style={{ padding: '0.6rem 0', fontWeight: 700, fontSize: '0.95rem' }}>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <button style={btnPrimary} onClick={() => setStep('confirm')}>
          Kumpirmahin ang Import →
        </button>
        <button
          onClick={() => setStep('found')}
          style={{ background: 'transparent', border: 'none', color: 'var(--color-muted)', fontSize: '1rem', textDecoration: 'underline', cursor: 'pointer' }}
        >
          ← Bumalik
        </button>
      </div>
    );
  }

  // Step 4: Confirm import
  if (step === 'confirm') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div
          style={{
            background: '#fffbeb', border: '2px solid #f59e0b',
            borderRadius: '12px', padding: '1rem',
            fontWeight: 600, fontSize: '1rem', color: '#92400e',
          }}
        >
          ⚠️ I-import ang 10 bagong readings mula kay Juan dela Cruz?
        </div>
        <button style={btnPrimary} onClick={() => setStep('done')}>
          ✓ Oo, I-import Ngayon
        </button>
        <button
          onClick={() => setStep('preview')}
          style={{ background: 'transparent', border: 'none', color: 'var(--color-muted)', fontSize: '1rem', textDecoration: 'underline', cursor: 'pointer' }}
        >
          ← Bumalik
        </button>
      </div>
    );
  }

  // Step 5: Done
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'center', textAlign: 'center', padding: '1rem 0' }}>
      <div style={{ fontSize: '4rem' }}>✅</div>
      <div style={{ fontWeight: 800, fontSize: '1.5rem', color: 'var(--color-navy)' }}>
        Matagumpay na Na-import!
      </div>

      <div style={{ ...cardStyle, width: '100%', textAlign: 'left' }}>
        {[
          ['Pasyente', 'Juan dela Cruz'],
          ['Na-import', '10 bagong readings'],
          ['Nilaktawan', '2 duplicates'],
          ['Petsa ng import', new Date().toLocaleDateString('fil-PH')],
        ].map(([k, v]) => (
          <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.4rem 0', borderBottom: '1px solid var(--color-border)' }}>
            <span style={{ color: 'var(--color-muted)', fontSize: '0.95rem' }}>{k}</span>
            <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>{v}</span>
          </div>
        ))}
      </div>

      <a
        href="/bhw/patient/1"
        style={{
          display: 'flex', width: '100%', minHeight: '56px', borderRadius: '9999px',
          background: 'var(--color-navy)', color: '#fff', fontWeight: 800, fontSize: '1.125rem',
          textDecoration: 'none', alignItems: 'center', justifyContent: 'center',
        }}
      >
        Tingnan ang Pasyente →
      </a>
      <a
        href="/bhw"
        style={{ color: 'var(--color-muted)', fontSize: '1rem', textDecoration: 'underline' }}
      >
        Bumalik sa Dashboard
      </a>
    </div>
  );
}
