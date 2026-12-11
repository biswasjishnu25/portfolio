import { useEffect, useState, type ReactNode } from 'react';
import type { Photo } from '../data/photos';

const COMMONS = 'https://commons.wikimedia.org';

export function photoUrl(p: Photo, width: number): string {
  if (p.kind === 'nasa') return p.src;
  return `${COMMONS}/wiki/Special:FilePath/${encodeURIComponent(p.src.replace(/ /g, '_'))}?width=${width}`;
}

function filePage(p: Photo): string {
  return p.kind === 'commons' ? `${COMMONS}/wiki/File:${encodeURIComponent(p.src.replace(/ /g, '_'))}` : p.page;
}

interface Credit {
  author: string;
  license: string;
  licenseUrl?: string;
}

const cache = new Map<string, Promise<Credit | null>>();
const text = (html?: string) => {
  if (!html) return '';
  const d = new DOMParser().parseFromString(html, 'text/html');
  return (d.body.textContent || '').replace(/\s+/g, ' ').trim();
};

/** Reads a Commons file's author and licence from the public API (CORS via origin=*). */
function commonsCredit(file: string): Promise<Credit | null> {
  if (!cache.has(file)) {
    const url = `${COMMONS}/w/api.php?action=query&format=json&origin=*&prop=imageinfo&iiprop=extmetadata&titles=${encodeURIComponent(`File:${file}`)}`;
    cache.set(
      file,
      fetch(url)
        .then((r) => r.json())
        .then((j) => {
          const page = Object.values(j?.query?.pages ?? {})[0] as { imageinfo?: { extmetadata?: Record<string, { value?: string }> }[] } | undefined;
          const m = page?.imageinfo?.[0]?.extmetadata;
          if (!m) return null;
          return {
            author: text(m.Artist?.value) || 'Unknown author',
            license: text(m.LicenseShortName?.value) || 'see file page',
            licenseUrl: m.LicenseUrl?.value,
          };
        })
        .catch(() => null),
    );
  }
  return cache.get(file)!;
}

/** A real image that falls back to the drawn art if it cannot load. */
export function RealPhoto({ photo, fallback, className, width = 800 }: { photo?: Photo; fallback: ReactNode; className?: string; width?: number }) {
  const [failed, setFailed] = useState(false);
  if (!photo || failed) return <>{fallback}</>;
  return <img className={className} src={photoUrl(photo, width)} alt={photo.alt} loading="lazy" decoding="async" onError={() => setFailed(true)} />;
}

export function PhotoCredit({ photo, label = 'Image' }: { photo: Photo; label?: string }) {
  const [c, setC] = useState<Credit | null | undefined>(photo.kind === 'nasa' ? null : undefined);
  useEffect(() => {
    if (photo.kind !== 'commons') return;
    let live = true;
    commonsCredit(photo.src).then((v) => live && setC(v));
    return () => {
      live = false;
    };
  }, [photo]);

  if (photo.kind === 'nasa')
    return (
      <span>
        {label}: {photo.credit}
        {photo.date ? `, ${photo.date}` : ''}. Public domain.{' '}
        <a href={photo.page} target="_blank" rel="noreferrer">
          Source
        </a>
      </span>
    );
  return (
    <span>
      {label}: {c ? c.author : 'Wikimedia Commons contributor'}
      {c ? (
        <>
          ,{' '}
          {c.licenseUrl ? (
            <a href={c.licenseUrl} target="_blank" rel="noreferrer">
              {c.license}
            </a>
          ) : (
            c.license
          )}
        </>
      ) : null}
      , via{' '}
      <a href={filePage(photo)} target="_blank" rel="noreferrer">
        Wikimedia Commons
      </a>
      .
    </span>
  );
}

/** Two real images of the same place on different dates, compared with a slider. */
export function BeforeAfter({ before, after, fallback }: { before: Photo; after: Photo; fallback: ReactNode }) {
  const [pos, setPos] = useState(50);
  const [failed, setFailed] = useState(false);
  if (failed) return <>{fallback}</>;
  return (
    <div className="ba">
      <img src={photoUrl(after, 1400)} alt={after.alt} onError={() => setFailed(true)} />
      <img src={photoUrl(before, 1400)} alt={before.alt} style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} onError={() => setFailed(true)} />
      <span className="ba-line" style={{ left: `${pos}%` }} aria-hidden="true" />
      <span className="ba-tag l">{before.date}</span>
      <span className="ba-tag r">{after.date}</span>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`Compare ${before.date} with ${after.date}`}
      />
    </div>
  );
}
