export const vedicGlossary = {
  "sharira-sadhana": {
    label: "Sharira-Sadhana",
    meaning: "Discipline of the body as the vessel that carries a life.",
  },
  "sanatan-dharma": {
    label: "Sanatan Dharma",
    meaning: "The eternal order of principles, a philosophy and way of life.",
  },
  "maha-yuga": {
    label: "Maha-Yuga",
    meaning: "The full cycle of four ages, from Satya through Kali.",
  },
  "sri-yantra": {
    label: "Sri Yantra",
    meaning: "A geometric diagram of interlocking triangles, a point of regard.",
  },
  dinacharya: {
    label: "Dinacharya",
    meaning: "The daily rhythm of waking, meals, practice, and rest.",
  },
  rasayana: {
    label: "Rasayana",
    meaning: "A classical preparation taken to support constitutional resilience.",
  },
  anupana: {
    label: "Anupana",
    meaning: "The vehicle, such as warm water, taken with a preparation.",
  },
  sandhya: {
    label: "Sandhya",
    meaning: "The hinge hours of dawn and dusk.",
  },
  trataka: {
    label: "Trataka",
    meaning: "A steady gaze on one point, held without strain.",
  },
  abhyanga: {
    label: "Abhyanga",
    meaning: "A light oiling of the body, used here to close the day.",
  },
  sattva: {
    label: "Sattva",
    meaning: "The clear, unforced quality of mind.",
  },
  medha: {
    label: "Medha",
    meaning: "The faculty of retention, holding one thread without strain.",
  },
  ojas: {
    label: "Ojas",
    meaning: "The constitutional reserve a person lays down and can spend.",
  },
  agni: {
    label: "Agni",
    meaning: "The transforming fire that cooks food and experience.",
  },
  satya: {
    label: "Satya",
    meaning: "The age of truth, when speech, act, and inner life match.",
  },
  dvapara: {
    label: "Dvapara",
    meaning: "The age when certainty splits and memory must be argued for.",
  },
  treta: {
    label: "Treta",
    meaning: "The age when practice carries what once moved unforced.",
  },
  kali: {
    label: "Kali",
    meaning: "The thin age, when remembering becomes a practice.",
  },
  yuga: {
    label: "Yuga",
    meaning: "One age in the long cycle through which memory thins.",
  },
} as const;

export type VedicTermKey = keyof typeof vedicGlossary;

/** Longest phrases first so Maha-Yuga is not split into Yuga. */
export const vedicMatchers: { key: VedicTermKey; source: string }[] = [
  { key: "sharira-sadhana", source: "Sharira-Sadhana" },
  { key: "sanatan-dharma", source: "Sanatan Dharma" },
  { key: "maha-yuga", source: "Maha-Yuga" },
  { key: "sri-yantra", source: "Sri Yantra" },
  { key: "dinacharya", source: "Dinacharya" },
  { key: "rasayana", source: "Rasayanas?" },
  { key: "anupana", source: "Anupana" },
  { key: "sandhya", source: "Sandhya" },
  { key: "trataka", source: "trataka" },
  { key: "abhyanga", source: "abhyanga" },
  { key: "sattva", source: "Sattva" },
  { key: "medha", source: "Medha" },
  { key: "ojas", source: "Ojas" },
  { key: "agni", source: "Agni" },
  { key: "satya", source: "Satya" },
  { key: "dvapara", source: "Dvapara" },
  { key: "treta", source: "Treta" },
  { key: "kali", source: "Kali" },
  { key: "yuga", source: "Yugas?" },
];

export const constitutionalTermKey = {
  Ojas: "ojas",
  Agni: "agni",
  Sattva: "sattva",
  Medha: "medha",
} as const;
