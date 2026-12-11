// All site content lives here. Edit this file to update the portfolio;
// no component needs to change for new roles, projects or skills.

export type ProfileId = 'recruiter' | 'gis' | 'ml' | 'browsing';
export type SectionId = 'now' | 'seasons' | 'originals' | 'skills';

export const person = {
  name: 'Jishnu Biswas',
  short: 'Jishnu',
  role: 'Machine learning, computer vision and geospatial AI engineer',
  location: 'Guwahati, Assam, India',
  email: 'jishnubiswas3@gmail.com',
  phone: '+91 60094 04178',
  github: 'https://github.com/biswasjishnu25',
  linkedin: 'https://linkedin.com/in/jishnu-biswas-618397259',
  resume: 'resume.pdf',
  portrait: 'portrait.webp',
  logline:
    'An engineer trains models to find defects in imagery, then writes the Python that keeps national fiber-route maps correct. Five cities, one through-line: maps meet models.',
  about: [
    'I build computer vision and geospatial systems end to end: data curation, model training, evaluation and deployment. My vision work covers YOLOv8 instance segmentation and SAM 2 change detection for infrastructure inspection; my GIS work covers enterprise spatial QA/QC and telecom network routing on the Amended BharatNet Program.',
    'I hold an M.Sc. in Geoinformatics and like problems where a model’s output has to land on a map, at the right coordinates, in the right CRS.',
  ],
};

/** Headline numbers for the highlight reel. Every figure comes from the resume. */
export const highlights = [
  { value: '65%', label: 'less manual inspection time', context: 'SAM 2 change detection on drone video and orthophotos' },
  { value: '88%+', label: 'mAP@50 on structural defects', context: 'Custom YOLOv8 instance segmentation on imbalanced data' },
  { value: '99.5%+', label: 'spatial accuracy held', context: 'Automated topology checks on telecom shapefiles' },
  { value: '10,000+', label: 'images curated, 40% faster', context: 'Self-hosted Label Studio with pre-labeling scripts' },
  { value: '20+ hrs', label: 'of manual GIS work saved a week', context: 'GeoPandas pipelines merging multi-regional layers' },
  { value: '30%', label: 'fewer false positives', context: 'Confidence filtering and temporal frame smoothing' },
];

export interface Episode {
  title: string;
  org: string;
  start: string | null; // 'YYYY-MM'
  end: string | null; // 'YYYY-MM' | 'YYYY' | null for present
  summary: string;
  bullets: string[];
  kind: 'work' | 'study';
}

export interface Season {
  n: number;
  title: string;
  city: string;
  state: string;
  lat: number;
  lon: number;
  logline: string;
  episodes: Episode[];
}

export const seasons: Season[] = [
  {
    n: 1,
    title: 'Origins',
    city: 'Pune',
    state: 'Maharashtra',
    lat: 18.5204,
    lon: 73.8567,
    logline: 'A geoinformatics student meets deep learning, on defense data.',
    episodes: [
      {
        title: 'M.Sc. in Geoinformatics',
        org: 'Bharati Vidyapeeth Institute of Environment Education and Research',
        start: null,
        end: '2024',
        summary: 'Postgraduate study in geoinformatics, remote sensing and spatial analysis.',
        bullets: [],
        kind: 'study',
      },
      {
        title: 'GIS and machine learning intern',
        org: 'College of Military Engineering',
        start: '2024-01',
        end: '2024-06',
        summary: 'Object detection and Earth Engine change detection for defense applications.',
        bullets: [
          'Trained YOLOv8 detectors on 30 GB of annotated RGB imagery for defense and naval surveillance, reaching 70% detection accuracy.',
          'Built Google Earth Engine tools on Nighttime Lights and Sentinel-2 imagery for border land-change detection and spatial statistics.',
        ],
        kind: 'work',
      },
    ],
  },
  {
    n: 2,
    title: 'First field',
    city: 'Gurugram',
    state: 'Haryana',
    lat: 28.4595,
    lon: 77.0266,
    logline: 'The first full-time GIS role.',
    episodes: [
      {
        title: 'Junior GIS Analyst',
        org: 'Decuce Technologies',
        start: '2024-09',
        end: '2025-03',
        summary: 'GIS analysis and mapping.',
        bullets: [],
        kind: 'work',
      },
    ],
  },
  {
    n: 3,
    title: 'City plans',
    city: 'Agartala',
    state: 'Tripura',
    lat: 23.8315,
    lon: 91.2868,
    logline: 'Municipal base maps, parcels and PostGIS.',
    episodes: [
      {
        title: 'GIS Executive, urban planning',
        org: 'Stesalit Systems Limited',
        start: '2025-04',
        end: '2025-09',
        summary: 'Enterprise spatial datasets for urban development.',
        bullets: [
          'Engineered spatial datasets and municipal base maps in ArcGIS Pro and QGIS to AMRUT and URDPFI guidelines.',
          'Used PostGIS and SQL for spatial indexing, boundary analysis and relational management of land-parcel layers.',
          'Wrote Python routines that clean cadastral topology and automate spatial joins.',
        ],
        kind: 'work',
      },
    ],
  },
  {
    n: 4,
    title: 'The network',
    city: 'Lucknow',
    state: 'Uttar Pradesh',
    lat: 26.8467,
    lon: 80.9462,
    logline: 'Fiber routes to Gram Panchayats, at national scale.',
    episodes: [
      {
        title: 'GIS Engineer, Amended BharatNet Program',
        org: 'SRIT India Limited',
        start: '2025-09',
        end: '2026-08',
        summary: 'Telecom GIS automation and RFC design quality.',
        bullets: [
          'Wrote GeoPandas scripts to batch-process, standardise and merge multi-regional telecom layers, removing 20+ hours of manual CAD/GIS work a week.',
          'Managed and digitised optical fiber routes connecting Gram Panchayats from ground-truth field surveys.',
          'Ran final spatial quality checks, topology clean-up and submissions for Release for Construction designs.',
        ],
        kind: 'work',
      },
    ],
  },
  {
    n: 5,
    title: 'Maps meet models',
    city: 'Guwahati',
    state: 'Assam',
    lat: 26.1445,
    lon: 91.7362,
    logline: 'Leading spatial QA/QC while building vision systems on the side.',
    episodes: [
      {
        title: 'GIS Executive, Python automation and spatial QA/QC',
        org: 'Beckhaul Digital Technologies',
        start: '2026-08',
        end: null,
        summary: 'Leads QA/QC across fiber route plans, spatial layers and final RFC designs.',
        bullets: [
          'Leads QA/QC across optical fiber route plans, spatial vector layers and final RFC designs for full compliance with ABP technical guidelines.',
          'Builds Python pipelines with GeoPandas, Fiona and Shapely that batch-clean, merge and validate thousands of multi-layered telecom shapefiles.',
          'Automated topology and geometry checks catch CRS mismatches, overlaps and network disconnections, holding spatial accuracy above 99.5%.',
          'Directs desktop network routing models that connect Gram Panchayats, matched against field surveys and engineering specifications.',
        ],
        kind: 'work',
      },
      {
        title: 'Independent AI and computer vision engineer',
        org: 'Consulting and applied R&D',
        start: '2025-10',
        end: null,
        summary: 'Vision pipelines for infrastructure inspection, from labels to PDF reports.',
        bullets: [
          'Architected a multi-temporal change-detection pipeline with PyTorch and SAM 2 on drone video and orthophotos, cutting manual inspection time by 65%.',
          'Fine-tuned YOLOv8 instance segmentation for missing bolts, rust and surface degradation, reaching mAP@50 above 88% on imbalanced data.',
          'Deployed a containerized, self-hosted Label Studio backend with pre-labeling scripts, speeding curation by 40% across 10,000+ images.',
          'Added confidence filtering above 0.65 and temporal frame smoothing, reducing false-positive anomalies by 30%.',
          'Built a reporting engine in OpenCV and WeasyPrint that writes PDF reports with boxes, masks and coordinates.',
        ],
        kind: 'work',
      },
    ],
  },
];

export type PosterArt = 'change' | 'defect' | 'report' | 'labels' | 'qaqc' | 'lulc' | 'coast' | 'lights';

export interface Original {
  id: string;
  title: string;
  logline: string;
  genre: 'Computer vision' | 'GIS automation' | 'Remote sensing';
  art: PosterArt;
  status: 'Ongoing' | 'Completed';
  badge?: string;
  story: string[];
  impact: { value: string; label: string }[];
  stack: string[];
  realData?: 'gma-lulc' | 'majuli' | 'levir' | 'insplad' | 'report' | 'annotation' | 'bharatnet';
}

export const originals: Original[] = [
  {
    id: 'change-detection',
    title: 'Change Detection',
    logline: 'What changed on this structure since the last flight?',
    genre: 'Computer vision',
    art: 'change',
    status: 'Ongoing',
    badge: 'Top result',
    story: [
      'A multi-temporal pipeline that segments synchronized drone video frames and orthophotos with SAM 2, then compares surveys to flag what changed on a structure.',
      'Temporal frame smoothing and spatial confidence filtering above 0.65 keep detections stable when the light changes between flights.',
    ],
    impact: [{ value: '65%', label: 'less manual inspection time' }],
    stack: ['PyTorch', 'SAM 2', 'OpenCV', 'Orthophotos'],
    realData: 'levir',
  },
  {
    id: 'defect-detection',
    title: 'Defect Hunters',
    logline: 'Missing bolts, rust and surface wear, found frame by frame.',
    genre: 'Computer vision',
    art: 'defect',
    status: 'Ongoing',
    story: [
      'Custom YOLOv8 instance segmentation models fine-tuned to find structural micro-defects on critical infrastructure.',
      'Trained on heavily imbalanced visual data and evaluated with mAP, IoU and precision-recall.',
    ],
    impact: [
      { value: '88%+', label: 'mAP@50' },
      { value: '30%', label: 'fewer false positives' },
    ],
    stack: ['YOLOv8', 'TorchVision', 'Python'],
    realData: 'insplad',
  },
  {
    id: 'inspection-reports',
    title: 'The Report Engine',
    logline: 'Every detection, on paper, at the right coordinates.',
    genre: 'Computer vision',
    art: 'report',
    status: 'Ongoing',
    story: [
      'A reporting engine that turns model output into structured PDF technical reports.',
      'Each finding is drawn with its bounding box and segmentation mask, alongside its geographic coordinates.',
    ],
    impact: [],
    stack: ['Python', 'OpenCV', 'WeasyPrint'],
    realData: 'report',
  },
  {
    id: 'label-studio',
    title: 'Pre-labeled',
    logline: 'Annotators correct boxes instead of drawing them.',
    genre: 'Computer vision',
    art: 'labels',
    status: 'Ongoing',
    story: [
      'A containerized, self-hosted Label Studio backend wired to automated pre-labeling scripts.',
      'Models propose labels first, so annotation turns into review.',
    ],
    impact: [
      { value: '40%', label: 'faster curation' },
      { value: '10,000+', label: 'high-resolution images' },
    ],
    stack: ['Label Studio', 'Docker', 'Python'],
    realData: 'annotation',
  },
  {
    id: 'shapefile-qaqc',
    title: 'Topology',
    logline: 'Thousands of shapefiles. Zero broken links allowed.',
    genre: 'GIS automation',
    art: 'qaqc',
    status: 'Ongoing',
    badge: 'National scale',
    story: [
      'Python pipelines that batch-clean, merge and validate thousands of multi-layered telecom shapefiles on the Amended BharatNet Program.',
      'Automated topology and geometry checks catch CRS mismatches, overlaps and network disconnections before designs go to construction. Earlier versions at SRIT India removed 20+ hours of manual work a week.',
    ],
    impact: [
      { value: '99.5%+', label: 'spatial accuracy' },
      { value: '20+ hrs', label: 'saved a week' },
    ],
    stack: ['GeoPandas', 'Shapely', 'Fiona', 'PostGIS'],
    realData: 'bharatnet',
  },
  {
    id: 'lulc',
    title: 'Land Cover',
    logline: 'Sentinel-2, three indices and a Random Forest.',
    genre: 'Remote sensing',
    art: 'lulc',
    status: 'Completed',
    badge: 'Real data',
    story: [
      'An interactive Google Earth Engine web app that processes multi-temporal Sentinel-2 imagery.',
      'It computes NDVI, NDWI and EVI and maps land use and land cover with a Random Forest classifier. Below, the same kind of Random Forest classification on real Landsat data for the Guwahati Metropolitan Area, with change, trend and a 2035 projection calculated from the published class areas.',
    ],
    impact: [],
    stack: ['Google Earth Engine', 'Sentinel-2', 'Random Forest'],
    realData: 'gma-lulc',
  },
  {
    id: 'coastal-erosion',
    title: 'Shoreline 2070',
    logline: 'Decades of satellite shorelines, projected forward.',
    genre: 'Remote sensing',
    art: 'coast',
    status: 'Completed',
    badge: 'Real data',
    story: [
      'Shoreline positions extracted from decades of satellite imagery with CoastSat.',
      'Predictive spatial regression projects long-term erosion and coastal vulnerability through 2070. Below, the same trend-and-project approach on a real Assam shoreline: Majuli island’s area from 1917 to 2016, with the erosion trend calculated and extended to 2070.',
    ],
    impact: [],
    stack: ['CoastSat', 'Python', 'Spatial regression'],
    realData: 'majuli',
  },
  {
    id: 'border-change',
    title: 'Night Lights',
    logline: 'Border land change, read from space after dark.',
    genre: 'Remote sensing',
    art: 'lights',
    status: 'Completed',
    story: [
      'Google Earth Engine tools on multi-temporal Nighttime Lights and Sentinel-2 imagery for border land-change detection and spatial statistics.',
      'Built with the Earth Engine JavaScript API during my internship at the College of Military Engineering.',
    ],
    impact: [],
    stack: ['Earth Engine', 'Nighttime Lights', 'Sentinel-2'],
  },
];

export const skillGenres = [
  {
    name: 'Vision and machine learning',
    color: '#FF4F7B',
    items: ['PyTorch', 'TorchVision', 'YOLOv8', 'SAM 2', 'OpenCV', 'Random Forest', 'Label Studio', 'Roboflow', 'mAP, IoU, precision-recall'],
  },
  {
    name: 'Geospatial',
    color: '#22E4F0',
    items: ['GeoPandas', 'Shapely', 'GDAL', 'Fiona', 'Rasterio', 'PostGIS', 'ArcGIS Pro', 'QGIS', 'Google Earth Engine', 'CoastSat'],
  },
  {
    name: 'Code and data',
    color: '#B794F6',
    items: ['Python', 'SQL', 'JavaScript', 'Bash', 'Git', 'NumPy', 'SciPy', 'Pandas', 'WeasyPrint', 'Containerized MLOps'],
  },
];

export interface Profile {
  id: ProfileId;
  name: string;
  color: string;
  blurb: string;
  order: SectionId[];
  featured: string; // original id shown in the hero
  rowFirst: Original['genre'] | null;
}

export const profiles: Profile[] = [
  { id: 'recruiter', name: 'Recruiter', color: '#22E4F0', blurb: 'Roles and results first', order: ['now', 'seasons', 'originals', 'skills'], featured: 'change-detection', rowFirst: null },
  { id: 'gis', name: 'GIS team', color: '#3DDC97', blurb: 'Spatial work first', order: ['originals', 'seasons', 'now', 'skills'], featured: 'shapefile-qaqc', rowFirst: 'GIS automation' },
  { id: 'ml', name: 'ML team', color: '#FF4F7B', blurb: 'Vision projects first', order: ['originals', 'now', 'skills', 'seasons'], featured: 'defect-detection', rowFirst: 'Computer vision' },
  { id: 'browsing', name: 'Just browsing', color: '#B794F6', blurb: 'The full series, in order', order: ['seasons', 'originals', 'now', 'skills'], featured: 'lulc', rowFirst: null },
];
