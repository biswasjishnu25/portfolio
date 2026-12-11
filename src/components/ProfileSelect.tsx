import type { ReactElement } from 'react';
import { profiles, type ProfileId } from '../data/portfolio';

const ICONS: Record<ProfileId, ReactElement> = {
  recruiter: (
    <path d="M18 22h28v22H18zM26 22v-5h12v5M18 31h28" fill="none" stroke="#0B0D10" strokeWidth="3.5" strokeLinejoin="round" />
  ),
  gis: (
    <g fill="none" stroke="#0B0D10" strokeWidth="3.5" strokeLinejoin="round">
      <path d="M14 20l12-4 12 4 12-4v28l-12 4-12-4-12 4z" />
      <path d="M26 16v28M38 20v28" />
    </g>
  ),
  ml: (
    <g fill="none" stroke="#0B0D10" strokeWidth="3.5">
      <rect x="16" y="16" width="32" height="32" />
      <rect x="23" y="22" width="14" height="12" stroke="#0B0D10" strokeDasharray="0" />
      <path d="M23 18h10" />
    </g>
  ),
  browsing: (
    <g fill="none" stroke="#0B0D10" strokeWidth="3.5" strokeLinejoin="round">
      <path d="M20 26h24l-3 22H23z" />
      <circle cx="25" cy="21" r="5" />
      <circle cx="33" cy="18" r="5" />
      <circle cx="40" cy="22" r="5" />
    </g>
  ),
};

export default function ProfileSelect({ current, onPick }: { current: ProfileId; onPick: (id: ProfileId) => void }) {
  return (
    <div className="profiles">
      <h1>Who’s watching?</h1>
      <p className="muted">Pick a profile and the catalogue reorders itself for you.</p>
      <ul>
        {profiles.map((p, i) => (
          <li key={p.id}>
            <button onClick={() => onPick(p.id)} autoFocus={i === 0} aria-current={p.id === current ? 'true' : undefined}>
              <span className="avatar" style={{ background: p.color }}>
                <svg viewBox="0 0 64 64" aria-hidden="true">
                  {ICONS[p.id]}
                </svg>
              </span>
              <span className="pname">{p.name}</span>
              <span className="pblurb">{p.blurb}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
