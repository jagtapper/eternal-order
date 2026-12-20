export type VedicGlossaryId =
  | "sanatan"
  | "sanatan-dharma"
  | "dharma"
  | "artha"
  | "kama"
  | "moksha"
  | "yuga"
  | "satya"
  | "satya-yuga"
  | "treta"
  | "dvapara"
  | "kali"
  | "varna"
  | "jati"
  | "manas"
  | "buddhi"
  | "chitta"
  | "citta"
  | "ahamkara"
  | "ramayana"
  | "mahabharata"
  | "purusha"
  | "antahkarana"
  | "sharira-sadhana"
  | "maha-yuga"
  | "sri-yantra"
  | "yantra"
  | "dinacharya"
  | "rasayana"
  | "anupana"
  | "sandhya"
  | "trataka"
  | "abhyanga"
  | "sattva"
  | "medha"
  | "ojas"
  | "agni";

export type VedicGlossaryEntry = {
  term: string;
  meaning: string;
};

/** Brief plain-English glosses. Philosophical framing, never a religion. */
export const vedicGlossary: Record<VedicGlossaryId, VedicGlossaryEntry> = {
  sanatan: {
    term: "Sanatan",
    meaning: "That which holds across ages: the lasting order.",
  },
  "sanatan-dharma": {
    term: "Sanatan Dharma",
    meaning: "The eternal order a people walks, as a way of life.",
  },
  dharma: {
    term: "Dharma",
    meaning: "The aim that keeps the other aims from wrecking a life.",
  },
  artha: {
    term: "Artha",
    meaning: "Livelihood and means, so a household can stand.",
  },
  kama: {
    term: "Kama",
    meaning: "Desire, love, and beauty, held inside a life with limits.",
  },
  moksha: {
    term: "Moksha",
    meaning: "Release: a well-run life is not the last word.",
  },
  yuga: {
    term: "Yuga",
    meaning: "A named age in the long cycle of memory and order.",
  },
  satya: {
    term: "Satya",
    meaning: "The first age, when truth and conduct still match.",
  },
  "satya-yuga": {
    term: "Satya Yuga",
    meaning: "The first age in the long cycle, when truth and conduct still match.",
  },
  treta: {
    term: "Treta",
    meaning: "The second age, when ritual and duty carry the order.",
  },
  dvapara: {
    term: "Dvapara",
    meaning: "The third age, when certainty thins and memory is argued.",
  },
  kali: {
    term: "Kali",
    meaning: "The thin age, when remembering becomes daily practice.",
  },
  varna: {
    term: "Varna",
    meaning: "The fourfold map of function: learning, guard, trade, craft.",
  },
  jati: {
    term: "Jati",
    meaning: "The community a people named, distinct from the four functions.",
  },
  manas: {
    term: "Manas",
    meaning: "The moving mind that receives the senses and compares.",
  },
  buddhi: {
    term: "Buddhi",
    meaning: "Discernment: the cut that decides this rather than that.",
  },
  chitta: {
    term: "Chitta",
    meaning: "The store of impressions, habits, and a lived life.",
  },
  citta: {
    term: "Citta",
    meaning: "The store of impressions, habits, and a lived life.",
  },
  ahamkara: {
    term: "Ahamkara",
    meaning: "The sense that a thought or duty is mine.",
  },
  ramayana: {
    term: "Ramayana",
    meaning: "The epic of keeping a vow after leaving home.",
  },
  mahabharata: {
    term: "Mahabharata",
    meaning: "The epic of duty after every clean option is gone.",
  },
  purusha: {
    term: "Purusha",
    meaning: "The cosmic person, pictured as one body of many limbs.",
  },
  antahkarana: {
    term: "Antahkarana",
    meaning: "The inner instrument: store, motion, judgment, and I.",
  },
  "sharira-sadhana": {
    term: "Sharira-Sadhana",
    meaning: "Discipline of the body as the vessel that carries a life.",
  },
  "maha-yuga": {
    term: "Maha-Yuga",
    meaning: "The full cycle of four ages, from Satya through Kali.",
  },
  "sri-yantra": {
    term: "Sri Yantra",
    meaning: "A geometric diagram of interlocking triangles, a point of regard.",
  },
  yantra: {
    term: "Yantra",
    meaning: "A geometric diagram used as a fixed point of regard.",
  },
  dinacharya: {
    term: "Dinacharya",
    meaning: "The daily rhythm of waking, meals, practice, and rest.",
  },
  rasayana: {
    term: "Rasayana",
    meaning: "A classical preparation taken to support constitutional resilience.",
  },
  anupana: {
    term: "Anupana",
    meaning: "The vehicle, such as warm water, taken with a preparation.",
  },
  sandhya: {
    term: "Sandhya",
    meaning: "The hinge hours of dawn and dusk.",
  },
  trataka: {
    term: "Trataka",
    meaning: "A steady gaze on one point, held without strain.",
  },
  abhyanga: {
    term: "Abhyanga",
    meaning: "A light oiling of the body, used here to close the day.",
  },
  sattva: {
    term: "Sattva",
    meaning: "The clear, unforced quality of mind.",
  },
  medha: {
    term: "Medha",
    meaning: "The faculty of retention, holding one thread without strain.",
  },
  ojas: {
    term: "Ojas",
    meaning: "The constitutional reserve a person lays down and can spend.",
  },
  agni: {
    term: "Agni",
    meaning: "The transforming fire that cooks food and experience.",
  },
};

/** Longest phrases first so Maha-Yuga is not split into Yuga. */
export const vedicMatchers: { key: VedicGlossaryId; source: string }[] = [
  { key: "sharira-sadhana", source: "Sharira-Sadhana" },
  { key: "sanatan-dharma", source: "Sanatan Dharma" },
  { key: "maha-yuga", source: "Maha-Yuga" },
  { key: "satya-yuga", source: "Satya Yuga" },
  { key: "sri-yantra", source: "Sri Yantra" },
  { key: "yantra", source: "Yantras?" },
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
