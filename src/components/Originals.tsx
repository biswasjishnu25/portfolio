import { useRef } from 'react';
import { originals, type Original } from '../data/portfolio';
import PosterArt from './PosterArt';
import { RealPhoto } from './Photo';
import { photos } from '../data/photos';

const GENRES: Original['genre'][] = ['Computer vision', 'GIS automation', 'Remote sensing'];

export function Poster({ item, onOpen }: { item: Original; onOpen: (o: Original) => void }) {
  return (
    <button className="poster" onClick={() => onOpen(item)} aria-label={`${item.title}: ${item.logline}`}>
      <RealPhoto photo={photos[item.id]?.main} className="poster-art" width={480} fallback={<PosterArt art={item.art} className="poster-art" />} />
      <span className="poster-shade" aria-hidden="true" />
      {item.badge && <span className="badge">{item.badge}</span>}
      <span className="poster-tag" aria-hidden="true">
        J ORIGINAL
      </span>
      <span className="poster-title">{item.title}</span>
      <span className="poster-sub">{item.genre}</span>
    </button>
  );
}

function Rail({ title, items, onOpen }: { title: string; items: Original[]; onOpen: (o: Original) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const page = (dir: number) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: 'smooth' });
  };
  return (
    <div className="rail-wrap">
      <div className="rail-head">
        <h3>{title}</h3>
        <div className="rail-btns">
          <button onClick={() => page(-1)} aria-label={`Scroll ${title} left`}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.5" />
            </svg>
          </button>
          <button onClick={() => page(1)} aria-label={`Scroll ${title} right`}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.5" />
            </svg>
          </button>
        </div>
      </div>
      <div
        className="rail"
        ref={ref}
        tabIndex={0}
        aria-label={`${title} projects`}
        onKeyDown={(e) => {
          if (e.target !== e.currentTarget) return;
          if (e.key === 'ArrowRight') page(1);
          if (e.key === 'ArrowLeft') page(-1);
        }}
      >
        {items.map((o) => (
          <Poster key={o.id} item={o} onOpen={onOpen} />
        ))}
      </div>
    </div>
  );
}

export default function Originals({ first, onOpen }: { first: Original['genre'] | null; onOpen: (o: Original) => void }) {
  const order = first ? [first, ...GENRES.filter((g) => g !== first)] : GENRES;
  const all = first ? [...originals].sort((a, b) => Number(b.genre === first) - Number(a.genre === first)) : originals;
  return (
    <section className="block" id="originals" aria-labelledby="orig-h">
      <div className="block-head">
        <h2 id="orig-h">J Originals</h2>
        <p className="muted">Every project, as a title. Open one for the full story and its results on real, published data.</p>
      </div>
      <Rail title="All originals" items={all} onOpen={onOpen} />
      {order.map((g) => (
        <Rail key={g} title={g} items={originals.filter((o) => o.genre === g)} onOpen={onOpen} />
      ))}
    </section>
  );
}
