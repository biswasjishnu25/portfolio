import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { seasons } from '../data/portfolio';
import { useReducedMotion } from '../hooks/useReducedMotion';

const ESRI = 'https://server.arcgisonline.com/ArcGIS/rest/services';
const ATTRIBUTION = 'Tiles © Esri, Maxar, Earthstar Geographics and the GIS User Community';

const pts = seasons.map((s) => [s.lat, s.lon] as L.LatLngTuple);

interface Props {
  active: number; // season index
  onPick: (i: number) => void;
}

const pin = (i: number, on: boolean, reached: boolean) =>
  L.divIcon({
    className: 'jm-pin',
    iconSize: [0, 0],
    html: `<span class="jm-dot${on ? ' on' : ''}${reached ? ' reached' : ''}"></span><span class="jm-lbl">S${seasons[i].n} ${seasons[i].city}</span>`,
  });

/** Hybrid satellite map (Esri imagery plus place labels) with the career route drawn up to the active season. */
export default function JourneyMap({ active, onPick }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const markers = useRef<L.Marker[]>([]);
  const route = useRef<L.Polyline | null>(null);
  const reduced = useReducedMotion();
  const first = useRef(true);
  const [wheelOn, setWheelOn] = useState(false);
  const pick = useRef(onPick);
  pick.current = onPick;

  // create the map once
  useEffect(() => {
    if (!box.current) return;
    first.current = true; // open on the full route; flying to a city only happens after a pick
    const m = L.map(box.current, { zoomControl: true, scrollWheelZoom: false, attributionControl: true, minZoom: 3, maxZoom: 17 });
    map.current = m;

    const imagery = L.tileLayer(`${ESRI}/World_Imagery/MapServer/tile/{z}/{y}/{x}`, { attribution: ATTRIBUTION, maxZoom: 17 });
    const places = L.tileLayer(`${ESRI}/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}`, { maxZoom: 17 });
    const roads = L.tileLayer(`${ESRI}/Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}`, { maxZoom: 17 });
    const streets = L.tileLayer(`${ESRI}/World_Street_Map/MapServer/tile/{z}/{y}/{x}`, { attribution: 'Tiles © Esri', maxZoom: 17 });

    const hybrid = L.layerGroup([imagery, roads, places]);
    const satellite = L.layerGroup([L.tileLayer(`${ESRI}/World_Imagery/MapServer/tile/{z}/{y}/{x}`, { maxZoom: 17 })]);
    hybrid.addTo(m); // hybrid satellite is the default view
    L.control.layers({ 'Hybrid satellite': hybrid, Satellite: satellite, Streets: streets }, undefined, { position: 'topright', collapsed: true }).addTo(m);

    L.polyline(pts, { color: '#ffffff', weight: 2, opacity: 0.35, dashArray: '2 8' }).addTo(m);
    route.current = L.polyline([], { color: '#FF4F7B', weight: 4, opacity: 0.95 }).addTo(m);

    markers.current = seasons.map((s, i) =>
      L.marker([s.lat, s.lon], { icon: pin(i, false, false), keyboard: true, title: `Season ${s.n}: ${s.city}` })
        .on('click', () => pick.current(i))
        .addTo(m),
    );

    m.fitBounds(L.latLngBounds(pts), { padding: [50, 50] });

    const ro = new ResizeObserver(() => m.invalidateSize());
    ro.observe(box.current);
    return () => {
      ro.disconnect();
      m.remove();
      map.current = null;
    };
  }, []);

  // wheel zoom only after the visitor clicks the map, so page scrolling is not hijacked
  useEffect(() => {
    const m = map.current;
    if (!m) return;
    if (wheelOn) m.scrollWheelZoom.enable();
    else m.scrollWheelZoom.disable();
  }, [wheelOn]);

  // follow the active season
  useEffect(() => {
    const m = map.current;
    if (!m) return;
    route.current?.setLatLngs(pts.slice(0, active + 1));
    markers.current.forEach((mk, i) => mk.setIcon(pin(i, i === active, i <= active)).setZIndexOffset(i === active ? 1000 : 0));
    if (first.current) {
      first.current = false;
      return;
    }
    const s = seasons[active];
    if (reduced) m.setView([s.lat, s.lon], 7, { animate: false });
    else m.flyTo([s.lat, s.lon], 7, { duration: 1.1 });
  }, [active, reduced]);

  const fitAll = () => map.current?.fitBounds(L.latLngBounds(pts), { padding: [50, 50], animate: !reduced });

  return (
    <div className="jmap" onMouseLeave={() => setWheelOn(false)}>
      <div ref={box} className="jmap-canvas" onClick={() => setWheelOn(true)} role="region" aria-label={`Satellite map of my route from ${seasons[0].city} to ${seasons[active].city}`} />
      <button className="jm-all" onClick={fitAll}>
        Show full route
      </button>
      <p className="jm-hint">Hybrid satellite view. Drag to pan, click the map then scroll to zoom, tap a pin.</p>
    </div>
  );
}
