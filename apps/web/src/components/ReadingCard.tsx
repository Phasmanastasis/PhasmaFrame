'use client';

import type { FC } from 'react';

interface ReadingCardProps {
  systolic: number;
  diastolic: number;
  heartRate: number;
  date: string;
  measurer: string;
  note?: string;
}

const ReadingCard: FC<ReadingCardProps> = ({
  systolic,
  diastolic,
  heartRate,
  date,
  measurer,
  note,
}) => {
  const isHighBP = systolic >= 140 || diastolic >= 90;
  const bpColor = isHighBP ? 'var(--color-red)' : 'var(--color-navy)';

  return (
    <div
      style={{
        background: '#fff',
        border: `2px solid var(--color-border)`,
        borderRadius: 'var(--radius-card)',
        padding: '1.25rem 1.25rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
      }}
    >
      {/* BP Value */}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
        <span
          style={{
            fontSize: '2.5rem',
            fontWeight: 800,
            lineHeight: 1,
            color: bpColor,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {systolic}/{diastolic}
        </span>
        <span style={{ color: 'var(--color-muted)', fontSize: '1rem' }}>mmHg</span>
        {isHighBP && (
          <span
            style={{
              background: 'var(--color-red)',
              color: '#fff',
              fontSize: '0.75rem',
              fontWeight: 700,
              padding: '0.15rem 0.6rem',
              borderRadius: '9999px',
              marginLeft: '0.25rem',
            }}
          >
            MATAAS
          </span>
        )}
      </div>

      {/* Heart rate & date row */}
      <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--color-muted)', fontSize: '1rem' }}>
        <span>♥ {heartRate} bpm</span>
        <span>{date}</span>
      </div>

      {/* Measurer */}
      <div style={{ color: 'var(--color-muted)', fontSize: '0.95rem' }}>
        Sinukat ni: {measurer}
      </div>

      {/* Optional note */}
      {note && (
        <div
          style={{
            marginTop: '0.25rem',
            padding: '0.5rem 0.75rem',
            background: 'var(--color-bg)',
            borderRadius: '8px',
            fontSize: '0.95rem',
            color: 'var(--color-text)',
          }}
        >
          {note}
        </div>
      )}
    </div>
  );
};

export default ReadingCard;
