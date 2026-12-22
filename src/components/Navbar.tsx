import { useEffect, useRef, useState } from 'react';

// [href, label, section id on the home page]. Home also covers "Now streaming".
const LINKS = [
  ['#top', 'Home', 'top'],
  ['#seasons', 'Seasons', 'seasons'],
  ['#originals', 'Originals', 'originals'],
  ['#skills', 'Skills', 'skills'],
  ['#/contact', 'Contact', 'contact'],
] as const;

const SPY_IDS = ['top', 'seasons', 'originals', 'skills'];

export default function Navbar({ contact = false }: { contact?: boolean }) {
  const [solid, setSolid] = useState(false);
  const [current, setCurrent] = useState(contact ? 'contact' : 'top');
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    if (contact) {
      setCurrent('contact');
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      setSolid(window.scrollY > 40);
      // the section that crosses a line about a third of the way down the screen is the current one
      const probe = window.innerHeight * 0.35;
      let id = 'top';
      for (const sid of SPY_IDS) {
        const el = document.getElementById(sid);
        if (el && el.getBoundingClientRect().top <= probe) id = sid;
      }
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atEnd && document.getElementById('skills')) id = 'skills';
      setCurrent(id);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [contact]);

  useEffect(() => {
    if (contact) setSolid(true);
  }, [contact]);

  // keep the highlighted tab visible when the bar scrolls sideways on small screens
  useEffect(() => {
    nav.current?.querySelector('[aria-current="page"]')?.scrollIntoView({ inline: 'center', block: 'nearest' });
  }, [current]);

  return (
    <header className={`nav${solid ? ' solid' : ''}`}>
      <a className="logo" href="#top" aria-label="Jishnu: The Series, home">
        JISHNU
      </a>
      <nav aria-label="Sections" ref={nav}>
        {LINKS.map(([href, label, id]) => (
          <a key={href} href={href} className={current === id ? 'active' : undefined} aria-current={current === id ? 'page' : undefined}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
