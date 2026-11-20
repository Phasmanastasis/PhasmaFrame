'use client';

import { useState, type FC, type ReactNode } from 'react';

interface Step {
  label: string;
  content: ReactNode;
}

interface StepFlowProps {
  steps: Step[];
  onComplete?: () => void;
}

const StepFlow: FC<StepFlowProps> = ({ steps, onComplete }) => {
  const [current, setCurrent] = useState(0);

  const isLast = current === steps.length - 1;

  const goNext = () => {
    if (isLast) {
      onComplete?.();
    } else {
      setCurrent((c) => c + 1);
    }
  };

  const goPrev = () => {
    setCurrent((c) => Math.max(0, c - 1));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Step indicator */}
      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        {steps.map((s, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              flex: i < steps.length - 1 ? 1 : 'none',
            }}
          >
            <div
              style={{
                width: '2rem',
                height: '2rem',
                borderRadius: '9999px',
                background: i <= current ? 'var(--color-navy)' : 'var(--color-border)',
                color: i <= current ? '#fff' : 'var(--color-muted)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                fontSize: '0.9rem',
                flexShrink: 0,
              }}
            >
              {i < current ? '✓' : i + 1}
            </div>
            {i < steps.length - 1 && (
              <div
                style={{
                  flex: 1,
                  height: '3px',
                  background: i < current ? 'var(--color-navy)' : 'var(--color-border)',
                  borderRadius: '9999px',
                }}
              />
            )}
          </div>
        ))}
      </div>

      {/* Step label */}
      <div style={{ fontSize: '0.9rem', color: 'var(--color-muted)', fontWeight: 600 }}>
        Hakbang {current + 1} ng {steps.length}: {steps[current].label}
      </div>

      {/* Step content */}
      <div>{steps[current].content}</div>

      {/* Navigation */}
      <div style={{ display: 'flex', gap: '1rem' }}>
        {current > 0 && (
          <button
            onClick={goPrev}
            style={{
              flex: 1,
              minHeight: '56px',
              borderRadius: '9999px',
              border: '2px solid var(--color-navy)',
              background: '#fff',
              color: 'var(--color-navy)',
              fontWeight: 700,
              fontSize: '1rem',
              cursor: 'pointer',
            }}
          >
            ← Bumalik
          </button>
        )}
        <button
          onClick={goNext}
          style={{
            flex: 2,
            minHeight: '56px',
            borderRadius: '9999px',
            background: 'var(--color-navy)',
            color: '#fff',
            fontWeight: 700,
            fontSize: '1rem',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          {isLast ? 'Tapos na ✓' : 'Susunod →'}
        </button>
      </div>
    </div>
  );
};

export default StepFlow;
