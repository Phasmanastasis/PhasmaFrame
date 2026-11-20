'use client';

import { useState, useEffect } from 'react';
import ReadingCard from './ReadingCard';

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
  { id: '1', systolic: 145, diastolic: 92, heartRate: 82, datetime: '2026-09-28T08:00', measuredBy: 'Myself', note: 'Medyo mainit ang panahon' },
  { id: '2', systolic: 138, diastolic: 88, heartRate: 79, datetime: '2026-09-26T07:45', measuredBy: 'Family member' },
  { id: '3', systolic: 142, diastolic: 90, heartRate: 80, datetime: '2026-09-24T08:15', measuredBy: 'Myself' },
];

function formatDate(dateStr: string) {
  try {
    return new Date(dateStr).toLocaleDateString('fil-PH', {
      year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
    });
  } catch {
    return dateStr;
  }
}

export default function PatientReadingList() {
  const [readings, setReadings] = useState<Reading[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('bp_readings');
    const parsed: Reading[] = stored ? JSON.parse(stored) : [];
    setReadings(parsed.length > 0 ? parsed.slice(0, 3) : DEMO_READINGS);
  }, []);

  if (readings.length === 0) {
    return (
      <div
        style={{
          padding: '2rem 1rem',
          textAlign: 'center',
          color: 'var(--color-muted)',
          background: '#fff',
          borderRadius: 'var(--radius-card)',
          border: '2px dashed var(--color-border)',
        }}
      >
        Wala pang readings. I-tap ang "Magdagdag ng Reading" para magsimula.
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {readings.map((r) => (
        <ReadingCard
          key={r.id}
          systolic={r.systolic}
          diastolic={r.diastolic}
          heartRate={r.heartRate}
          date={formatDate(r.datetime)}
          measurer={r.measuredBy}
          note={r.note}
        />
      ))}
    </div>
  );
}
