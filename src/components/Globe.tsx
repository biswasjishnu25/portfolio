import { useEffect, useRef } from 'react';
import { geoDistance, geoGraticule10, geoInterpolate, geoOrthographic, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology } from 'topojson-specification';
import landTopo from 'world-atlas/land-110m.json';
import { seasons } from '../data/portfolio';
import { useReducedMotion } from '../hooks/useReducedMotion';

const topo = landTopo as unknown as Topology;
const land = feature(topo, topo.objects.land);
const pts = seasons.map((s) => [s.lon, s.lat] as [number, number]);

interface Props {
  active: number; // season index
  onPick: (i: number) => void;
}

/** Draggable orthographic globe with the journey route drawn up to the active season. */
export default function Globe({ active, onPick }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const state = useRef({ rot: [-84, -22] as [number, number], route: active, zoom: 3.4, active });
  state.current.active = active;
  const reduced = useReducedMotion();

  const draw = () => {
    const el = svg.current;
    const b = box.current;
    if (!el || !b) return;
    const W = b.clientWidth;
    const H = b.clientHeight;
    if (!W || !H) return;
    const { rot, route, zoom, active: act } = state.current;
    const R = Math.min(W, H) * 0.42 * zoom * (W < 520 ? 0.78 : 1);
    const pr = geoOrthographic().rotate(rot).scale(R).translate([W / 2, H / 2]).clipAngle(90).precision(0.4);
    const path = geoPath(pr);
    const centre: [number, number] = [-rot[0], -rot[1]];
    let o =
      '<defs><radialGradient id="g-oc" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#2D79B3"/><stop offset=".7" stop-color="#0F3E68"/><stop offset="1" stop-color="#082640"/></radialGradient>' +
      '<radialGradient id="g-sh" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></radialGradient></defs>';
    o += `<path d="${path({ type: 'Sphere' })}" fill="url(#g-oc)"/>`;
    o += `<path d="${path(geoGraticule10())}" fill="none" stroke="#9CC7E8" stroke-opacity=".2" stroke-width=".8"/>`;
    o += `<path d="${path(land)}" fill="#7F9A5C" stroke="#C9DBA6" stroke-width=".7"/>`;
    o += `<path d="${path({ type: 'Sphere' })}" fill="url(#g-sh)"/>`;
    const full = Math.floor(route);
    const coords = pts.slice(0, full + 1);
    const frac = route - full;
    if (frac > 0 && pts[full + 1]) coords.push(geoInterpolate(pts[full], pts[full + 1])(frac));
    if (coords.length > 1) {
      const d = path({ type: 'LineString', coordinates: coords });
      o += `<path d="${d}" fill="none" stroke="#FF4F7B" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 7"/><path d="${d}" fill="none" stroke="#FF4F7B" stroke-width="1.5" opacity=".7"/>`;
    }
    seasons.forEach((s, i) => {
      if (geoDistance([s.lon, s.lat], centre) > Math.PI / 2 - 0.02) return;
      const p = pr([s.lon, s.lat]);
      if (!p) return;
      const [x, y] = p;
      const on = i === act;
      const left = s.lon < 82;
      o += `<g data-i="${i}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="16" fill="transparent"/>`;
      if (on) o += `<circle cx="${x}" cy="${y}" r="13" fill="none" stroke="#fff" stroke-width="2"/>`;
      o += `<circle cx="${x}" cy="${y}" r="${on ? 7 : 5.5}" fill="${i <= Math.ceil(route) ? '#FF4F7B' : '#9AA6B2'}" stroke="#fff" stroke-width="2"/>`;
      o += `<text x="${x + (left ? -12 : 12)}" y="${y + 4}" text-anchor="${left ? 'end' : 'start'}" class="g-lbl">S${s.n} ${s.city}</text></g>`;
    });
    el.innerHTML = o;
  };

  // resize
  useEffect(() => {
    const ro = new ResizeObserver(draw);
    if (box.current) ro.observe(box.current);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // fly to the active season and grow the route
  useEffect(() => {
    const s = seasons[active];
    const st = state.current;
    // aim between the active city and the middle of the route so the whole journey stays in view
    const to: [number, number] = [-(s.lon + 83) / 2, -(s.lat + 24) / 2];
    const from = st.rot.slice() as [number, number];
    const r0 = st.route;
    if (reduced) {
      st.rot = to;
      st.route = active;
      draw();
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const step = (now: number) => {
      const k = Math.min((now - t0) / 900, 1);
      const e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
      st.rot = [from[0] + (to[0] - from[0]) * e, from[1] + (to[1] - from[1]) * e];
      st.route = r0 + (active - r0) * e;
      draw();
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, reduced]);

  // drag, zoom and click
  useEffect(() => {
    const b = box.current;
    if (!b) return;
    let drag: { x: number; y: number; r: [number, number]; moved: boolean } | null = null;
    const down = (e: PointerEvent) => {
      if ((e.target as Element).closest('button')) return;
      drag = { x: e.clientX, y: e.clientY, r: state.current.rot.slice() as [number, number], moved: false };
      b.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      const dy = e.clientY - drag.y;
      if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true;
      if (!drag.moved) return;
      const k = 0.25 / state.current.zoom;
      state.current.rot = [drag.r[0] + dx * k, Math.max(-80, Math.min(80, drag.r[1] - dy * k))];
      draw();
    };
    const up = (e: PointerEvent) => {
      const moved = drag?.moved;
      drag = null;
      if (moved) return;
      const hit = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-i]');
      if (hit) onPick(Number(hit.getAttribute('data-i')));
    };
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      const z = state.current.zoom * (e.deltaY < 0 ? 1.15 : 1 / 1.15);
      state.current.zoom = Math.max(0.7, Math.min(8, z));
      draw();
    };
    b.addEventListener('pointerdown', down);
    b.addEventListener('pointermove', move);
    b.addEventListener('pointerup', up);
    b.addEventListener('wheel', wheel, { passive: false });
    return () => {
      b.removeEventListener('pointerdown', down);
      b.removeEventListener('pointermove', move);
      b.removeEventListener('pointerup', up);
      b.removeEventListener('wheel', wheel);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onPick]);

  const zoomBy = (f: number) => {
    state.current.zoom = Math.max(0.7, Math.min(8, state.current.zoom * f));
    draw();
  };

  return (
    <div className="globe" ref={box}>
      <svg ref={svg} role="img" aria-label={`Globe showing the route from ${seasons[0].city} to ${seasons[active].city}`} />
      <div className="g-zoom">
        <button onClick={() => zoomBy(1.3)} aria-label="Zoom in">+</button>
        <button onClick={() => zoomBy(1 / 1.3)} aria-label="Zoom out">−</button>
      </div>
      <p className="g-hint">Drag to spin, scroll to zoom, tap a pin</p>
    </div>
  );
}
