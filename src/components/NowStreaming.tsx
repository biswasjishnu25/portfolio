import { seasons } from '../data/portfolio';
import { dateRange } from '../lib/util';

/** Current roles, shown as wide "now streaming" cards. */
export default function NowStreaming() {
  const now = seasons.flatMap((s) => s.episodes.map((e) => ({ ...e, season: s }))).filter((e) => e.end === null);
  return (
    <section className="block" id="now" aria-labelledby="now-h">
      <div className="block-head">
        <h2 id="now-h">Now streaming</h2>
        <p className="muted">What I’m working on this season.</p>
      </div>
      <div className="now-grid">
        {now.map((e) => (
          <article key={e.title} className="now-card">
            <p className="kicker">
              Season {e.season.n} · {e.season.city}
            </p>
            <h3>{e.title}</h3>
            <p className="ep-org">{e.org}</p>
            <p className="ep-meta">{dateRange(e.start, e.end)}</p>
            <p className="muted">{e.summary}</p>
            <span className="live">Live</span>
          </article>
        ))}
      </div>
    </section>
  );
}
