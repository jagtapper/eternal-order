export type VedicGlossaryId =
  | "sanatan"
  | "sanatan-dharma"
  | "dharma"
  | "artha"
  | "kama"
  | "moksha"
  | "yuga"
  | "satya"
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
  | "antahkarana";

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
};
