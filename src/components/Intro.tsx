import { useEffect, useState } from 'react';
import { person } from '../data/portfolio';
import { useReducedMotion } from '../hooks/useReducedMotion';

/** Opening sequence: studio card, name reveal, portrait, Play. Enter plays, Escape skips. */
export default function Intro({ onDone }: { onDone: () => void }) {
  const reduced = useReducedMotion();
  const [step, setStep] = useState(reduced ? 3 : 0);

  useEffect(() => {
    if (reduced) {
      setStep(3);
      return;
    }
    const t = [setTimeout(() => setStep(1), 1500), setTimeout(() => setStep(2), 2900), setTimeout(() => setStep(3), 3900)];
    return () => t.forEach(clearTimeout);
  }, [reduced]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') onDone();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onDone]);

  return (
    <div className="intro" data-step={step}>
      <p className="studio">A Jishnu Biswas production</p>
      <div className="reveal">
        <span className="bar" aria-hidden="true" />
        <h1 className="wordmark">{person.short.toUpperCase()}</h1>
        <p className="subtitle">The Series</p>
      </div>
      <img className="intro-portrait" src={person.portrait} alt="" aria-hidden="true" />
      <div className="intro-actions">
        <button className="play" onClick={onDone} autoFocus={step === 3}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M7 4.5v15l12.5-7.5z" fill="currentColor" />
          </svg>
          Play
        </button>
      </div>
      <button className="skip" onClick={onDone}>
        Skip intro
      </button>
    </div>
  );
}
