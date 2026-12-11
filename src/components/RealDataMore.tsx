import { useMemo, useState } from 'react';
import { annotationTimes, bharatnet, insplad, levir } from '../data/realData';
import { fmt } from '../lib/util';
import { SourceNote } from './RealData';

const CONFIDENTIAL = 'Client data from this work is confidential, so this panel runs on a public dataset of the same kind.';
const int = (v: number) => Math.round(v).toLocaleString('en-IN');

function Head({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="real-head">
      <p className="tag-real">Real data</p>
      <h3>{title}</h3>
      <p className="muted small">{sub}</p>
    </div>
  );
}

/* ---------- Change detection: LEVIR-CD ---------- */

type Metric = 'mf1' | 'miou' | 'pre' | 'rec';
const METRICS: [Metric, string][] = [
  ['mf1', 'mF1'],
  ['miou', 'mIoU'],
  ['pre', 'Precision'],
  ['rec', 'Recall'],
];

export function ChangeReal() {
  const [metric, setMetric] = useState<Metric>('mf1');
  const [frac, setFrac] = useState(1);
  const tileKm2 = ((levir.sizePx * levir.metresPerPx) / 1000) ** 2;
  const areaKm2 = levir.pairs * tileKm2;
  const sorted = [...levir.methods].sort((a, b) => b[metric] - a[metric]);
  const sam = levir.methods.find((m) => m.sam)!;
  const bit = levir.methods.find((m) => m.name === 'BIT')!;
  const rank = sorted.findIndex((m) => m.sam) + 1;
  const lo = Math.floor(Math.min(...levir.methods.map((m) => m[metric])) - 2);
  const full = levir.labelEfficiency[levir.labelEfficiency.length - 1].iou;
  const le = levir.labelEfficiency[frac];

  return (
    <div className="real">
      <Head title="Building change detection on LEVIR-CD" sub={`${CONFIDENTIAL} LEVIR-CD pairs Google Earth images of ${levir.regions} regions in Texas, ${levir.years}.`} />
      <dl className="real-facts">
        <div>
          <dt>Ground covered</dt>
          <dd>{fmt(areaKm2, 0)} km²</dd>
          <p>
            {levir.pairs} pairs × {levir.sizePx} px × {levir.metresPerPx} m, so {fmt(tileKm2, 3)} km² per tile
          </p>
        </div>
        <div>
          <dt>Changes per image pair</dt>
          <dd>{fmt(levir.changes / levir.pairs, 1)}</dd>
          <p>{levir.changes.toLocaleString('en-IN')} annotated building changes in total</p>
        </div>
        <div>
          <dt>SAM-CD over BIT</dt>
          <dd>+{fmt(sam.mf1 - bit.mf1, 2)}</dd>
          <p>
            mF1 points; ranked {rank} of {levir.methods.length} on {METRICS.find((m) => m[0] === metric)![1]}
          </p>
        </div>
      </dl>

      <div className="seg" role="group" aria-label="Metric">
        {METRICS.map(([k, l]) => (
          <button key={k} aria-pressed={metric === k} onClick={() => setMetric(k)}>
            {l}
          </button>
        ))}
      </div>
      <div className="hbars" role="img" aria-label={`Methods ranked by ${metric} on the LEVIR-CD test set`}>
        {sorted.map((m) => (
          <div key={m.name} className={`hbar${m.sam ? ' hi' : ''}`}>
            <span className="hl">{m.name}</span>
            <span className="ht">
              <i style={{ width: `${((m[metric] - lo) / (100 - lo)) * 100}%` }} />
            </span>
            <span className="hv">{fmt(m[metric], 2)}</span>
          </div>
        ))}
      </div>
      <p className="note">Bars start at {lo}% so the differences are visible. Scores are on the LEVIR-CD test split ({levir.split.test} pairs).</p>

      <h4 className="small-h">How many labels does SAM-CD need?</h4>
      <div className="seg" role="group" aria-label="Share of training labels">
        {levir.labelEfficiency.map((p, i) => (
          <button key={p.pct} aria-pressed={frac === i} onClick={() => setFrac(i)}>
            {p.pct}%
          </button>
        ))}
      </div>
      <div className="meter" aria-hidden="true">
        <i style={{ width: `${(le.iou / full) * 100}%` }} />
      </div>
      <p className="readout">
        With {le.pct}% of the training labels, change-class IoU is {fmt(le.iou, 2)}%: {fmt((le.iou / full) * 100, 1)}% of what all labels give ({fmt(full, 2)}%).
      </p>

      <SourceNote sources={levir.sources}>
        Benchmark scores are copied from the SAM-CD paper, which re-ran every method on the same split. Ground area, changes per pair, gaps, ranks and the
        share of full-label accuracy are calculated here.
      </SourceNote>
    </div>
  );
}

/* ---------- Defect detection: InsPLAD ---------- */

export function DefectReal() {
  const [view, setView] = useState<'assets' | 'defects'>('assets');
  const total = insplad.assets.reduce((s, a) => s + a.n, 0);
  const max = insplad.assets[0];
  const min = insplad.assets[insplad.assets.length - 1];
  const top2 = (insplad.assets[0].n + insplad.assets[1].n) / total;
  const rare = insplad.assets.filter((a) => a.n / total < 0.01).length;
  const fNormal = insplad.faultsTrain.reduce((s, f) => s + f.normal, 0);
  const fFault = insplad.faultsTrain.reduce((s, f) => s + f.fault, 0);
  const b = insplad.benchmark;

  return (
    <div className="real">
      <Head
        title="Powerline asset and defect detection on InsPLAD"
        sub={`${CONFIDENTIAL} InsPLAD is ${insplad.images.toLocaleString('en-IN')} real UAV images of operating power lines, with rust, missing caps and bird’s nests labelled.`}
      />
      <dl className="real-facts">
        <div>
          <dt>Class imbalance</dt>
          <dd>{fmt(max.n / min.n, 0)}×</dd>
          <p>
            {max.name} ({int(max.n)}) against {min.name} ({int(min.n)})
          </p>
        </div>
        <div>
          <dt>Defects in the training crops</dt>
          <dd>{fmt((fFault / (fFault + fNormal)) * 100, 1)}%</dd>
          <p>
            {int(fFault)} defective vs {int(fNormal)} normal: one defect per {fmt(fNormal / fFault, 1)} normal crops
          </p>
        </div>
        <div>
          <dt>Best published detector</dt>
          <dd>{fmt(b.detection.ap50 * 100, 1)}%</dd>
          <p>
            AP50 for {b.detection.model} (box AP {fmt(b.detection.ap, 3)}); defects classified at {fmt(b.classification.balancedAcc * 100, 1)}% balanced accuracy
          </p>
        </div>
      </dl>

      <div className="seg" role="group" aria-label="View">
        <button aria-pressed={view === 'assets'} onClick={() => setView('assets')}>
          Assets ({insplad.assets.length})
        </button>
        <button aria-pressed={view === 'defects'} onClick={() => setView('defects')}>
          Defects (5 assets)
        </button>
      </div>

      {view === 'assets' ? (
        <>
          <div className="hbars" role="img" aria-label="Annotated instances per asset class">
            {insplad.assets.map((a) => (
              <div key={a.name} className={`hbar${a.n / total < 0.01 ? ' rare' : ''}`}>
                <span className="hl">{a.name}</span>
                <span className="ht">
                  <i style={{ width: `${(a.n / max.n) * 100}%` }} />
                </span>
                <span className="hv">{int(a.n)}</span>
              </div>
            ))}
          </div>
          <p className="readout">
            {int(total)} boxes, {fmt(total / insplad.images, 2)} per image. The two largest classes hold {fmt(top2 * 100, 1)}% of all boxes; {rare} classes have
            under 1% each (shown faded).
          </p>
        </>
      ) : (
        <>
          <div className="hbars" role="img" aria-label="Share of defective crops per asset in the training split">
            {insplad.faultsTrain.map((f) => {
              const r = f.fault / (f.fault + f.normal);
              return (
                <div key={f.asset} className="hbar">
                  <span className="hl">
                    {f.asset}
                    <small>{f.defect}</small>
                  </span>
                  <span className="ht">
                    <i style={{ width: `${(r / 0.2) * 100}%` }} />
                  </span>
                  <span className="hv">{fmt(r * 100, 1)}%</span>
                </div>
              );
            })}
          </div>
          <p className="readout">
            Share of defective crops in each asset’s training set (axis to 20%). This is why the detector needs class weighting, sampling and confidence filtering
            rather than raw accuracy.
          </p>
        </>
      )}

      <SourceNote sources={insplad.sources}>
        Counts and benchmark scores are copied from the InsPLAD paper (dataset licence CC BY-NC 3.0). Imbalance ratios, shares and per-image rates are
        calculated here.
      </SourceNote>
    </div>
  );
}

/* ---------- Report engine: a report built from InsPLAD's anomaly test split ---------- */

export function ReportReal() {
  const rows = useMemo(
    () =>
      insplad.anomalyTest
        .map((r) => ({ ...r, total: r.normal + r.fault, rate: r.fault / (r.normal + r.fault) }))
        .sort((a, b) => b.rate - a.rate),
    [],
  );
  const inspected = rows.reduce((s, r) => s + r.total, 0);
  const defects = rows.reduce((s, r) => s + r.fault, 0);
  const [msg, setMsg] = useState('');
  const csv = ['asset,defect,inspected,defective,defect_rate_pct', ...rows.map((r) => `"${r.asset}","${r.defect}",${r.total},${r.fault},${(r.rate * 100).toFixed(1)}`)].join('\n');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(csv);
      setMsg('Summary copied as CSV.');
    } catch {
      setMsg('Copy is blocked here.');
    }
  };
  const priority = (r: number) => (r >= 0.3 ? 'High' : r >= 0.1 ? 'Medium' : 'Low');

  return (
    <div className="real">
      <Head
        title="A defect summary report, built from InsPLAD"
        sub={`${CONFIDENTIAL} The report engine’s summary step, run on the InsPLAD anomaly-detection test split: every cropped asset is either normal or defective.`}
      />
      <article className="paper" aria-label="Sample inspection summary">
        <header>
          <p className="p-k">Inspection summary</p>
          <h4>Powerline assets, InsPLAD test split</h4>
          <p className="p-m">
            {int(inspected)} assets inspected · {int(defects)} defective · {fmt((defects / inspected) * 100, 1)}% overall
          </p>
        </header>
        <div className="scroll">
          <table className="rt paper-t">
            <thead>
              <tr>
                <th>Asset</th>
                <th>Defect</th>
                <th className="n">Inspected</th>
                <th className="n">Defective</th>
                <th className="n">Rate</th>
                <th>Priority</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.asset}>
                  <td>{r.asset}</td>
                  <td data-l="Defect">{r.defect}</td>
                  <td className="n" data-l="Inspected">
                    {int(r.total)}
                  </td>
                  <td className="n" data-l="Defective">
                    {int(r.fault)}
                  </td>
                  <td className="n" data-l="Rate">
                    {fmt(r.rate * 100, 1)}%
                  </td>
                  <td data-l="Priority">
                    <span className={`pri ${priority(r.rate).toLowerCase()}`}>{priority(r.rate)}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="p-m">Priority bands: High at 30% defective or more, Medium from 10%, Low below 10%.</p>
      </article>
      <div className="ctas">
        <button className="btn ghost" onClick={copy}>
          Copy summary as CSV
        </button>
        <span className="readout" role="status">
          {msg}
        </span>
      </div>
      <SourceNote sources={insplad.sources}>
        Normal and defective counts are copied from the InsPLAD paper (Table 4). Totals, rates, ranking and priority bands are calculated here; the bands are my
        report rule, not part of the dataset.
      </SourceNote>
    </div>
  );
}

/* ---------- Pre-labeling: annotation time calculator ---------- */

export function AnnotationReal() {
  const t = annotationTimes;
  const density = insplad.assets.reduce((s, a) => s + a.n, 0) / insplad.images;
  const [images, setImages] = useState(10000);
  const [accept, setAccept] = useState(50);
  const [qc, setQc] = useState(true);
  const draw = qc ? t.drawQc : t.drawNoQc;
  const boxes = images * density;
  const manualH = (boxes * draw) / 3600;
  const preH = (boxes * (t.verify + (1 - accept / 100) * draw)) / 3600;
  const saved = 1 - preH / manualH;
  const breakEven = (t.verify / draw) * 100;
  const for40 = (1 - (0.6 * draw - t.verify) / draw) * 100;

  return (
    <div className="real">
      <Head
        title="What pre-labeling saves, on published timings"
        sub={`${CONFIDENTIAL} Timings come from crowdsourced ILSVRC and PASCAL VOC studies; box density from InsPLAD (${fmt(density, 2)} boxes per image).`}
      />
      <dl className="real-facts">
        <div>
          <dt>Verify vs draw one box</dt>
          <dd>{fmt(draw / t.verify, 0)}× faster</dd>
          <p>
            {t.verify} s to accept or reject a box, {draw} s to draw one {qc ? 'with' : 'without'} quality control
          </p>
        </div>
        <div>
          <dt>Pre-labels pay off once</dt>
          <dd>{fmt(breakEven, 1)}%</dd>
          <p>of model boxes are accepted; below that, checking them costs more than it saves</p>
        </div>
        <div>
          <dt>A 40% saving needs</dt>
          <dd>{fmt(for40, 1)}%</dd>
          <p>of pre-labels accepted, every rejected box redrawn by hand</p>
        </div>
      </dl>

      <div className="calc">
        <label>
          <span>Images</span>
          <input type="number" min={100} step={500} value={images} onChange={(e) => setImages(Math.max(0, Number(e.target.value) || 0))} />
        </label>
        <label>
          <span>Pre-labels accepted: {accept}%</span>
          <input type="range" min={0} max={100} step={5} value={accept} onChange={(e) => setAccept(Number(e.target.value))} />
        </label>
        <label className="chk">
          <input type="checkbox" checked={qc} onChange={(e) => setQc(e.target.checked)} />
          <span>Count quality control in drawing time</span>
        </label>
      </div>
      <div className="vs">
        <div>
          <p>Draw every box</p>
          <b>{int(manualH)} h</b>
        </div>
        <div>
          <p>Verify pre-labels, redraw rejects</p>
          <b>{int(preH)} h</b>
        </div>
        <div className={saved > 0 ? 'good' : 'bad'}>
          <p>{saved >= 0 ? 'Saved' : 'Extra'}</p>
          <b>{fmt(Math.abs(saved) * 100, 1)}%</b>
        </div>
      </div>
      <p className="readout">
        {int(boxes)} boxes. The acceptance rate is your input; the timings are measured. Extreme clicking, a faster way to draw ({t.extremeClick} s a box), would
        lower both sides.
      </p>
      <SourceNote sources={[...t.sources, ...insplad.sources]}>
        Per-box times are copied from the papers; hours, savings, the break-even and the 40% point are calculated here.
      </SourceNote>
    </div>
  );
}

/* ---------- Network topology: BharatNet ---------- */

export function NetworkReal() {
  const n = bharatnet;
  const [gps, setGps] = useState(8);
  const [cut, setCut] = useState<number | null>(3);
  const nonOp = n.serviceReadyGp * (1 - n.operationalPct / 100);
  const fibreDown = nonOp * (n.fibreFaultPct / 100);
  const offline = cut === null ? 0 : gps - cut; // linear: spans 0..gps-1, cutting span k drops GPs k+1..gps
  const avgLinear = (gps + 1) / 2;

  const W = 560;
  const step = (W - 60) / gps;
  const x = (i: number) => 30 + i * step;

  return (
    <div className="real">
      <Head
        title="BharatNet: why topology checks and rings matter"
        sub="Programme figures are public (CAG audit and Parliament replies). My own route data is confidential; the figures below show the network these checks protect."
      />
      <dl className="real-facts">
        <div>
          <dt>Service-ready but not working</dt>
          <dd>{fmt(nonOp / 100000, 2)} lakh</dd>
          <p>
            GPs: {fmt(100 - n.operationalPct, 1)}% of {fmt(n.serviceReadyGp / 100000, 2)} lakh service-ready GPs, November 2025
          </p>
        </div>
        <div>
          <dt>Down because of fibre</dt>
          <dd>≈{fmt(fibreDown / 1000, 0)}k</dd>
          <p>GPs, if about {n.fibreFaultPct}% of non-operational cases are fibre faults or cuts</p>
        </div>
        <div>
          <dt>Fibre per GP</dt>
          <dd>{fmt(n.phase12OfcKm / n.phase12ConnectedGp, 2)} km</dd>
          <p>
            Phases I and II; {fmt(n.abpOfcKm / n.abpUpgradedGp, 2)} km per GP upgraded so far under ABP ({fmt((n.abpUpgradedGp / n.abpScopeGp) * 100, 1)}% of its
            scope)
          </p>
        </div>
      </dl>

      <h4 className="small-h">Cut one fibre span: linear chain against ring</h4>
      <label className="year" htmlFor="gp-n">
        <span>GPs on the route</span>
        <b>{gps}</b>
      </label>
      <input
        id="gp-n"
        type="range"
        min={3}
        max={14}
        value={gps}
        onChange={(e) => {
          const v = Number(e.target.value);
          setGps(v);
          if (cut !== null && cut >= v) setCut(v - 1);
        }}
      />
      <div className="topo">
        {(['linear', 'ring'] as const).map((kind) => (
          <figure key={kind}>
          <figcaption>{kind === 'linear' ? 'Linear (Phases I and II)' : 'Ring (Amended BharatNet)'}</figcaption>
          <svg viewBox={`0 14 ${W} ${kind === 'ring' ? 100 : 50}`} role="img" aria-label={`${kind} topology with ${gps} GPs`}>
            {Array.from({ length: gps }, (_, k) => {
              const down = kind === 'linear' && cut !== null && k >= cut;
              const isCut = cut === k;
              return (
                <g key={k} className="span-g" onClick={() => setCut(isCut ? null : k)}>
                  <line x1={x(k)} x2={x(k + 1)} y1={44} y2={44} className="span-hit" />
                  <line x1={x(k)} x2={x(k + 1)} y1={44} y2={44} className={`span${isCut ? ' cut' : ''}${down && !isCut ? ' dead' : ''}`} />
                  {isCut && <text x={(x(k) + x(k + 1)) / 2} y={36} textAnchor="middle" className="cutx">✕</text>}
                </g>
              );
            })}
            {kind === 'ring' && <path d={`M${x(gps)} 44 V96 H${x(0)} V44`} className="span" />}
            <rect x={x(0) - 12} y={32} width="24" height="24" rx="4" className="olt" />
            {Array.from({ length: gps }, (_, k) => {
              const off = kind === 'linear' && cut !== null && k + 1 > cut;
              return <circle key={k} cx={x(k + 1)} cy={44} r="8" className={off ? 'gp off' : 'gp'} />;
            })}
          </svg>
          </figure>
        ))}
      </div>
      <div className="ctas">
        <button className="btn ghost" onClick={() => setCut(Math.floor(Math.random() * gps))}>
          Cut a random span
        </button>
        <button className="btn ghost" onClick={() => setCut(null)}>
          Repair
        </button>
      </div>
      <p className="readout">
        {cut === null
          ? 'No cut. Click any span, or cut one at random.'
          : `Span ${cut + 1} cut: ${offline} of ${gps} GPs offline on the linear route, 0 on the ring.`}{' '}
        Averaged over every possible single cut, a linear route of {gps} GPs loses {fmt(avgLinear, 1)} GPs; a ring loses none. Under ABP, Gujarat alone is
        moving {int(n.gujaratRingGp)} GPs from linear to ring.
      </p>
      <SourceNote sources={n.sources}>
        Programme figures are copied from the sources. The non-operational and fibre-fault counts, fibre per GP, ABP progress and the cut simulation are
        calculated here; the fibre-fault count is approximate because the audit gives about 48%.
      </SourceNote>
    </div>
  );
}
