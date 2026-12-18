import type { PartnerKey } from "@/config/commerceLinks";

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
  body: string;
};

export type ProtocolRasayana = {
  name: string;
  anupana: string;
  timing: string;
  note: string;
};

export type ProtocolPartner = {
  partner: PartnerKey;
  lens: string;
  offering: string;
  note: string;
};

export type ProtocolState = {
  id: ProtocolId;
  title: string;
  sanskrit: string;
  kicker: string;
  summary: string;
  focus: readonly ProtocolFocus[];
  dinacharya: readonly string[];
  rasayanas: readonly ProtocolRasayana[];
  partners: readonly ProtocolPartner[];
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
    summary:
      "Dawn and dusk are the hinges. The vessel is most available to a clean signal then. This state is that surge, held by a quiet hour and a light meal.",
    focus: [
      {
        term: "Sattva",
        body: "The junction favors a clear, unforced quality of mind. Keep the hour quiet enough for sattva to lead.",
      },
      {
        term: "Agni",
        body: "Digestive fire is only kindling at dawn, and it is settling at dusk. A heavy meal across the hinge asks agni to work before it has arrived.",
      },
      {
        term: "Medha",
        body: "A short practice, repeated at the same sandhya, is how medha stays available. Retention by return.",
      },
      {
        term: "Ojas",
        body: "The constitutional reserve is kept by not spending the junction on noise.",
      },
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
    partners: [
      {
        partner: "banyan",
        lens: "banyan-tulsi",
        offering: "Tulsi, Brahmi, copper tongue cleaner",
        note: "Herbs for the junction, and the tongue cleaner that starts the morning.",
      },
      {
        partner: "srisri",
        lens: "srisri-tulsi",
        offering: "Tulsi",
        note: "A classical tulsi preparation for the dawn infusion.",
      },
    ],
  },
  {
    id: "kali-locked",
    title: "Kali Locked",
    sanskrit: "कलि",
    kicker: "Held",
    summary:
      "The thin age is noisy and short, and the vessel clenches around it. This state is conservation: ojas kept, agni put back on a regular hour.",
    focus: [
      {
        term: "Ojas",
        body: "The constitutional reserve is spent faster than it is laid down. Conservation comes before addition.",
      },
      {
        term: "Agni",
        body: "A clenched day often shows an irregular fire: a skipped meal, then a heavy one. Regularity is the support.",
      },
      {
        term: "Sattva",
        body: "An earlier close of the day leaves sattva somewhere to stand.",
      },
      {
        term: "Medha",
        body: "One repeated anchor holds medha better than a stack of inputs.",
      },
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
    partners: [
      {
        partner: "banyan",
        lens: "banyan-ashwagandha",
        offering: "Ashwagandha",
        note: "For the evening anupana, in warm milk or warm water.",
      },
      {
        partner: "shilajit",
        lens: "shilajit-resin",
        offering: "Shilajit resin",
        note: "The mineral-pitch rasayana for ojas tone.",
      },
      {
        partner: "maharishi",
        lens: "maharishi-amrit",
        offering: "Amrit",
        note: "A classical rasayana for the constitutional reserve.",
      },
    ],
  },
  {
    id: "kali-unanchored",
    title: "Kali Unanchored",
    sanskrit: "कलि",
    kicker: "Unanchored",
    summary:
      "The same thin age, with no post in the ground. Meals drift. Sleep drifts. Attention drifts. Put three things back where they stand: tongue, fire, and a clearing at dusk.",
    focus: [
      {
        term: "Agni",
        body: "An unanchored fire grazes all day and never quite cooks. Three sittings, one of them clearly the main.",
      },
      {
        term: "Ojas",
        body: "The reserve is rebuilt by rhythm before it is rebuilt by substances.",
      },
      {
        term: "Sattva",
        body: "Sattva returns when the day has edges.",
      },
      {
        term: "Medha",
        body: "Medha needs a single morning point of return.",
      },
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
    partners: [
      {
        partner: "banyan",
        lens: "banyan-triphala",
        offering: "Triphala and a kansa wand",
        note: "Evening triphala, and the kansa wand for the night pass.",
      },
      {
        partner: "srisri",
        lens: "srisri-tulsi",
        offering: "Tulsi and Triphala",
        note: "Tulsi when the afternoon scatters. Triphala when the day closes.",
      },
    ],
  },
  {
    id: "dvapara-refraction",
    title: "Dvapara Refraction",
    sanskrit: "द्वापर",
    kicker: "Two legs",
    summary:
      "Certainty splits in Dvapara, and a day can split the same way. Two pulls, two stories, a mind that will not land. This state is for medha: one thread, held.",
    focus: [
      {
        term: "Medha",
        body: "The faculty that holds one thread. Refraction spends it on comparison.",
      },
      {
        term: "Sattva",
        body: "Sattva is supported by fewer inputs, kept at the start of the day.",
      },
      {
        term: "Agni",
        body: "A regular fire, so the split is not also a metabolic one.",
      },
      {
        term: "Ojas",
        body: "The reserve is protected by ending the argument while it is still of use.",
      },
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
    partners: [
      {
        partner: "banyan",
        lens: "banyan-brahmi",
        offering: "Brahmi and Gotu Kola",
        note: "Classical herbs for medha, taken in the morning.",
      },
      {
        partner: "shilajit",
        lens: "shilajit-resin",
        offering: "Shilajit resin",
        note: "Ojas support on days the split spends the vessel.",
      },
      {
        partner: "srisri",
        lens: "srisri-brahmi",
        offering: "Brahmi",
        note: "A classical brahmi preparation for the morning line.",
      },
    ],
  },
  {
    id: "treta-agni",
    title: "Treta Agni",
    sanskrit: "त्रेता",
    kicker: "Tended fire",
    summary:
      "In Treta the fire has to be kept. What once moved on its own is carried by practice. This state is for the long days, and for the limit that keeps agni from spending ojas.",
    focus: [
      {
        term: "Agni",
        body: "The transforming fire. Fed at midday. Not grazed, and not drowned.",
      },
      {
        term: "Ojas",
        body: "The reserve is laid down by not letting the fire run past its fuel.",
      },
      {
        term: "Medha",
        body: "Medha is clearer when the fire is steady.",
      },
      {
        term: "Sattva",
        body: "Sattva here is the quality of a fire that is tended.",
      },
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
    partners: [
      {
        partner: "maharishi",
        lens: "maharishi-amrit",
        offering: "Amrit",
        note: "The rasayana line for a fire that has to be kept.",
      },
      {
        partner: "srisri",
        lens: "srisri-chyawanprash",
        offering: "Chyawanprash",
        note: "Amalaki in its classical compound. A small morning portion.",
      },
      {
        partner: "banyan",
        lens: "banyan-triphala",
        offering: "Amalaki, Triphala, Ashwagandha",
        note: "Amalaki at morning, triphala at the close, ashwagandha once the fire has worked.",
      },
    ],
  },
  {
    id: "satya-baseline",
    title: "Satya Baseline",
    sanskrit: "सत्य",
    kicker: "Four legs",
    summary:
      "Satya is the age when speech, act, and inner life still match. Baseline is the ordinary day kept whole: ojas, agni, sattva, and medha, each given its hour.",
    focus: [
      {
        term: "Ojas",
        body: "Maintained by sleep that arrives on time, and by a reserve that is not spent for sport.",
      },
      {
        term: "Agni",
        body: "A midday meal, with a lighter edge at morning and at evening.",
      },
      {
        term: "Sattva",
        body: "A short sit before the day begins speaking.",
      },
      {
        term: "Medha",
        body: "One practice, returned to, until it is simply how the morning goes.",
      },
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
    partners: [
      {
        partner: "shilajit",
        lens: "shilajit-resin",
        offering: "Shilajit resin",
        note: "Morning mineral tone for ojas. A steady measure.",
      },
      {
        partner: "maharishi",
        lens: "maharishi-amrit",
        offering: "Amrit",
        note: "The constitutional reserve, kept on an ordinary day.",
      },
      {
        partner: "banyan",
        lens: "banyan-triphala",
        offering: "Triphala and a copper tongue cleaner",
        note: "Evening triphala, and the tongue cleaner at every waking.",
      },
      {
        partner: "srisri",
        lens: "srisri-chyawanprash",
        offering: "Chyawanprash",
        note: "A small morning portion of the classical amalaki compound.",
      },
    ],
  },
];

export const defaultProtocolId: ProtocolId = "satya-baseline";
