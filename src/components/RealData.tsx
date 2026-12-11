import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { gmaLulc, majuli, type Source } from '../data/realData';
import { fmt, linreg } from '../lib/util';

export function SourceNote({ sources, children }: { sources: Source[]; children: ReactNode }) {
  return (
    <div className="src">
      <p>{children}</p>
      <ul>
        {sources.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noreferrer">
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Land cover change, Guwahati Metropolitan Area ---------- */

const PROJ_YEAR = 2035;

export function LulcReal() {
  const { years, classes, accuracy } = gmaLulc;
  const calc = useMemo(
    () =>
      classes.map((c) => {
        const fit = linreg(years, c.area);
        return { ...c, fit, proj: fit.at(PROJ_YEAR) };
      }),
    [classes, years],
  );
  const allYears = [...years, PROJ_YEAR];
  const [sel, setSel] = useState(years.length - 1);
  const isProj = sel === years.length;
  const areaAt = (ci: number, yi: number) => (yi === years.length ? calc[ci].proj : calc[ci].area[yi]);
  const total = (yi: number) => calc.reduce((s, _, ci) => s + areaAt(ci, yi), 0);

  const built = calc[0];
  const veg = calc[1];
  const first = 0;
  const last = years.length - 1;
  const oaMin = Math.min(...accuracy.map((a) => a.oa));
  const oaMax = Math.max(...accuracy.map((a) => a.oa));
  const kMin = Math.min(...accuracy.map((a) => a.kappa));
  const kMax = Math.max(...accuracy.map((a) => a.kappa));

  return (
    <div className="real">
      <div className="real-head">
        <p className="tag-real">Real data</p>
        <h3>
          {gmaLulc.place}, {years[0]}–{years[last]}
        </h3>
        <p className="muted small">{gmaLulc.method}. Reported overall accuracy {fmt(oaMin, 2)}–{fmt(oaMax, 2)}, kappa {fmt(kMin, 2)}–{fmt(kMax, 2)}.</p>
      </div>

      <dl className="real-facts">
        <div>
          <dt>Built-up growth, {years[first]}–{years[last]}</dt>
          <dd>{fmt(built.area[last] / built.area[first], 1)}×</dd>
          <p>
            {fmt(built.area[first])} → {fmt(built.area[last])} km², a trend of +{fmt(built.fit.slope, 2)} km² a year (R² {fmt(built.fit.r2, 3)})
          </p>
        </div>
        <div>
          <dt>Vegetation lost</dt>
          <dd>{fmt(((veg.area[first] - veg.area[last]) / veg.area[first]) * 100, 1)}%</dd>
          <p>
            {fmt(veg.area[first] - veg.area[last], 2)} km² gone, about {fmt(-veg.fit.slope, 2)} km² a year
          </p>
        </div>
        <div>
          <dt>Built-up share in {PROJ_YEAR} if the trend holds</dt>
          <dd>{fmt((built.proj / total(years.length)) * 100, 1)}%</dd>
          <p>
            {fmt(built.proj)} km², up from {fmt((built.area[last] / total(last)) * 100, 1)}% in {years[last]}
          </p>
        </div>
      </dl>

      <div className="seg" role="group" aria-label="Year">
        {allYears.map((y, i) => (
          <button key={y} aria-pressed={sel === i} onClick={() => setSel(i)}>
            {y}
            {i === years.length ? ' (trend)' : ''}
          </button>
        ))}
      </div>

      <div className="stack-rows" aria-hidden="true">
        {allYears.map((y, yi) => (
          <div key={y} className={`stack-row${yi === sel ? ' on' : ''}${yi === years.length ? ' proj' : ''}`}>
            <span className="sy">{y}</span>
            <span className="sb">
              {calc.map((c, ci) => (
                <i key={c.name} style={{ width: `${(areaAt(ci, yi) / total(yi)) * 100}%`, background: c.color }} />
              ))}
            </span>
          </div>
        ))}
      </div>

      <div className="scroll">
        <table className="rt">
          <caption className="sr">
            Land cover in {allYears[sel]}
            {isProj ? ', projected from the 1995–2025 linear trend' : ''}
          </caption>
          <thead>
            <tr>
              <th>Class</th>
              <th className="n">km²</th>
              <th className="n">Share</th>
              <th className="n">Since {years[0]}</th>
              <th className="n">Per year</th>
            </tr>
          </thead>
          <tbody>
            {calc.map((c, ci) => {
              const a = areaAt(ci, sel);
              const d = a - c.area[0];
              return (
                <tr key={c.name}>
                  <td>
                    <i className="key" style={{ background: c.color }} />
                    {c.name}
                  </td>
                  <td className="n" data-l="km²">{fmt(a, 2)}</td>
                  <td className="n" data-l="Share">{fmt((a / total(sel)) * 100, 1)}%</td>
                  <td className={`n ${d > 0 ? 'up' : d < 0 ? 'down' : ''}`} data-l={`Since ${years[0]}`}>
                    {d > 0 ? '+' : d < 0 ? '−' : ''}
                    {fmt(Math.abs(d), 2)}
                  </td>
                  <td className="n" data-l="Per year">
                    {c.fit.slope > 0 ? '+' : '−'}
                    {fmt(Math.abs(c.fit.slope), 2)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {isProj && <p className="note">{PROJ_YEAR} is a straight-line extension of the 1995–2025 trend for each class, not a model forecast.</p>}

      <SourceNote sources={[gmaLulc.source]}>
        Class areas and accuracy are copied from the published study. Shares, changes, trend lines and the {PROJ_YEAR} values are calculated here from
        those areas.
      </SourceNote>
    </div>
  );
}

/* ---------- Riverbank erosion, Majuli ---------- */

const X0 = 1910;
const X1 = 2070;
const Y1 = 800;

export function ErosionReal() {
  const { erosion, recovery } = majuli;
  const fit = useMemo(() => linreg(erosion.years, erosion.area), [erosion]);
  const rec = useMemo(() => linreg(recovery.years, recovery.area), [recovery]);
  const [year, setYear] = useState(2070);
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 640, h: 300 });

  useEffect(() => {
    const b = box.current;
    if (!b) return;
    const ro = new ResizeObserver(() => setSize({ w: b.clientWidth, h: b.clientHeight }));
    ro.observe(b);
    return () => ro.disconnect();
  }, []);

  const n = erosion.years.length - 1;
  const lost = erosion.area[0] - erosion.area[n];
  const intervals = erosion.years.slice(1).map((y, i) => ({
    from: erosion.years[i],
    to: y,
    rate: (erosion.area[i] - erosion.area[i + 1]) / (y - erosion.years[i]),
  }));
  const trendAt = fit.at(year);
  const measured =
    erosion.years.indexOf(year) >= 0
      ? `${fmt(erosion.area[erosion.years.indexOf(year)], 2)} km² mapped`
      : recovery.years.indexOf(year) >= 0
        ? `${fmt(recovery.area[recovery.years.indexOf(year)], 2)} km² measured after protection works`
        : null;

  // chart geometry
  const { w, h } = size;
  const narrow = w < 520;
  const m = { l: narrow ? 40 : 52, r: 14, t: 30, b: 28 };
  const px = (x: number) => m.l + ((x - X0) / (X1 - X0)) * (w - m.l - m.r);
  const py = (y: number) => m.t + (1 - y / Y1) * (h - m.t - m.b);
  const xt = narrow ? [1920, 1960, 2000, 2040] : [1920, 1940, 1960, 1980, 2000, 2020, 2040, 2060];
  const yt = [0, 200, 400, 600, 800];
  const pathA = erosion.years.map((y, i) => `${i ? 'L' : 'M'}${px(y)} ${py(erosion.area[i])}`).join('');
  const pathB = recovery.years.map((y, i) => `${i ? 'L' : 'M'}${px(y)} ${py(recovery.area[i])}`).join('');

  return (
    <div className="real">
      <div className="real-head">
        <p className="tag-real">Real data</p>
        <h3>{majuli.place}</h3>
        <p className="muted small">
          The same bankline method on a real Assam shoreline: island area mapped from Survey of India maps and satellite images, then a trend fitted and
          extended.
        </p>
      </div>

      <dl className="real-facts">
        <div>
          <dt>
            Land lost, {erosion.years[0]}–{erosion.years[n]}
          </dt>
          <dd>{fmt((lost / erosion.area[0]) * 100, 1)}%</dd>
          <p>
            {fmt(lost, 2)} km² of {fmt(erosion.area[0], 2)} km²
          </p>
        </div>
        <div>
          <dt>Erosion trend</dt>
          <dd>{fmt(-fit.slope, 2)} km²/yr</dd>
          <p>
            Linear fit over {erosion.years.length} mappings, R² {fmt(fit.r2, 3)}. Rate rose from {fmt(intervals[0].rate, 2)} to{' '}
            {fmt(intervals[intervals.length - 1].rate, 2)} km²/yr by {intervals[intervals.length - 1].from}–{intervals[intervals.length - 1].to}.
          </p>
        </div>
        <div>
          <dt>After protection works</dt>
          <dd>+{fmt(rec.slope, 2)} km²/yr</dd>
          <p>
            {fmt(recovery.area[0], 2)} → {fmt(recovery.area[recovery.area.length - 1], 2)} km², {recovery.years[0]}–{recovery.years[recovery.years.length - 1]}
          </p>
        </div>
      </dl>

      <div className="fig chart" ref={box}>
        <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={`Majuli island area by year, with the 1917–2001 erosion trend extended to ${X1}`}>
          {yt.map((y) => (
            <g key={y}>
              <line x1={m.l} x2={w - m.r} y1={py(y)} y2={py(y)} className="grid" />
              <text x={m.l - 6} y={py(y) + 4} textAnchor="end" className="ax">
                {y}
              </text>
            </g>
          ))}
          {xt.map((x) => (
            <text key={x} x={px(x)} y={h - 8} textAnchor="middle" className="ax">
              {x}
            </text>
          ))}
          <text x={m.l - 6} y={14} textAnchor="end" className="ax">
            km²
          </text>
          <line x1={px(X0)} x2={px(X1)} y1={py(fit.at(X0))} y2={py(fit.at(X1))} className="trend" />
          <path d={pathA} className="sa" />
          {erosion.years.map((y, i) => (
            <circle key={y} cx={px(y)} cy={py(erosion.area[i])} r="5" className="pa" />
          ))}
          <path d={pathB} className="sb2" />
          {recovery.years.map((y, i) => (
            <circle key={y} cx={px(y)} cy={py(recovery.area[i])} r="4.5" className="pb" />
          ))}
          <line x1={px(year)} x2={px(year)} y1={m.t} y2={h - m.b} className="cursor" />
          <circle cx={px(year)} cy={py(trendAt)} r="6" className="pc" />
        </svg>
      </div>
      <ul className="legend" aria-hidden="true">
        <li>
          <i className="la" /> Mapped area, 1917–2001
        </li>
        <li>
          <i className="lt" /> 1917–2001 trend, extended
        </li>
        <li>
          <i className="lb2" /> Measured 2004–2016, after protection works
        </li>
      </ul>

      <label className="year" htmlFor="majuli-year">
        <span>Read the trend at</span>
        <b>{year}</b>
      </label>
      <input id="majuli-year" type="range" min={erosion.years[0]} max={X1} step={1} value={year} onChange={(e) => setYear(Number(e.target.value))} />
      <p className="readout">
        Trend value: {fmt(Math.max(0, trendAt), 1)} km² ({fmt((Math.max(0, trendAt) / erosion.area[0]) * 100, 1)}% of the {erosion.years[0]} island)
        {measured ? `. Recorded: ${measured}.` : '.'}
        {year > erosion.years[n] ? ' This is the no-protection scenario, not a forecast.' : ''}
      </p>

      <SourceNote sources={[erosion.source, recovery.source]}>
        Areas are copied from the sources; the 1966–72 mapping is plotted at 1969. The 2004–2016 figures use a different mapping basis, so they are shown
        separately and never joined to the trend. Rates, R² and trend values are calculated here.
      </SourceNote>
    </div>
  );
}
