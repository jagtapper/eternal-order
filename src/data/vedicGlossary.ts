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
  | "kali-yuga"
  | "rishi"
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
  | "agni"
  | "rita"
  | "rta"
  | "chhath"
  | "advaita"
  | "seva"
  | "rakhi"
  | "karmabhumi"
  | "vasudhaiva-kutumbakam"
  | "panchamrita"
  | "pancha-mahabhuta"
  | "prana"
  | "swarajya"
  | "gita"
  | "pushpaka"
  | "krita"
  | "rgveda"
  | "chandogya"
  | "trivrtkarana"
  | "katha"
  | "upanishad"
  | "nyaya"
  | "sutra"
  | "samsaya"
  | "vikara"
  | "diwali"
  | "holi"
  | "navratri"
  | "maha-shivaratri"
  | "janmashtami"
  | "ganesh-chaturthi"
  | "makar-sankranti"
  | "pongal"
  | "raksha-bandhan"
  | "ugadi"
  | "gudi-padwa"
  | "puja"
  | "murti"
  | "aarti"
  | "prasad"
  | "mandir"
  | "panchang"
  | "tithi"
  | "rangoli"
  | "diya"
  | "namaste"
  | "samskara"
  | "sindhu"
  | "ahimsa"
  | "sanatana";

export type VedicGlossaryEntry = {
  term: string;
  meaning: string;
};

/** Brief plain-English glosses. Philosophical framing, a lived way of life. */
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
  "kali-yuga": {
    term: "Kali Yuga",
    meaning: "The thin age, when remembering becomes daily practice.",
  },
  rishi: {
    term: "Rishi",
    meaning: "A seer who received and kept the old teaching.",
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
  rita: {
    term: "Rita",
    meaning: "The grain of things: the order a life can align with or fight.",
  },
  rta: {
    term: "Rta",
    meaning: "The grain of things: the order a life can align with or fight.",
  },
  chhath: {
    term: "Chhath",
    meaning: "A solar vow of gratitude, kept at the water's edge at dawn and dusk.",
  },
  advaita: {
    term: "Advaita",
    meaning: "Non-dual seeing: the self and the field are not two separate things.",
  },
  seva: {
    term: "Seva",
    meaning: "Service offered as duty, without turning the gift into a bargain.",
  },
  rakhi: {
    term: "Rakhi",
    meaning: "A thread of protection tied as a public bond of care.",
  },
  karmabhumi: {
    term: "Karmabhumi",
    meaning: "The land of work: where duty is done, not only remembered.",
  },
  "vasudhaiva-kutumbakam": {
    term: "Vasudhaiva Kutumbakam",
    meaning: "The world as one family: difference held inside a shared household.",
  },
  panchamrita: {
    term: "Panchamrita",
    meaning: "Five nectars mixed into one taste: a kitchen practice, not a cosmology.",
  },
  "pancha-mahabhuta": {
    term: "Pancha Mahabhuta",
    meaning: "The five great elements: space, air, fire, water, and earth.",
  },
  prana: {
    term: "Prana",
    meaning: "The life-force Attention can point, spend, or leak.",
  },
  swarajya: {
    term: "Swarajya",
    meaning: "Self-rule: a people governing by shared duty rather than a distant court.",
  },
  gita: {
    term: "Gita",
    meaning: "The song of right action when every clean option is gone.",
  },
  pushpaka: {
    term: "Pushpaka",
    meaning: "The aerial chariot that returns when called: a story of ordered return.",
  },
  krita: {
    term: "Krita",
    meaning: "The complete age, another name for Satya: what is done is finished.",
  },
  rgveda: {
    term: "Ṛgveda",
    meaning: "The oldest Vedic hymn collection, cited here as a textual parallel.",
  },
  chandogya: {
    term: "Chāndogya",
    meaning: "An Upaniṣad of teaching dialogues, cited here as a textual parallel.",
  },
  trivrtkarana: {
    term: "trivṛtkaraṇa",
    meaning: "The compounding of the first simple elements into mixed forms.",
  },
  katha: {
    term: "Kaṭha",
    meaning: "An Upaniṣad of the chariot teaching: senses, mind, intellect, and the Self.",
  },
  upanishad: {
    term: "Upaniṣad",
    meaning: "A teaching text cited here as a textual parallel, not as a scientific claim.",
  },
  nyaya: {
    term: "Nyāya",
    meaning: "A school of inquiry that treats perception, inference, and doubt as structured ways of knowing.",
  },
  sutra: {
    term: "Sūtra",
    meaning: "A compact teaching line, cited here as a textual parallel.",
  },
  samsaya: {
    term: "saṃśaya",
    meaning: "Doubt: a wavering judgment when the specific character of a thing is not yet settled.",
  },
  vikara: {
    term: "Vikāra",
    meaning: "Modification: one substance appearing in different forms or states.",
  },
  diwali: {
    term: "Diwali",
    meaning: "The festival of lights: lamps, shared meals, and a household turning toward clarity.",
  },
  holi: {
    term: "Holi",
    meaning: "The spring festival of color, when old grudges are meant to loosen.",
  },
  navratri: {
    term: "Navratri",
    meaning: "Nine nights honoring the divine feminine through dance, fasting, or quiet practice.",
  },
  "maha-shivaratri": {
    term: "Maha Shivaratri",
    meaning: "The great night of Shiva: vigil, restraint, and inward stillness.",
  },
  janmashtami: {
    term: "Janmashtami",
    meaning: "The birth night of Krishna, kept with song, fasting, or a midnight gathering.",
  },
  "ganesh-chaturthi": {
    term: "Ganesh Chaturthi",
    meaning: "The festival of Ganesh, kept for beginnings, learning, and a clear mind.",
  },
  "makar-sankranti": {
    term: "Makar Sankranti",
    meaning: "The solar turn into Capricorn: harvest thanks, sesame sweets, and a new season.",
  },
  pongal: {
    term: "Pongal",
    meaning: "The Tamil harvest festival, named for the rice that boils over in gratitude.",
  },
  "raksha-bandhan": {
    term: "Raksha Bandhan",
    meaning: "The day siblings and chosen kin tie a thread of care and protection.",
  },
  ugadi: {
    term: "Ugadi",
    meaning: "The Telugu and Kannada new year, marked by a mixed taste of the year ahead.",
  },
  "gudi-padwa": {
    term: "Gudi Padwa",
    meaning: "The Marathi new year, marked by a raised gudi and a household beginning.",
  },
  puja: {
    term: "Puja",
    meaning: "A household or temple rite of offering, Attention, and respect.",
  },
  murti: {
    term: "Murti",
    meaning: "A sacred image used as a focus for practice, not as a mere statue.",
  },
  aarti: {
    term: "Aarti",
    meaning: "The circling of a lamp before a murti, closing a rite with light.",
  },
  prasad: {
    term: "Prasad",
    meaning: "Food offered and then shared, so the meal itself becomes part of the rite.",
  },
  mandir: {
    term: "Mandir",
    meaning: "A temple: a public house for gathering, learning, and practice.",
  },
  panchang: {
    term: "Panchang",
    meaning: "The Hindu calendar almanac used to place festivals on a given local day.",
  },
  tithi: {
    term: "Tithi",
    meaning: "A lunar day. Festival dates follow the tithi, so a US date can differ from India.",
  },
  rangoli: {
    term: "Rangoli",
    meaning: "A floor or table pattern drawn for welcome, festival days, and thresholds.",
  },
  diya: {
    term: "Diya",
    meaning: "A small oil lamp, often lit at dusk during Diwali and other festivals.",
  },
  namaste: {
    term: "Namaste",
    meaning: "A greeting of respect: I bow to the dignity in you.",
  },
  samskara: {
    term: "Samskara",
    meaning: "A life-cycle rite, or the impression a repeated act leaves on character.",
  },
  sindhu: {
    term: "Sindhu",
    meaning: "The Sanskrit name of the Indus River, later the root of the outsider word Hindu.",
  },
  ahimsa: {
    term: "Ahimsa",
    meaning: "Non-harm: the restraint that keeps force, speech, and appetite from injuring others.",
  },
  sanatana: {
    term: "Sanatana",
    meaning: "Eternal: that which holds across ages.",
  },
};

/** Longest phrases first so Maha-Yuga is not split into Yuga. */
export const vedicMatchers: { key: VedicGlossaryId; source: string }[] = [
  { key: "sharira-sadhana", source: "Sharira-Sadhana" },
  { key: "maha-shivaratri", source: "Maha Shivaratri" },
  { key: "ganesh-chaturthi", source: "Ganesh Chaturthi" },
  { key: "makar-sankranti", source: "Makar Sankranti" },
  { key: "raksha-bandhan", source: "Raksha Bandhan" },
  { key: "gudi-padwa", source: "Gudi Padwa" },
  { key: "janmashtami", source: "Janmashtami" },
  { key: "navratri", source: "Navratri" },
  { key: "diwali", source: "Diwali|Deepavali" },
  { key: "holi", source: "Holi" },
  { key: "pongal", source: "Pongal" },
  { key: "ugadi", source: "Ugadi" },
  { key: "panchang", source: "Panchang" },
  { key: "tithi", source: "Tithi" },
  { key: "rangoli", source: "Rangoli" },
  { key: "namaste", source: "Namaste" },
  { key: "samskara", source: "Samskaras?" },
  { key: "prasad", source: "Prasad" },
  { key: "mandir", source: "Mandirs?" },
  { key: "murti", source: "Murtis?" },
  { key: "aarti", source: "Aarti" },
  { key: "puja", source: "Pujas?" },
  { key: "diya", source: "Diyas?" },
  { key: "sindhu", source: "Sindhu" },
  { key: "ahimsa", source: "Ahimsa" },
  { key: "sanatana", source: "Sanatana" },
  { key: "sanatan-dharma", source: "Sanatan Dharma" },
  { key: "maha-yuga", source: "Maha-Yuga" },
  { key: "satya-yuga", source: "Satya Yuga" },
  { key: "kali-yuga", source: "Kali Yuga" },
  { key: "rishi", source: "Rishis?" },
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
  { key: "vasudhaiva-kutumbakam", source: "Vasudhaiva Kutumbakam" },
  { key: "pancha-mahabhuta", source: "Pancha [Mm]ahabhuta" },
  { key: "panchamrita", source: "Panchamrita" },
  { key: "sanatan-dharma", source: "Sanatana Dharma" },
  { key: "sanatan", source: "Sanatan(?:a|is)?" },
  { key: "karmabhumi", source: "Karma[- ]?[Bb]humi" },
  { key: "mahabharata", source: "Mahabharata" },
  { key: "ramayana", source: "Ramayana" },
  { key: "antahkarana", source: "Antahkarana" },
  { key: "ahamkara", source: "Ahamkara" },
  { key: "swarajya", source: "Swarajya" },
  { key: "pushpaka", source: "Pushpaka" },
  { key: "advaita", source: "Advaita" },
  { key: "chhath", source: "Chhath" },
  { key: "dharma", source: "Dharma" },
  { key: "moksha", source: "Moksha" },
  { key: "artha", source: "Artha" },
  { key: "kama", source: "Kama" },
  { key: "varna", source: "Varnas?" },
  { key: "jati", source: "Jati" },
  { key: "manas", source: "Manas" },
  { key: "buddhi", source: "Buddhi" },
  { key: "chitta", source: "Chitta" },
  { key: "citta", source: "Citta" },
  { key: "prana", source: "Prana" },
  { key: "gita", source: "G[iī]t[aā]" },
  { key: "krita", source: "Krita" },
  { key: "trivrtkarana", source: "trivṛtkaraṇa|trivrtkarana" },
  { key: "chandogya", source: "Ch[aā]ndogya" },
  { key: "rgveda", source: "Ṛgveda|Rgveda|Rigveda" },
  { key: "katha", source: "Ka[ṭt]ha" },
  { key: "upanishad", source: "Upani[sṣ]ads?" },
  { key: "nyaya", source: "Ny[aā]ya" },
  { key: "sutra", source: "S[uū]tras?" },
  { key: "samsaya", source: "sa[ṃm]śaya|samsaya" },
  { key: "vikara", source: "Vik[aā]ra|vik[aā]ra" },
  { key: "seva", source: "Seva|Sewa" },
  { key: "rakhi", source: "Rakhi" },
  { key: "rita", source: "Rita" },
  { key: "rta", source: "Rta|Ṛta" },
  { key: "purusha", source: "Purusha" },
];

export const constitutionalTermKey = {
  Ojas: "ojas",
  Agni: "agni",
  Sattva: "sattva",
  Medha: "medha",
} as const;
