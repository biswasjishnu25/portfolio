import { useMemo } from 'react';
import type { PosterArt as Art } from '../data/portfolio';
import { seeded } from '../lib/util';

const T = { fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 13 } as const;

function Lulc() {
  const cells = useMemo(() => {
    const rnd = seeded(5);
    const cols = ['#2C6B8A', '#8A8F98', '#C9B37E', '#B3C55A', '#2F6B3A'];
    const out: { x: number; y: number; c: string }[] = [];
    for (let y = 0; y < 20; y++)
      for (let x = 0; x < 20; x++) {
        const n = Math.sin(x * 0.35 + 1) * Math.cos(y * 0.4) + 0.5 * Math.sin((x + y) * 0.22) + (rnd() - 0.5) * 0.6;
        const k = Math.abs(y - 13 - 2 * Math.sin(x * 0.3)) < 1.6 ? 0 : Math.hypot(x - 14, y - 5) < 3.5 ? 1 : n > 0.55 ? 4 : n > -0.4 ? 3 : 2;
        out.push({ x, y, c: cols[k] });
      }
    return out;
  }, []);
  return (
    <>
      {cells.map((c) => (
        <rect key={`${c.x}-${c.y}`} x={c.x * 15} y={c.y * 15} width="15.5" height="15.5" fill={c.c} />
      ))}
    </>
  );
}

function Lights() {
  const dots = useMemo(() => {
    const rnd = seeded(19);
    const out: { x: number; y: number; r: number; o: number }[] = [];
    for (let i = 0; i < 260; i++) {
      const x = rnd() * 300;
      const y = rnd() * 300;
      const b = rnd();
      if (Math.abs(y - 150 - Math.sin(x / 40) * 40) < 55 || b > 0.82) out.push({ x, y, r: b * 2.4 + 0.4, o: b * 0.8 + 0.2 });
    }
    return out;
  }, []);
  return (
    <>
      <rect width="300" height="300" fill="#060A14" />
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={d.r} fill="#FFD27A" opacity={d.o} />
      ))}
      <path d="M0 220C80 180 170 250 300 190" stroke="#22E4F0" strokeWidth="2.5" strokeDasharray="7 6" fill="none" />
    </>
  );
}

export default function PosterArt({ art, className }: { art: Art; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {art === 'change' && (
        <>
          <rect width="300" height="300" fill="#16241C" />
          <rect x="30" y="50" width="160" height="130" fill="#5C6E4E" stroke="#fff" strokeWidth="2" />
          <rect x="110" y="110" width="160" height="130" fill="#7A8A62" stroke="#fff" strokeWidth="2" />
          <path d="M45 160l35-50 35 35 35-60" stroke="#C9DBA6" strokeWidth="2.5" fill="none" />
          <rect x="135" y="130" width="48" height="36" fill="rgba(34,228,240,.15)" stroke="#22E4F0" strokeWidth="3" />
          <rect x="205" y="180" width="40" height="32" fill="rgba(34,228,240,.15)" stroke="#22E4F0" strokeWidth="3" />
        </>
      )}
      {art === 'defect' && (
        <>
          <rect width="300" height="300" fill="#8FAABD" />
          <rect y="250" width="300" height="50" fill="#5E7C4E" />
          <g stroke="#0B0D10" strokeWidth="4" fill="none" strokeLinejoin="round">
            <path d="M120 255L150 50L180 255M100 95H200M110 140H190M135 210L165 180M165 210L135 180M130 180L170 150M170 180L130 150" />
          </g>
          <rect x="90" y="78" width="52" height="34" fill="rgba(255,79,123,.18)" stroke="#FF4F7B" strokeWidth="3.5" />
          <rect x="90" y="56" width="74" height="22" fill="#FF4F7B" />
          <text x="96" y="72" fill="#fff" style={T}>rust 0.86</text>
          <rect x="166" y="128" width="34" height="28" fill="rgba(255,79,123,.18)" stroke="#FF4F7B" strokeWidth="3.5" />
          <rect x="200" y="128" width="78" height="22" fill="#FF4F7B" />
          <text x="206" y="144" fill="#fff" style={T}>bolt 0.79</text>
        </>
      )}
      {art === 'report' && (
        <>
          <rect width="300" height="300" fill="#26303A" />
          <rect x="70" y="30" width="160" height="240" fill="#F5F5F2" />
          <rect x="88" y="48" width="80" height="10" fill="#0B0D10" />
          <rect x="88" y="70" width="124" height="80" fill="#8FAABD" />
          <rect x="128" y="84" width="36" height="30" fill="none" stroke="#FF4F7B" strokeWidth="3" />
          <g fill="#C3C9CE">
            <rect x="88" y="164" width="124" height="7" />
            <rect x="88" y="178" width="100" height="7" />
            <rect x="88" y="192" width="114" height="7" />
            <rect x="88" y="206" width="80" height="7" />
          </g>
          <rect x="88" y="226" width="56" height="22" fill="#22E4F0" />
        </>
      )}
      {art === 'labels' && (
        <>
          <rect width="300" height="300" fill="#1B2026" />
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={18 + c * 92} y={18 + r * 92} width="80" height="80" fill="#4D6A56" />),
          )}
          <g fill="none" stroke="#22E4F0" strokeWidth="3">
            <rect x="32" y="34" width="34" height="30" />
            <rect x="126" y="48" width="40" height="34" />
            <rect x="222" y="30" width="30" height="44" />
            <rect x="34" y="128" width="40" height="40" />
            <rect x="222" y="130" width="44" height="32" />
            <rect x="130" y="222" width="38" height="40" />
          </g>
          <rect x="120" y="124" width="56" height="44" fill="none" stroke="#FF4F7B" strokeWidth="3" strokeDasharray="6 5" />
        </>
      )}
      {art === 'qaqc' && (
        <>
          <rect width="300" height="300" fill="#E8EEF0" />
          <path d="M30 240L90 180L150 205L210 120L275 90M90 180L110 70M210 120L240 225" stroke="#0B0D10" strokeWidth="4" fill="none" />
          <g fill="#fff" stroke="#0B0D10" strokeWidth="4">
            <circle cx="30" cy="240" r="9" />
            <circle cx="90" cy="180" r="9" />
            <circle cx="150" cy="205" r="9" />
            <circle cx="210" cy="120" r="9" />
            <circle cx="275" cy="90" r="9" />
            <circle cx="110" cy="70" r="9" />
          </g>
          <circle cx="250" cy="250" r="9" fill="#fff" stroke="#FF4F7B" strokeWidth="4" />
          <path d="M226 226l20 20M246 226l-20 20" stroke="#FF4F7B" strokeWidth="5" />
          <path d="M44 70l11 11 22-22" stroke="#15803D" strokeWidth="5" fill="none" />
        </>
      )}
      {art === 'lulc' && <Lulc />}
      {art === 'coast' && (
        <>
          <rect width="300" height="300" fill="#2C6B8A" />
          <path d="M0 0H300V150C260 168 230 132 190 152S130 176 90 156 30 140 0 164Z" fill="#C9B37E" />
          <path d="M0 164C30 140 60 156 90 156S150 176 190 152 260 168 300 150" stroke="#fff" strokeWidth="3.5" fill="none" />
          <path d="M0 148C30 124 60 140 90 140S150 160 190 136 260 152 300 134" stroke="#fff" strokeWidth="1.8" fill="none" opacity=".6" />
          <path d="M0 130C30 106 60 122 90 122S150 142 190 118 260 134 300 116" stroke="#FF4F7B" strokeWidth="3.5" strokeDasharray="9 7" fill="none" />
        </>
      )}
      {art === 'lights' && <Lights />}
    </svg>
  );
}
