// Everything in this file is taken from Palak Yadav's 32-page portfolio PDF.

/** Pixel height of each page image (all pages are 1920px wide). Index 0 = page 1. */
export const PAGE_HEIGHTS = [
  730, 748, 1522, 661, 719, 781, 861, 751, 602, 653, 723, 735, 1444, 696, 1508,
  555, 799, 907, 689, 689, 945, 778, 791, 868, 923, 685, 893, 1224, 740, 1042,
  847, 490,
]

export const PAGE_WIDTH = 1920

export const pageSrc = (n: number) => `/pages/p${String(n).padStart(2, '0')}.webp`
export const pageSrc960 = (n: number) => `/pages/p${String(n).padStart(2, '0')}-960.webp`

export interface Chapter {
  title: string
  /** 1-based PDF page numbers, in original order */
  pages: number[]
}

export interface Project {
  slug: string
  number: string
  title: string
  category: string
  cardDescription: string
  intro: string
  cover: string
  coverSize: [number, number]
  coverAlt: string
  facts: { label: string; value: string }[]
  chapters: Chapter[]
}

export const projects: Project[] = [
  {
    slug: 'emora',
    number: '01',
    title: 'ÉMORA',
    category: '2035 | Compact Two-Seater Electric Vehicle',
    cardDescription:
      'To transform everyday mobility into a more personal and emotionally engaging experience.',
    intro:
      'ÉMORA is a compact electric city car designed as an everyday companion. The concept explores how mobility can go beyond transportation to create a more comfortable, connected and emotionally engaging experience.',
    cover: '/crops/cover-emora.webp',
    coverSize: [1190, 712],
    coverAlt: 'ÉMORA compact two-seater electric vehicle, side view render',
    facts: [
      { label: 'Tagline', value: 'The Car That Cares' },
      { label: 'Vehicle', value: 'Compact two-seater electric city car, 2035' },
      {
        label: 'Who is it for?',
        value:
          'Individuals who value companionship and emotional connection, creating a personal space that brings people closer through thoughtful interactions and adaptable seating.',
      },
    ],
    chapters: [
      { title: 'Opening', pages: [3] },
      { title: 'Concept', pages: [4] },
      { title: 'Story & Audience', pages: [5] },
      { title: 'The Insight', pages: [6] },
      { title: 'Exterior Directions', pages: [7] },
      { title: 'Final Theme', pages: [8, 9] },
      { title: 'Interior Ideation', pages: [10] },
      { title: 'Design Details', pages: [11] },
      { title: 'Final Render', pages: [12] },
    ],
  },
  {
    slug: 'mahindra-crossover-sedan',
    number: '02',
    title: 'Mahindra Crossover Sedan',
    category: 'Exterior Design Concept',
    cardDescription:
      'Blending the commanding presence of an SUV with the elegance of a sedan, this concept reimagines urban mobility through bold proportions and a contemporary design language.',
    intro:
      "Mahindra has built its identity around bold proportions, strong road presence and a distinctively Indian character. This project explores how Mahindra's bold identity can translate into a fresh and progressive vehicle form.",
    cover: '/crops/cover-mahindra.webp',
    coverSize: [1110, 653],
    coverAlt: 'Mahindra crossover sedan exterior concept, front three-quarter render',
    facts: [
      { label: 'Brand', value: 'Mahindra' },
      { label: 'Segment', value: 'Crossover sedan, 2035' },
      {
        label: 'Who is it for?',
        value:
          'The modern urban achiever who values SUV confidence with sedan sophistication, distinctive design and road presence, comfort, versatility and everyday practicality.',
      },
    ],
    chapters: [
      { title: 'Why Mahindra?', pages: [13] },
      { title: 'The Story', pages: [14] },
      { title: 'Persona & Inspiration', pages: [15] },
      { title: 'Ideation to Final Renders', pages: [16, 17, 18, 19] },
      { title: 'In Context', pages: [20] },
      { title: 'Clay Modelling', pages: [21] },
    ],
  },
  {
    slug: 'viraasat',
    number: '03',
    title: 'Viraasat',
    category: 'Chauffeur Driven Luxury Sedan',
    cardDescription:
      'A private sanctuary on wheels, where Indian heritage meets the future of Mercedes-Benz luxury.',
    intro:
      'The future of chauffeur-driven mobility presents an opportunity to redefine luxury through personal space, meaningful interaction and adaptability. By combining advanced technology with the richness of Indian royal heritage, the project explores a new expression of luxury that feels both contemporary and deeply rooted in identity.',
    cover: '/crops/cover-viraasat.webp',
    coverSize: [1580, 567],
    coverAlt: 'Viraasat chauffeur driven luxury sedan, front three-quarter render',
    facts: [
      { label: 'Brand', value: 'Mercedes-Benz' },
      { label: 'Vehicle', value: 'Chauffeur driven luxury sedan' },
      {
        label: 'Design opportunity',
        value:
          'Personal privacy, meaningful interaction, adaptable space and contemporary Indian royalty.',
      },
    ],
    chapters: [
      { title: 'The Brief', pages: [22] },
      { title: 'Concept', pages: [23] },
      { title: 'Design Opportunity', pages: [24] },
      { title: 'Inspiration', pages: [25] },
      { title: 'Interior Concept', pages: [26, 27] },
      { title: 'Exterior Concept & Final', pages: [28, 29, 30, 31] },
    ],
  },
]

export const person = {
  name: 'Palak Yadav',
  role: 'Transportation Design Student',
  quote: "Before a car exists, it’s an idea someone couldn’t stop thinking about. That’s where I live.",
  education: [
    { years: '2023 – 2027', title: 'B.Des Transportation Design', place: 'World University of Design' },
    { years: '2011 – 2022', title: 'Primary & Secondary Education', place: 'APS Shankar Vihar, New Delhi' },
  ],
  experience: [
    { when: 'April – August 2026', place: 'Techyon Automotive, Bahadurgarh' },
    { when: 'September, 2025', place: 'Vilyana Motors, Mumbai' },
  ],
  skills: [
    'Sketching & Rendering',
    '3D Modeling',
    'Creative Thinking',
    'Clay modelling',
    'Photoshop',
    'Fusion 360',
    'Blender',
  ],
  contact: {
    instagram: 'palak_creates',
    instagramUrl: 'https://www.instagram.com/palak_creates/',
    phone: '8114438710',
    email: 'plkyadav2005@gmail.com',
    location: 'Delhi, India',
  },
}

export const heroSlides = [
  {
    src: '/crops/hero-emora.webp',
    project: 'ÉMORA',
    caption: 'Final render',
    position: '50% 50%',
  },
  {
    src: '/crops/hero-mahindra.webp',
    project: 'Mahindra Crossover Sedan',
    caption: 'Render in context',
    position: '55% 50%',
  },
  {
    src: '/crops/hero-emora-interior.webp',
    project: 'ÉMORA',
    caption: 'Interactive cabin experience',
    position: '60% 50%',
  },
]
