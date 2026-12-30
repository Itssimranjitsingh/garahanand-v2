type Manuscript = {
  image: string;
  width: number;
  height: number;
  /** Library or site the picture comes from. */
  credit?: string;
};

const files = {
  illuminated: {
    image: '/assets/manuscripts/illuminated-page.webp',
    width: 1059,
    height: 1510,
  },
  sahaskriti: {
    image: '/assets/manuscripts/salok-sahaskriti.jpg',
    width: 1280,
    height: 836,
  },
  japji_opening: {
    image: '/assets/manuscripts/japji-sahib-opening.jpg',
    width: 900,
    height: 517,
    credit: 'SikhMuseum.com',
  },
  fresco: {
    image: '/assets/manuscripts/bhai-gurdas-ji-fresco.jpg',
    width: 220,
    height: 268,
  },
  painting: {
    image: '/assets/manuscripts/granth-reading-jalandhar.jpg',
    width: 1078,
    height: 1084,
  },
  japji_gold: {
    image: '/assets/manuscripts/japji-sahib-gold.jpg',
    width: 1250,
    height: 1208,
  },
  japji_arch: {
    image: '/assets/manuscripts/japji-sahib-arch.jpg',
    width: 800,
    height: 1148,
  },
  japji_plain: {
    image: '/assets/manuscripts/japji-sahib-plain.jpg',
    width: 764,
    height: 1248,
  },
  burhanpur_beed: {
    image: '/assets/manuscripts/burhanpur-beed.jpg',
    width: 800,
    height: 928,
  },
  satto_wali_gali_beed: {
    image: '/assets/manuscripts/satto-wali-gali-beed.jpg',
    width: 800,
    height: 531,
    credit: 'SikhBookClub.com',
  },
  so_dar: {
    image: '/assets/manuscripts/so-dar.jpg',
    width: 767,
    height: 1264,
  },
  siri_raag: {
    image: '/assets/manuscripts/siri-raag.jpg',
    width: 766,
    height: 1226,
  },
  asa_di_vaar: {
    image: '/assets/manuscripts/asa-di-vaar.jpg',
    width: 800,
    height: 694,
  },
  anand_sahib: {
    image: '/assets/manuscripts/anand-sahib.jpg',
    width: 1250,
    height: 933,
  },
  nitnem_pothi: {
    image: '/assets/manuscripts/nitnem-pothi.jpg',
    width: 498,
    height: 754,
    credit: 'Internet Archive',
  },
  jaap_arch: {
    image: '/assets/manuscripts/jaap-sahib-arch.jpg',
    width: 1218,
    height: 1870,
    credit: 'Panjab Digital Library',
  },
  jaap_circle: {
    image: '/assets/manuscripts/jaap-sahib-circle.jpg',
    width: 764,
    height: 1176,
    credit: 'Panjab Digital Library',
  },
  jaap_lotus: {
    image: '/assets/manuscripts/jaap-sahib-lotus.jpg',
    width: 800,
    height: 1140,
  },
  zafarnama_gurmukhi: {
    image: '/assets/manuscripts/zafarnama-gurmukhi.jpg',
    width: 794,
    height: 1142,
    credit: 'Panjab Digital Library',
  },
  zafarnama_persian: {
    image: '/assets/manuscripts/zafarnama-persian.jpg',
    width: 754,
    height: 1188,
    credit: 'Panjab Digital Library',
  },
  bhagauti: {
    image: '/assets/manuscripts/dasam-granth-red-ink.jpg',
    width: 774,
    height: 1100,
  },
  patna_misl: {
    image: '/assets/manuscripts/patna-misl-colophon.jpg',
    width: 800,
    height: 1138,
  },
  guru_amar_das: {
    image: '/assets/manuscripts/guru-amar-das-ji.jpg',
    width: 1280,
    height: 719,
  },
  lotus: {
    image: '/assets/manuscripts/lotus-of-the-gurus.jpg',
    width: 1590,
    height: 1600,
  },
  open_pothi: {
    image: '/assets/manuscripts/open-pothi.jpg',
    width: 1092,
    height: 1600,
  },
} satisfies Record<string, Manuscript>;

export type ManuscriptId = keyof typeof files;

export const MANUSCRIPTS: Record<ManuscriptId, Manuscript> = files;
