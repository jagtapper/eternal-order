export const protocolIds = [
  "sandhya-surge",
  "kali-locked",
  "kali-unanchored",
  "dvapara-refraction",
  "treta-agni",
  "satya-baseline",
] as const;

export type ProtocolId = (typeof protocolIds)[number];

export type ProtocolStep = {
  anchor: string;
  text: string;
};

export type ProtocolRasayana = {
  role: string;
  name: string;
  anupana: string;
  timing: string;
  note: string;
};

export type ProtocolState = {
  id: ProtocolId;
  title: string;
  situation: string;
  epoch: string;
  whoItFits: string;
  headline: string;
  summary: string;
  cardImage: string;
  cardAlt: string;
  dinacharya: readonly ProtocolStep[];
  rasayanas: readonly ProtocolRasayana[];
};

export const protocols: readonly ProtocolState[] = [
  {
    id: "sandhya-surge",
    title: "Sandhya Surge",
    situation: "Transition & Reset",
    cardImage: "/images/protocol/cards/selector-transition-reset.webp",
    cardAlt: "A smooth dark stone resting in still water at dusk",
    epoch: "Sandhya · Junction",
    whoItFits:
      "Fits a routine whose day turns at dawn or dusk and needs a reset before the next block fills.",
    headline: "When the day turns at dawn or dusk, reset the hour before it fills.",
    summary:
      "A quiet hinge, warm water, and a light evening meal keep the transition from scattering.",
    dinacharya: [
      {
        anchor: "Dawn",
        text: "Scrape the tongue at waking, rinse, and sit for a few breaths before you speak.",
      },
      {
        anchor: "Dawn",
        text: "Take the first water warm, before tea or a screen.",
      },
      {
        anchor: "Dusk",
        text: "Keep the evening meal light, and finish it before the day turns.",
      },
      {
        anchor: "Evening",
        text: "Let the last of the light be screen-quiet.",
      },
    ],
    rasayanas: [
      {
        role: "Calm morning transition",
        name: "Tulsi",
        anupana: "Warm infusion",
        timing: "Dawn, after the tongue is clear",
        note: "Classical support for sattva at the opening of the day.",
      },
      {
        role: "Mental clarity and focus",
        name: "Brahmi / Gotu Kola",
        anupana: "Warm water",
        timing: "After the morning sit, before the day fills",
        note: "Classical support for medha, the faculty of retention and clear regard.",
      },
      {
        role: "A clean start to the morning",
        name: "Copper tongue scraper",
        anupana: "Not ingested",
        timing: "Waking, before water or food",
        note: "A dinacharya instrument. It clears the night coat so the morning starts clean.",
      },
    ],
  },
  {
    id: "kali-locked",
    title: "Kali Locked",
    situation: "High Output",
    cardImage: "/images/protocol/cards/selector-high-output.webp",
    cardAlt: "A brass armillary sphere on a dark stone plinth",
    epoch: "Kali · Held",
    whoItFits:
      "Fits a heavy workload with a tightly held day, where waking, meals, and lights-down still need a regular hour.",
    headline: "When the workload is heavy and the day is held tight, protect a regular hour.",
    summary:
      "Fixed waking and lights-down times, a midday meal, and an earlier close keep a demanding season from spending the reserve.",
    dinacharya: [
      {
        anchor: "Day",
        text: "Hold a waking hour and a lights-down hour, including the days that run late.",
      },
      {
        anchor: "Midday",
        text: "Take the main meal while the sun is high.",
      },
      {
        anchor: "Evening",
        text: "Leave one interval after dusk with no screen.",
      },
      {
        anchor: "Night",
        text: "Oil the feet before sleep. A small abhyanga. The day is closed.",
      },
    ],
    rasayanas: [
      {
        role: "Evening steadiness",
        name: "Ashwagandha",
        anupana: "Warm milk, or warm water",
        timing: "Evening, after the day has turned",
        note: "Classically used to steady the vessel and support ojas.",
      },
      {
        role: "Steady baseline vitality",
        name: "Shilajit",
        anupana: "Warm water",
        timing: "Morning, apart from the heavy meal",
        note: "A mineral-pitch rasayana, classically taken to support ojas. Follow the partner's labeled serving. A rice-grain of resin in warm water is the traditional measure.",
      },
      {
        role: "Support for the constitutional reserve",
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
    situation: "Overloaded & Noisy",
    cardImage: "/images/protocol/cards/selector-overloaded-noisy.webp",
    cardAlt: "Dark water crossed by overlapping ripples and reflected light",
    epoch: "Kali · Unanchored",
    whoItFits:
      "Fits a routine where meals, sleep, and attention drift and the day needs three restored anchors.",
    headline: "When meals, sleep, and attention drift, put three anchors back in the day.",
    summary:
      "A morning scrape, three real meals, and the same short sit give a noisy day edges again.",
    dinacharya: [
      {
        anchor: "Dawn",
        text: "Scrape the tongue at waking, then take a few slow passes with a kansa wand, before any intake.",
      },
      {
        anchor: "Meals",
        text: "Eat three meals. Leave a real gap between the last one and sleep.",
      },
      {
        anchor: "After meal",
        text: "Walk a little after the main meal.",
      },
      {
        anchor: "Dawn",
        text: "Return to the same place for the same short sit, every morning.",
      },
    ],
    rasayanas: [
      {
        role: "A settled close to the day",
        name: "Triphala",
        anupana: "Warm water, apart from the meal",
        timing: "Evening",
        note: "Classical support for agni as the day closes.",
      },
      {
        role: "Settle before sleep",
        name: "Kansa wand",
        anupana: "A drop of oil if the skin is dry. Not ingested.",
        timing: "Night, a few slow passes on the soles or the face",
        note: "A dinacharya instrument for settling the surface of the body before sleep.",
      },
      {
        role: "Calm afternoon reset",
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
    situation: "Split Attention",
    cardImage: "/images/protocol/cards/selector-split-attention.webp",
    cardAlt: "A glass prism splitting one beam of light into two paths",
    epoch: "Dvapara · Two legs",
    whoItFits:
      "Fits a day pulled across many tasks, where one written thread and a seated meal keep attention from dividing.",
    headline: "When your day is pulled in ten directions, anchor it to one clear thread.",
    summary:
      "One written task at dawn, a short steady gaze, and a seated meal keep medha from dividing.",
    dinacharya: [
      {
        anchor: "Dawn",
        text: "Write one line: the single task the day is for.",
      },
      {
        anchor: "Focus",
        text: "Take a few minutes of trataka. A mark, or a flame. No strain.",
      },
      {
        anchor: "Main meal",
        text: "Eat the main meal seated, without a second screen.",
      },
      {
        anchor: "Evening",
        text: "Close one open loop before sleep.",
      },
    ],
    rasayanas: [
      {
        role: "Mental clarity and focus",
        name: "Brahmi / Gotu Kola",
        anupana: "Warm water",
        timing: "Morning",
        note: "Classical support for medha.",
      },
      {
        role: "Calm morning transition",
        name: "Tulsi",
        anupana: "Warm water, or a short infusion",
        timing: "With the morning water",
        note: "Sattva at the start, before the day splits.",
      },
      {
        role: "Steady baseline vitality",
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
    situation: "Building Discipline",
    cardImage: "/images/protocol/cards/selector-building-discipline.webp",
    cardAlt: "A small brass oil lamp burning on dark stone",
    epoch: "Treta · Tended fire",
    whoItFits:
      "Fits a long work day that needs a light morning, one substantial midday meal, and a lighter evening close.",
    headline: "When the work asks for a long day, feed the fire once and stop in time.",
    summary:
      "A light morning, one substantial midday meal, and a lighter evening practice keep agni steady.",
    dinacharya: [
      {
        anchor: "Morning",
        text: "Keep the morning intake light.",
      },
      {
        anchor: "Midday",
        text: "Take the substantial meal at midday, after a few breaths so the meal is met.",
      },
      {
        anchor: "After meal",
        text: "After eating, leave the meal alone. No cold flood, and no immediate rush.",
      },
      {
        anchor: "Evening",
        text: "Keep the evening practice lighter than the morning one.",
      },
    ],
    rasayanas: [
      {
        role: "Support for the constitutional reserve",
        name: "Amalaki / Chyawanprash",
        anupana: "Warm water alongside a small portion",
        timing: "Morning, while agni is waking",
        note: "A classical rasayana for the constitutional reserve.",
      },
      {
        role: "A settled close to the day",
        name: "Triphala",
        anupana: "Warm water, apart from the meal",
        timing: "Evening",
        note: "Classical support for the day's fire as it closes.",
      },
      {
        role: "Evening steadiness",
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
    situation: "Steady Maintenance",
    cardImage: "/images/protocol/cards/selector-steady-maintenance.webp",
    cardAlt: "A cairn of dark stones beside a hammered brass bowl of water",
    epoch: "Satya · Four legs",
    whoItFits:
      "Fits a week that is already steady, where the ordinary waking window, midday meal, and one lighter day keep the baseline intact.",
    headline: "When the week is already steady, keep the ordinary day intact.",
    summary:
      "The same waking window, a midday meal, and one lighter day keep the baseline from drifting.",
    dinacharya: [
      {
        anchor: "Dawn",
        text: "Keep the same waking window.",
      },
      {
        anchor: "Morning",
        text: "Tongue, warm water, a short sit, then the day.",
      },
      {
        anchor: "Midday",
        text: "Take the main meal at midday, and walk after it.",
      },
      {
        anchor: "Week",
        text: "Keep one day in seven lighter, and close it earlier.",
      },
    ],
    rasayanas: [
      {
        role: "Steady baseline vitality",
        name: "Shilajit",
        anupana: "Warm water",
        timing: "Morning",
        note: "Mineral tone for ojas. A steady classical measure. Follow the partner's labeled serving.",
      },
      {
        role: "Support for the constitutional reserve",
        name: "Amalaki / Chyawanprash",
        anupana: "Warm water alongside a small portion",
        timing: "Morning",
        note: "Support for the constitutional reserve.",
      },
      {
        role: "A settled close to the day",
        name: "Triphala",
        anupana: "Warm water, apart from the meal",
        timing: "Evening",
        note: "The day's agni closed with a clearing note.",
      },
      {
        role: "A clean start to the morning",
        name: "Copper tongue scraper",
        anupana: "Not ingested",
        timing: "Every waking, before water",
        note: "The baseline instrument of dinacharya.",
      },
    ],
  },
];

export const defaultProtocolId: ProtocolId = "satya-baseline";
