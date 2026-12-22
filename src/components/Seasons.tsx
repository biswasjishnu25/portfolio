import { useCallback, useState, type KeyboardEvent } from 'react';
import { seasons } from '../data/portfolio';
import { dateRange } from '../lib/util';
import JourneyMap from './JourneyMap';

/** My journey as seasons and episodes, with the route traced on a satellite map. */
export default function Seasons() {
  const [active, setActive] = useState(seasons.length - 1);
  const [open, setOpen] = useState<string | null>(null);
  const pick = useCallback((i: number) => setActive(i), []);
  const s = seasons[active];

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const n = (active + (e.key === 'ArrowRight' ? 1 : -1) + seasons.length) % seasons.length;
    setActive(n);
    document.getElementById(`season-tab-${n}`)?.focus();
  };

  return (
    <section className="block seasons" id="seasons" aria-labelledby="seasons-h">
      <div className="block-head">
        <h2 id="seasons-h">My journey</h2>
        <p className="muted">Five cities, told as seasons. Pick one to follow the route.</p>
      </div>
      <div className="tabs" role="tablist" aria-label="Seasons" onKeyDown={onKey}>
        {seasons.map((x, i) => (
          <button
            key={x.n}
            id={`season-tab-${i}`}
            role="tab"
            aria-selected={i === active}
            aria-controls="season-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
          >
            <span className="sn">Season {x.n}</span>
            <span className="sc">{x.city}</span>
          </button>
        ))}
      </div>
      <div className="season-grid">
        <div id="season-panel" role="tabpanel" aria-labelledby={`season-tab-${active}`} className="season-panel" key={active}>
          <p className="kicker">
            Season {s.n} · {s.city}, {s.state}
          </p>
          <h3 className="season-title">{s.title}</h3>
          <p className="muted">{s.logline}</p>
          <ol className="episodes">
            {s.episodes.map((ep, i) => {
              const id = `${s.n}-${i}`;
              const isOpen = open === id;
              return (
                <li key={id} className="episode">
                  <div className="ep-num" aria-hidden="true">
                    {i + 1}
                  </div>
                  <div className="ep-body">
                    <p className="ep-meta">
                      Episode {i + 1} · {dateRange(ep.start, ep.end)}
                    </p>
                    <h4>{ep.title}</h4>
                    <p className="ep-org">{ep.org}</p>
                    <p className="ep-sum">{ep.summary}</p>
                    {ep.bullets.length > 0 && (
                      <>
                        <button className="link" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : id)}>
                          {isOpen ? 'Hide details' : `Episode details (${ep.bullets.length})`}
                        </button>
                        {isOpen && (
                          <ul className="ep-bullets">
                            {ep.bullets.map((b) => (
                              <li key={b.slice(0, 24)}>{b}</li>
                            ))}
                          </ul>
                        )}
                      </>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
        <JourneyMap active={active} onPick={pick} />
      </div>
    </section>
  );
}
