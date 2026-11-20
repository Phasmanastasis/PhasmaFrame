'use client';

import { useState } from 'react';

const now = () => {
  const d = new Date();
  return d.toISOString().slice(0, 16);
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '0.75rem 1rem',
  fontSize: '1.25rem',
  fontWeight: 700,
  border: '2px solid var(--color-border)',
  borderRadius: '12px',
  background: '#fff',
  color: 'var(--color-text)',
  minHeight: '56px',
  fontVariantNumeric: 'tabular-nums',
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontWeight: 700,
  fontSize: '1rem',
  marginBottom: '0.4rem',
  color: 'var(--color-navy)',
};

const fieldStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0',
};

interface Reading {
  systolic: number;
  diastolic: number;
  heartRate: number;
  datetime: string;
  measuredBy: string;
  enteredBy: string;
  note: string;
  id: string;
}

export default function AddReadingForm() {
  const [systolic, setSystolic] = useState('');
  const [diastolic, setDiastolic] = useState('');
  const [heartRate, setHeartRate] = useState('');
  const [datetime, setDatetime] = useState(now());
  const [measuredBy, setMeasuredBy] = useState('Myself');
  const [enteredBy, setEnteredBy] = useState('Myself');
  const [note, setNote] = useState('');
  const [saved, setSaved] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  const validate = () => {
    const errs: string[] = [];
    const s = parseInt(systolic);
    const d = parseInt(diastolic);
    const hr = parseInt(heartRate);
    if (!systolic || isNaN(s) || s < 60 || s > 250) errs.push('Ilagay ang tamang upper number (60–250).');
    if (!diastolic || isNaN(d) || d < 40 || d > 150) errs.push('Ilagay ang tamang lower number (40–150).');
    if (!heartRate || isNaN(hr) || hr < 30 || hr > 220) errs.push('Ilagay ang tamang heart rate (30–220).');
    return errs;
  };

  const handleSave = () => {
    const errs = validate();
    if (errs.length > 0) {
      setErrors(errs);
      return;
    }
    setErrors([]);

    const reading: Reading = {
      id: crypto.randomUUID(),
      systolic: parseInt(systolic),
      diastolic: parseInt(diastolic),
      heartRate: parseInt(heartRate),
      datetime,
      measuredBy,
      enteredBy,
      note,
    };

    const stored = localStorage.getItem('bp_readings');
    const readings: Reading[] = stored ? JSON.parse(stored) : [];
    readings.unshift(reading);
    localStorage.setItem('bp_readings', JSON.stringify(readings));

    setSaved(true);
    setTimeout(() => {
      window.location.href = '/patient';
    }, 1800);
  };

  if (saved) {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1rem',
          padding: '3rem 1rem',
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: '4rem' }}>✅</div>
        <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-navy)' }}>
          Nai-save na!
        </div>
        <div style={{ color: 'var(--color-muted)' }}>Ibinabalik sa inyong rekord…</div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Error list */}
      {errors.length > 0 && (
        <div
          style={{
            background: '#fef2f2',
            border: '2px solid var(--color-red)',
            borderRadius: '12px',
            padding: '1rem',
            color: 'var(--color-red)',
            fontWeight: 600,
          }}
        >
          {errors.map((e, i) => <div key={i}>{e}</div>)}
        </div>
      )}

      {/* Systolic */}
      <div style={fieldStyle}>
        <label style={labelStyle} htmlFor="systolic">
          Upper number (Systolic)
        </label>
        <input
          id="systolic"
          type="number"
          inputMode="numeric"
          placeholder="e.g. 138"
          value={systolic}
          onChange={(e) => setSystolic(e.target.value)}
          style={inputStyle}
          min={60}
          max={250}
        />
      </div>

      {/* Diastolic */}
      <div style={fieldStyle}>
        <label style={labelStyle} htmlFor="diastolic">
          Lower number (Diastolic)
        </label>
        <input
          id="diastolic"
          type="number"
          inputMode="numeric"
          placeholder="e.g. 88"
          value={diastolic}
          onChange={(e) => setDiastolic(e.target.value)}
          style={inputStyle}
          min={40}
          max={150}
        />
      </div>

      {/* Heart Rate */}
      <div style={fieldStyle}>
        <label style={labelStyle} htmlFor="heartRate">
          Heart Rate (beats per minute)
        </label>
        <input
          id="heartRate"
          type="number"
          inputMode="numeric"
          placeholder="e.g. 78"
          value={heartRate}
          onChange={(e) => setHeartRate(e.target.value)}
          style={inputStyle}
          min={30}
          max={220}
        />
      </div>

      {/* Divider */}
      <hr style={{ border: 'none', borderTop: '2px solid var(--color-border)' }} />

      {/* Date & Time */}
      <div style={fieldStyle}>
        <label style={labelStyle} htmlFor="datetime">
          Petsa at Oras
        </label>
        <input
          id="datetime"
          type="datetime-local"
          value={datetime}
          onChange={(e) => setDatetime(e.target.value)}
          style={{ ...inputStyle, fontSize: '1rem', fontWeight: 600 }}
        />
      </div>

      {/* Measured by */}
      <div style={fieldStyle}>
        <label style={labelStyle} htmlFor="measuredBy">
          Sinukat ni (Measured by)
        </label>
        <select
          id="measuredBy"
          value={measuredBy}
          onChange={(e) => setMeasuredBy(e.target.value)}
          style={{ ...inputStyle, fontWeight: 600 }}
        >
          <option value="Myself">Ako mismo (Myself)</option>
          <option value="Family member">Miyembro ng pamilya (Family member)</option>
          <option value="Health worker">Manggagawang pangkalusugan (Health worker)</option>
        </select>
      </div>

      {/* Entered by */}
      <div style={fieldStyle}>
        <label style={labelStyle} htmlFor="enteredBy">
          Nag-input ni (Entered by)
        </label>
        <select
          id="enteredBy"
          value={enteredBy}
          onChange={(e) => setEnteredBy(e.target.value)}
          style={{ ...inputStyle, fontWeight: 600 }}
        >
          <option value="Myself">Ako mismo (Myself)</option>
          <option value="Family member">Miyembro ng pamilya (Family member)</option>
        </select>
      </div>

      {/* Note */}
      <div style={fieldStyle}>
        <label style={labelStyle} htmlFor="note">
          Tala (Optional note)
        </label>
        <textarea
          id="note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Optional: May idinagdag na paalala o sintomas?"
          rows={3}
          style={{
            width: '100%',
            padding: '0.75rem 1rem',
            fontSize: '1rem',
            border: '2px solid var(--color-border)',
            borderRadius: '12px',
            background: '#fff',
            color: 'var(--color-text)',
            resize: 'vertical',
            fontFamily: 'inherit',
          }}
        />
      </div>

      {/* Save button */}
      <button
        onClick={handleSave}
        style={{
          width: '100%',
          minHeight: '64px',
          borderRadius: '9999px',
          background: 'var(--color-navy)',
          color: '#fff',
          fontWeight: 800,
          fontSize: '1.25rem',
          border: 'none',
          cursor: 'pointer',
          marginTop: '0.5rem',
        }}
      >
        💾 I-save ang Reading
      </button>

      {/* Cancel */}
      <a
        href="/patient"
        style={{
          display: 'block',
          textAlign: 'center',
          color: 'var(--color-muted)',
          fontSize: '1rem',
          padding: '0.75rem',
          textDecoration: 'underline',
        }}
      >
        Kanselahin
      </a>
    </div>
  );
}
