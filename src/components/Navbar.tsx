import { useEffect, useState } from 'react';
import type { Profile } from '../data/portfolio';

const LINKS = [
  ['#top', 'Home'],
  ['#seasons', 'Seasons'],
  ['#originals', 'Originals'],
  ['#skills', 'Skills'],
  ['#contact', 'Contact'],
];

export default function Navbar({ profile, onSwitch }: { profile: Profile; onSwitch: () => void }) {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <header className={`nav${solid ? ' solid' : ''}`}>
      <a className="logo" href="#top" aria-label="Jishnu: The Series, home">
        JISHNU
      </a>
      <nav aria-label="Sections">
        {LINKS.map(([href, label]) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>
      <button className="who" onClick={onSwitch} aria-label={`Watching as ${profile.name}. Switch profile`}>
        <span className="mini" style={{ background: profile.color }} aria-hidden="true" />
        <span className="who-name">{profile.name}</span>
      </button>
    </header>
  );
}
