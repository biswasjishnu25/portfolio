// Real, published datasets used by the "Real data" panels on two Originals.
// The raw numbers are copied exactly from the sources below; every rate, change,
// share and projection shown on the site is calculated from them in the browser.

export interface Source {
  label: string;
  url: string;
}

/* ---------- Land cover: Guwahati Metropolitan Area, 1995–2025 ---------- */

export const gmaLulc = {
  place: 'Guwahati Metropolitan Area',
  method: 'Random Forest on Landsat TM / OLI (30 m) in Google Earth Engine',
  years: [1995, 2005, 2015, 2025],
  // area in km² per year, in the order of `years`
  classes: [
    { name: 'Built-up', color: '#FF4F7B', area: [29.1, 47.51, 77.09, 104.25] },
    { name: 'Vegetation', color: '#3E8E4F', area: [174.42, 160.43, 146.0, 129.4] },
    { name: 'Fallow land', color: '#C9B37E', area: [113.58, 100.33, 82.99, 71.16] },
    { name: 'Waterbody', color: '#2C8AC9', area: [9.71, 16.76, 18.82, 19.39] },
    { name: 'Sand', color: '#E8DDC0', area: [1.89, 3.64, 3.78, 4.49] },
  ],
  accuracy: [
    { year: 1995, oa: 0.99, kappa: 0.99 },
    { year: 2005, oa: 0.98, kappa: 0.98 },
    { year: 2015, oa: 0.98, kappa: 0.96 },
    { year: 2025, oa: 0.99, kappa: 0.98 },
  ],
  source: {
    label:
      'Barman, J. & Dwivedi, A. (2026). Assessment of Urban Dynamics and Ecosystem Services: A Case Study in Guwahati Metropolitan Area. ICIDS 2025, Atlantis Press, Table 2 and Table 3.',
    url: 'https://www.atlantis-press.com/proceedings/icids-25/126024516',
  } as Source,
};

/* ---------- Riverbank erosion: Majuli island, Brahmaputra ---------- */

export const majuli = {
  place: 'Majuli island, Brahmaputra River, Assam',
  // Mapped from Survey of India topographic maps (1917, 1966–72) and satellite images (1996, 2001).
  // 1966–72 is plotted at its midpoint, 1969.
  erosion: {
    years: [1917, 1969, 1996, 2001],
    area: [751.31, 564.01, 453.76, 421.65],
    source: {
      label:
        'Sarma, J. N. & Phukan, M. K. (2004). Origin and some geomorphological changes of Majuli Island of the Brahmaputra River in Assam, India. Geomorphology 60, 1–19.',
      url: 'https://ui.adsabs.harvard.edu/abs/2004Geomo..60....1S/abstract',
    } as Source,
  },
  // Satellite measurements reported by the Government of Assam after Brahmaputra Board protection works.
  // A different mapping basis from the 1917–2001 series, so the two are never joined.
  recovery: {
    years: [2004, 2011, 2014, 2016],
    area: [502.21, 520.3, 523.88, 524.29],
    source: {
      label: 'Parliament of India (Lok Sabha) answer citing Government of Assam satellite figures, Majuli land mass 2004–2016. eParlib document 57407.',
      url: 'https://eparlib.nic.in/bitstream/123456789/706923/1/57407.pdf',
    } as Source,
  },
};

/* ---------- Change detection: LEVIR-CD and SAM-based results ---------- */

export const levir = {
  name: 'LEVIR-CD',
  pairs: 637,
  sizePx: 1024,
  metresPerPx: 0.5,
  changes: 31333,
  split: { train: 445, val: 64, test: 128 },
  years: '2002–2018',
  regions: 20,
  // Table V of the SAM-CD paper, Levir-CD test set (as reported there). mF1 and mIoU are means over both classes.
  methods: [
    { name: 'FC-Siam-diff', pre: 92.93, rec: 87.02, oa: 98.15, mf1: 89.73, miou: 82.67 },
    { name: 'FC-Siam-conc', pre: 92.03, rec: 89.82, oa: 98.28, mf1: 90.89, miou: 84.34 },
    { name: 'SNUNet', pre: 93.83, rec: 90.11, oa: 98.5, mf1: 91.88, miou: 85.84 },
    { name: 'BIT', pre: 90.27, rec: 83.37, oa: 97.6, mf1: 86.46, miou: 78.23 },
    { name: 'ChangeFormer', pre: 91.46, rec: 86.31, oa: 97.95, mf1: 88.69, miou: 81.21 },
    { name: 'CTD-Former', pre: 93.6, rec: 91.85, oa: 98.62, mf1: 92.71, miou: 87.11 },
    { name: 'CGNet', pre: 95.95, rec: 94.95, oa: 99.13, mf1: 95.44, miou: 91.58 },
    { name: 'EATDer', pre: 96.29, rec: 92.7, oa: 98.87, mf1: 94.41, miou: 89.84 },
    { name: 'SAM-CD', pre: 95.87, rec: 95.14, oa: 99.14, mf1: 95.5, miou: 91.68, sam: true },
  ],
  // Table IX: SAM-CD trained on a fraction of the labels, IoU of the change class (%)
  labelEfficiency: [
    { pct: 5, iou: 73.87 },
    { pct: 10, iou: 79.17 },
    { pct: 20, iou: 80.18 },
    { pct: 40, iou: 83.17 },
    { pct: 100, iou: 84.26 },
  ],
  sources: [
    {
      label: 'Chen, H. & Shi, Z. (2020). LEVIR-CD building change detection dataset. Remote Sensing 12(10), 1662. Dataset page.',
      url: 'https://justchenhao.github.io/LEVIR/',
    },
    {
      label: 'Ding, L. et al. (2024). Adapting Segment Anything Model for Change Detection in VHR Remote Sensing Images (SAM-CD). arXiv 2309.01429v4, Tables V and IX.',
      url: 'https://arxiv.org/abs/2309.01429',
    },
  ] as Source[],
};

/* ---------- Powerline inspection: InsPLAD ---------- */

export const insplad = {
  name: 'InsPLAD',
  images: 10607,
  // Table 3: annotated instances per asset class (InsPLAD-det)
  assets: [
    { name: 'Damper, Stockbridge', n: 6953 },
    { name: 'Yoke suspension', n: 6520 },
    { name: 'Polymer insulator', n: 3244 },
    { name: 'Glass insulator', n: 2978 },
    { name: 'Pol. insulator lower shackle', n: 1842 },
    { name: 'Pol. insulator upper shackle', n: 1692 },
    { name: 'Yoke', n: 1661 },
    { name: 'Damper, spiral', n: 1020 },
    { name: 'Vari-grip', n: 1008 },
    { name: 'Lightning rod suspension', n: 710 },
    { name: 'Glass insulator small shackle', n: 263 },
    { name: 'Glass insulator big shackle', n: 259 },
    { name: 'Tower ID plate', n: 242 },
    { name: 'Glass insulator tower shackle', n: 195 },
    { name: 'Lightning rod shackle', n: 195 },
    { name: 'Spacer', n: 94 },
    { name: 'Pol. insulator tower shackle', n: 57 },
  ],
  // Table 4, supervised fault classification, training split: normal and defective crops
  faultsTrain: [
    { asset: 'Glass insulator', defect: 'Missing cap', normal: 691, fault: 60 },
    { asset: 'Lightning rod suspension', defect: 'Rust', normal: 348, fault: 30 },
    { asset: 'Pol. insulator upper shackle', defect: 'Rust', normal: 742, fault: 48 },
    { asset: 'Vari-grip', defect: 'Bird’s nest and rust', normal: 358, fault: 76 },
    { asset: 'Yoke suspension', defect: 'Rust', normal: 299, fault: 29 },
  ],
  // Table 4, unsupervised anomaly detection, test split: normal and anomalous crops
  anomalyTest: [
    { asset: 'Glass insulator', defect: 'Missing cap', normal: 581, fault: 90 },
    { asset: 'Lightning rod suspension', defect: 'Rust', normal: 117, fault: 50 },
    { asset: 'Pol. insulator upper shackle', defect: 'Rust', normal: 235, fault: 102 },
    { asset: 'Vari-grip', defect: 'Bird’s nest (63), rust (48)', normal: 114, fault: 111 },
    { asset: 'Yoke suspension', defect: 'Rust', normal: 1207, fault: 49 },
  ],
  benchmark: {
    detection: { model: 'DetectoRS', ap: 0.721, ap50: 0.885 },
    classification: { model: 'EfficientNet', balancedAcc: 0.954 },
    anomaly: { model: 'DifferNet', auroc: 0.905 },
  },
  sources: [
    {
      label:
        'Vieira e Silva, A. L. B. et al. (2023). InsPLAD: A Dataset and Benchmark for Power Line Asset Inspection in UAV Images. International Journal of Remote Sensing 44(23), 7294–7320. arXiv 2311.01619v2, Tables 3, 4, 7, 8 and 10.',
      url: 'https://arxiv.org/abs/2311.01619',
    },
  ] as Source[],
};

/* ---------- Annotation time: published per-box timings ---------- */

export const annotationTimes = {
  verify: 1.6, // seconds per yes/no box verification
  drawNoQc: 26, // seconds to draw one box without quality control (ILSVRC)
  drawQc: 42, // seconds per box with quality control (ILSVRC)
  extremeClick: 7, // seconds per box with extreme clicking
  sources: [
    {
      label:
        'Papadopoulos, D. P. et al. (2016). We Don’t Need No Bounding-Boxes: Training Object Class Detectors Using Only Human Verification. CVPR 2016.',
      url: 'https://openaccess.thecvf.com/content_cvpr_2016/html/Papadopoulos_We_Dont_Need_CVPR_2016_paper.html',
    },
    {
      label: 'Papadopoulos, D. P. et al. (2017). Extreme clicking for efficient object annotation. ICCV 2017.',
      url: 'https://arxiv.org/abs/1708.02750',
    },
  ] as Source[],
};

/* ---------- BharatNet: public programme figures ---------- */

export const bharatnet = {
  revisedScopeGp: 226000, // Phases I and II, revised scope
  serviceReadyGp: 219000, // November 2025
  serviceReadyPct: 96.7,
  operationalPct: 33.2, // share of service-ready GPs that were operational, November 2025
  fibreFaultPct: 48, // share of non-operational cases caused by fibre faults or cuts (approximately)
  spentCr: 39888,
  budgetCr: 42068,
  phase12OfcKm: 695000, // Phases I and II
  phase12ConnectedGp: 215000,
  abpScopeGp: 264000, // approximately
  abpOfcKm: 43908, // as of June 2026
  abpUpgradedGp: 13494, // as of June 2026
  gujaratRingGp: 14264, // Phase I and II GPs in Gujarat moving from linear to ring topology under ABP
  sources: [
    {
      label: 'Comptroller and Auditor General of India. Performance Audit on BharatNet, Report No. 19 of 2026 (press brief, 13 August 2026).',
      url: 'https://saiindia.gov.in/uploads/PressRelease/PR-Press-Brief-Final-English-03-08-26-06a808838b56691-85395618.pdf',
    },
    {
      label: 'Ministerial reply in Parliament (2026), as reported by The Tribune: 43,908 km OFC laid and 13,494 GPs upgraded under ABP by June 2026.',
      url: 'https://www.tribuneindia.com/news/business/rural-internet-penetration-rises-to-48-31-per-100-population-under-national-broadband-mission-2-0-govt/',
    },
    {
      label: 'Rajya Sabha written reply (2026), as reported by Kashmir Life: 6.95 lakh km OFC laid and 2.15 lakh GPs connected under Phases I and II.',
      url: 'https://kashmirlife.net/295-gram-panchayats-upgraded-under-amended-bharatnet-in-jammu-kashmir-2076-indigenous-4g-sites-installed-446754/',
    },
    { label: 'Digital Bharat Nidhi: Amended BharatNet Program (about 2.64 lakh GPs).', url: 'https://usof.gov.in/en/amended-bharatnet-program' },
    { label: 'PIB, 10 July 2026: ABP in Gujarat, 14,264 GPs upgraded from linear to ring topology.', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2283455' },
  ] as Source[],
};
