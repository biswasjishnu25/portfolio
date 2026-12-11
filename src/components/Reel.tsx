import { useCallback, useEffect, useState } from 'react';
import { highlights } from '../data/portfolio';
import { useReducedMotion } from '../hooks/useReducedMotion';

const DURATION = 4200;

/** Highlight reel: one result per slide, auto-advancing, with pause and arrow keys. */
export default function Reel({ onClose }: { onClose: () => void }) {
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(reduced);
  const [t, setT] = useState(0);

  const go = useCallback((n: number) => {
    setT(0);
    setI((n + highlights.length) % highlights.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const start = performance.now() - t * DURATION;
    let raf = 0;
    const tick = (now: number) => {
      const k = (now - start) / DURATION;
      if (k >= 1) {
        if (i === highlights.length - 1) {
          setT(1);
          setPaused(true);
          return;
        }
        go(i + 1);
        return;
      }
      setT(k);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, paused]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(i + 1);
      if (e.key === 'ArrowLeft') go(i - 1);
      if (e.key === ' ') {
        e.preventDefault();
        setPaused((p) => !p);
      }
    };
    window.addEventListener('keydown', onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
    };
  }, [i, go, onClose]);

  const h = highlights[i];
  return (
    <div className="reel" role="dialog" aria-modal="true" aria-label="Highlight reel">
      <div className="segs" aria-hidden="true">
        {highlights.map((_, n) => (
          <span key={n}>
            <i style={{ width: `${n < i ? 100 : n === i ? t * 100 : 0}%` }} />
          </span>
        ))}
      </div>
      <div className="reel-top">
        <span>
          Highlight {i + 1} of {highlights.length}
        </span>
        <button className="x static" onClick={onClose} aria-label="Close reel" autoFocus>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      <div className="slide" key={i} aria-live="polite">
        <p className="big">{h.value}</p>
        <p className="lbl">{h.label}</p>
        <p className="ctx">{h.context}</p>
      </div>
      <div className="reel-ctl">
        <button onClick={() => go(i - 1)} aria-label="Previous highlight">
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.5" />
          </svg>
        </button>
        <button onClick={() => setPaused((p) => !p)} aria-label={paused ? 'Play' : 'Pause'}>
          {paused ? (
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
              <path d="M7 4.5v15l12.5-7.5z" fill="currentColor" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
              <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" />
            </svg>
          )}
        </button>
        <button onClick={() => go(i + 1)} aria-label="Next highlight">
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.5" />
          </svg>
        </button>
      </div>
    </div>
  );
}
