import type { CSSProperties } from 'react';
import { skillGenres } from '../data/portfolio';

export default function Skills() {
  return (
    <section className="block" id="skills" aria-labelledby="skills-h">
      <div className="block-head">
        <h2 id="skills-h">Browse by genre</h2>
        <p className="muted">The tools behind every season.</p>
      </div>
      <div className="genres">
        {skillGenres.map((g) => (
          <article key={g.name} className="genre" style={{ '--g': g.color } as CSSProperties}>
            <h3>{g.name}</h3>
            <ul className="chips">
              {g.items.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
