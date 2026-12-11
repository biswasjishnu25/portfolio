// Real images for each Original. No detections or labels are drawn on them.
// NASA Earth Observatory images are public domain (credit NASA). Wikimedia Commons photos are freely
// licensed; their author and licence are read live from the Commons API and shown with the photo.
// If an image cannot load, the drawn poster art is shown instead.

export interface Photo {
  kind: 'nasa' | 'commons';
  /** NASA: full image URL. Commons: the file name without "File:". */
  src: string;
  alt: string;
  /** Fixed credit for NASA images; Commons credits are fetched. */
  credit?: string;
  date?: string;
  page: string; // where the image comes from
}

const NASA_EO = 'https://assets.science.nasa.gov/content/dam/science/esd/eo/images/imagerecords';

export const photos: Record<string, { main: Photo; before?: Photo }> = {
  'change-detection': {
    before: {
      kind: 'nasa',
      src: `${NASA_EO}/79000/79267/neindia_tmo_2011272.jpg`,
      alt: 'The Brahmaputra in Assam seen by MODIS on Terra, 29 September 2011',
      credit: 'NASA image courtesy LANCE MODIS Rapid Response Team at NASA GSFC (Terra MODIS)',
      date: '29 September 2011',
      page: 'https://science.nasa.gov/earth/earth-observatory/flooding-along-the-brahmaputra-river-79267/',
    },
    main: {
      kind: 'nasa',
      src: `${NASA_EO}/79000/79267/neindia_amo_2012269.jpg`,
      alt: 'The same stretch of the Brahmaputra in flood, seen by MODIS on Aqua, 25 September 2012',
      credit: 'NASA image courtesy LANCE MODIS Rapid Response Team at NASA GSFC (Aqua MODIS)',
      date: '25 September 2012',
      page: 'https://science.nasa.gov/earth/earth-observatory/flooding-along-the-brahmaputra-river-79267/',
    },
  },
  'defect-detection': {
    main: {
      kind: 'commons',
      src: 'Glass insulators on a 750 kV transmission tower of a high-voltage overhead powerline.jpg',
      alt: 'Strings of glass insulators on a 750 kV transmission tower',
      page: 'https://commons.wikimedia.org/wiki/Category:Insulators_for_overhead_power_lines',
    },
  },
  'inspection-reports': {
    main: {
      kind: 'commons',
      src: 'Tubular transmission tower 03.jpg',
      alt: 'A tubular transmission tower photographed from a drone',
      page: 'https://commons.wikimedia.org/wiki/File:Tubular_transmission_tower_03.jpg',
    },
  },
  'label-studio': {
    main: {
      kind: 'commons',
      src: 'Power transmission tower.jpg',
      alt: 'A power transmission tower carrying overhead lines',
      page: 'https://commons.wikimedia.org/wiki/File:Power_transmission_tower.jpg',
    },
  },
  'shapefile-qaqc': {
    main: {
      kind: 'commons',
      src: 'Trencher working in nofn india.png',
      alt: 'A trencher cutting a trench for optical fibre under India’s National Optical Fibre Network',
      page: 'https://commons.wikimedia.org/wiki/Category:Trenchers',
    },
  },
  lulc: {
    main: {
      kind: 'nasa',
      src: `${NASA_EO}/147000/147591/brahmaputra_amo_2020314.jpg`,
      alt: 'The braided Brahmaputra crossing Assam, natural colour, 9 November 2020',
      credit: 'NASA Earth Observatory image by Lauren Dauphin, using MODIS data from NASA EOSDIS/LANCE and GIBS/Worldview',
      date: '9 November 2020',
      page: 'https://science.nasa.gov/earth/earth-observatory/the-braided-brahmaputra-147591/',
    },
  },
  'coastal-erosion': {
    main: {
      kind: 'commons',
      src: 'ISS009-E-11723 - View of India.jpg',
      alt: 'Astronaut photograph of the Brahmaputra and Majuli island from the International Space Station',
      page: 'https://commons.wikimedia.org/wiki/Category:Majuli',
    },
  },
  'border-change': {
    main: {
      kind: 'nasa',
      src: `${NASA_EO}/79000/79682/india_vir_2012317.jpg`,
      alt: 'India at night from the VIIRS Day-Night Band, 12 November 2012',
      credit:
        'NASA Earth Observatory image by Jesse Allen and Robert Simmon, using VIIRS Day-Night Band data from the Suomi National Polar-orbiting Partnership (Suomi NPP)',
      date: '12 November 2012',
      page: 'https://science.nasa.gov/earth/earth-observatory/south-asian-night-lights-79682/',
    },
  },
};
