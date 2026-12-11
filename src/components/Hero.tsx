import { useMemo, useRef, type MouseEvent } from 'react';
import { originals, person, seasons, type Original, type Profile } from '../data/portfolio';
import { contourField } from '../lib/util';
import { useFinePointer, useReducedMotion } from '../hooks/useReducedMotion';

interface Props {
  profile: Profile;
  featured: Original;
  onPlay: () => void;
  onMore: () => void;
  onFeatured: () => void;
}

export default function Hero({ profile, featured, onPlay, onMore, onFeatured }: Props) {
  const topo = useMemo(() => contourField(1400, 800, 11, 9), []);
  const art = useRef<HTMLDivElement>(null);
  const fine = useFinePointer();
  const reduced = useReducedMotion();

  const onMove = (e: MouseEvent<HTMLElement>) => {
    if (!fine || reduced || !art.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    art.current.style.setProperty('--px', `${x * -18}px`);
    art.current.style.setProperty('--py', `${y * -12}px`);
  };

  return (
    <section className="hero" id="top" onMouseMove={onMove} aria-label="Featured">
      <svg className="hero-topo" viewBox="0 0 1400 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path d={topo} />
      </svg>
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-art" ref={art} aria-hidden="true">
        <span className="ring r1" />
        <span className="ring r2" />
        <img src={person.portrait} alt="" />
      </div>
      <div className="hero-copy">
        <p className="kicker">
          <span className="j">J</span> A Jishnu Biswas series
        </p>
        <h1 className="title">
          Jishnu<span>: The Series</span>
        </h1>
        <ul className="meta" aria-label="Series details">
          <li className="new">New season: Guwahati</li>
          <li>2024 – present</li>
          <li>{seasons.length} seasons</li>
          <li>{originals.length} originals</li>
        </ul>
        <p className="logline">{person.logline}</p>
        <div className="ctas">
          <button className="btn primary" onClick={onPlay}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M7 4.5v15l12.5-7.5z" fill="currentColor" />
            </svg>
            Play intro
          </button>
          <button className="btn ghost" onClick={onMore}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="M12 11v6M12 7.5v.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
            More info
          </button>
        </div>
        <button className="featured" onClick={onFeatured}>
          <span className="fl">Picked for {profile.name.toLowerCase()}</span>
          <span className="ft">{featured.title}</span>
          <span className="fs">{featured.logline}</span>
        </button>
      </div>
    </section>
  );
}
