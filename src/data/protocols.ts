export const protocolIds = [
  "sandhya-surge",
  "kali-locked",
  "kali-unanchored",
  "dvapara-refraction",
  "treta-agni",
  "satya-baseline",
] as const;

export type ProtocolId = (typeof protocolIds)[number];

export type ConstitutionalTerm = "Ojas" | "Agni" | "Sattva" | "Medha";

export type ProtocolFocus = {
  term: ConstitutionalTerm;
  cue: string;
};

export type ProtocolRasayana = {
  name: string;
  anupana: string;
  timing: string;
  note: string;
};

export type ProtocolState = {
  id: ProtocolId;
  title: string;
  sanskrit: string;
  kicker: string;
  line: string;
  focus: readonly ProtocolFocus[];
  dinacharya: readonly string[];
  rasayanas: readonly ProtocolRasayana[];
};

export const constitutionalTerms: Record<ConstitutionalTerm, string> = {
  Ojas: "ओजस्",
  Agni: "अग्नि",
  Sattva: "सत्त्व",
  Medha: "मेधा",
};

export const protocols: readonly ProtocolState[] = [
  {
    id: "sandhya-surge",
    title: "Sandhya Surge",
    sanskrit: "संध्या",
    kicker: "Junction",
    line: "Sandhya holds the hinge of dawn and dusk.",
    focus: [
      { term: "Ojas", cue: "Reserve, kept at the hinge" },
      { term: "Agni", cue: "Light at both hinges" },
      { term: "Sattva", cue: "Quiet mind at dawn" },
      { term: "Medha", cue: "The same short return" },
    ],
    dinacharya: [
      "Scrape the tongue at waking, rinse, and sit before you speak.",
      "Take the first water warm.",
      "Keep the dusk meal light, and finish it before the evening hinge.",
      "Let the last of the light be screen-quiet.",
    ],
    rasayanas: [
      {
        name: "Tulsi",
        anupana: "Warm infusion",
        timing: "Dawn, after the tongue is clear",
        note: "Classical support for sattva at the opening of the day.",
      },
      {
        name: "Brahmi / Gotu Kola",
        anupana: "Warm water",
        timing: "After the morning sit, before the day fills",
        note: "Classical support for medha, the faculty of retention and clear regard.",
      },
      {
        name: "Copper tongue scraper",
        anupana: "Not ingested",
        timing: "Waking, before water or food",
        note: "A dinacharya instrument. It clears the night coat so the morning signal starts clean.",
      },
    ],
  },
  {
    id: "kali-locked",
    title: "Kali Locked",
    sanskrit: "कलि",
    kicker: "Held",
    line: "Kali, held: ojas conserved, agni kept to a regular hour.",
    focus: [
      { term: "Ojas", cue: "Conserve the reserve" },
      { term: "Agni", cue: "Meals on one hour" },
      { term: "Sattva", cue: "An earlier close" },
      { term: "Medha", cue: "One repeated anchor" },
    ],
    dinacharya: [
      "Hold a waking hour and a lights-down hour, including the days that run late.",
      "Take the main meal while the sun is high.",
      "Leave one interval after dusk with no screen.",
      "Oil the feet before sleep. A small abhyanga. The day is closed.",
    ],
    rasayanas: [
      {
        name: "Ashwagandha",
        anupana: "Warm milk, or warm water",
        timing: "Evening, after the day has turned",
        note: "Classically used to steady the vessel and support ojas.",
      },
      {
        name: "Shilajit",
        anupana: "Warm water",
        timing: "Morning, apart from the heavy meal",
        note: "A mineral-pitch rasayana, classically taken to support ojas. Follow the partner's labeled serving. A rice-grain of resin in warm water is the traditional measure.",
      },
      {
        name: "Amalaki / Chyawanprash",
        anupana: "Warm water alongside a small portion",
        timing: "Morning",
        note: "A classical rasayana for the constitutional reserve.",
      },
    ],
  },
  {
    id: "kali-unanchored",
    title: "Kali Unanchored",
    sanskrit: "कलि",
    kicker: "Unanchored",
    line: "Kali, unanchored, returns to tongue, fire, and a dusk clearing.",
    focus: [
      { term: "Ojas", cue: "Rhythm restores the reserve" },
      { term: "Agni", cue: "Three meals, one main" },
      { term: "Sattva", cue: "A day with edges" },
      { term: "Medha", cue: "One morning return" },
    ],
    dinacharya: [
      "Tongue scraper at waking, then a few slow passes with a kansa wand, before any intake.",
      "Three meals. A real gap between the last one and sleep.",
      "Walk a little after the main meal.",
      "Same place, same short sit, every morning.",
    ],
    rasayanas: [
      {
        name: "Triphala",
        anupana: "Warm water, apart from the meal",
        timing: "Evening",
        note: "Classical support for agni as the day closes.",
      },
      {
        name: "Kansa wand",
        anupana: "A drop of oil if the skin is dry. Not ingested.",
        timing: "Night, a few slow passes on the soles or the face",
        note: "A dinacharya instrument for settling the surface of the body before sleep.",
      },
      {
        name: "Tulsi",
        anupana: "Warm infusion",
        timing: "Afternoon, when the day has scattered",
        note: "A light classical support for sattva.",
      },
    ],
  },
  {
    id: "dvapara-refraction",
    title: "Dvapara Refraction",
    sanskrit: "द्वापर",
    kicker: "Two legs",
    line: "Dvapara splits the day, and medha holds a single thread.",
    focus: [
      { term: "Ojas", cue: "Stop while it is useful" },
      { term: "Agni", cue: "One seated meal" },
      { term: "Sattva", cue: "Fewer inputs at dawn" },
      { term: "Medha", cue: "Hold one thread" },
    ],
    dinacharya: [
      "At dawn, one written line: the single task the day is for.",
      "A few minutes of trataka. A mark, or a flame. No strain.",
      "Main meal seated, without a second screen.",
      "Close one open loop before sleep.",
    ],
    rasayanas: [
      {
        name: "Brahmi / Gotu Kola",
        anupana: "Warm water",
        timing: "Morning",
        note: "Classical support for medha.",
      },
      {
        name: "Tulsi",
        anupana: "Warm water, or a short infusion",
        timing: "With the morning water",
        note: "Sattva at the start, before the day splits.",
      },
      {
        name: "Shilajit",
        anupana: "Warm water",
        timing: "Morning, on days the vessel feels spent",
        note: "Classical ojas support. Follow the partner's labeled serving.",
      },
    ],
  },
  {
    id: "treta-agni",
    title: "Treta Agni",
    sanskrit: "त्रेता",
    kicker: "Tended fire",
    line: "Treta keeps the fire and stops before it spends ojas.",
    focus: [
      { term: "Ojas", cue: "Stop before the reserve" },
      { term: "Agni", cue: "Fed once, at midday" },
      { term: "Sattva", cue: "A tended fire" },
      { term: "Medha", cue: "Clearer when steady" },
    ],
    dinacharya: [
      "Morning intake light. The substantial meal at midday.",
      "A few breaths before that meal, so the fire is met.",
      "After eating, leave the fire alone. No cold flood, no immediate rush.",
      "Evening practice lighter than the morning one.",
    ],
    rasayanas: [
      {
        name: "Amalaki / Chyawanprash",
        anupana: "Warm water alongside a small portion",
        timing: "Morning, while agni is waking",
        note: "A classical rasayana for the constitutional reserve.",
      },
      {
        name: "Triphala",
        anupana: "Warm water, apart from the meal",
        timing: "Evening",
        note: "Classical support for the day's fire as it closes.",
      },
      {
        name: "Ashwagandha",
        anupana: "Warm milk, or warm water",
        timing: "Evening, after a long demand on the fire",
        note: "Classically used to steady the vessel once the heat of the day is done.",
      },
    ],
  },
  {
    id: "satya-baseline",
    title: "Satya Baseline",
    sanskrit: "सत्य",
    kicker: "Four legs",
    line: "Satya is the ordinary day, each faculty given its hour.",
    focus: [
      { term: "Ojas", cue: "Sleep on a set hour" },
      { term: "Agni", cue: "Midday meal, light edges" },
      { term: "Sattva", cue: "A short dawn sit" },
      { term: "Medha", cue: "One practice, returned to" },
    ],
    dinacharya: [
      "The same waking window.",
      "Tongue, warm water, a short sit, then the day.",
      "Main meal at midday, and a walk after it.",
      "One day in seven kept lighter, and closed earlier.",
    ],
    rasayanas: [
      {
        name: "Shilajit",
        anupana: "Warm water",
        timing: "Morning",
        note: "Mineral tone for ojas. A steady classical measure. Follow the partner's labeled serving.",
      },
      {
        name: "Amalaki / Chyawanprash",
        anupana: "Warm water alongside a small portion",
        timing: "Morning",
        note: "Support for the constitutional reserve.",
      },
      {
        name: "Triphala",
        anupana: "Warm water, apart from the meal",
        timing: "Evening",
        note: "The day's agni closed with a clearing note.",
      },
      {
        name: "Copper tongue scraper",
        anupana: "Not ingested",
        timing: "Every waking, before water",
        note: "The baseline instrument of dinacharya.",
      },
    ],
  },
];

export const defaultProtocolId: ProtocolId = "satya-baseline";
