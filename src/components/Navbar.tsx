import { useEffect, useState } from 'react';

const LINKS = [
  ['#top', 'Home'],
  ['#seasons', 'Seasons'],
  ['#originals', 'Originals'],
  ['#skills', 'Skills'],
  ['#/contact', 'Contact'],
];

export default function Navbar() {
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
    </header>
  );
}
