import {
  buildTrackedUrl,
  partners,
  type PartnerKey,
} from "@/config/commerceLinks";

export type PreparationId =
  | "tulsi"
  | "brahmi-gotu-kola"
  | "ashwagandha"
  | "shilajit"
  | "chyawanprash"
  | "triphala"
  | "tongue-cleaner"
  | "kansa-wand";

export type Preparation = {
  id: PreparationId;
  name: string;
  aliases: readonly string[];
  partner: PartnerKey;
  partnerName: string;
  productUrl: string;
  whoItFits: string;
};

/** Product-level URLs verified live on the vetted partner storefronts. */
export const preparations: readonly Preparation[] = [
  {
    id: "tulsi",
    name: "Tulsi",
    aliases: ["Tulsi"],
    partner: "banyan",
    partnerName: "Banyan Botanicals",
    productUrl: "https://www.banyanbotanicals.com/products/tulsi-tablets",
    whoItFits: "A morning or afternoon reset when the day needs a calm opening.",
  },
  {
    id: "brahmi-gotu-kola",
    name: "Brahmi / Gotu Kola",
    aliases: ["Brahmi / Gotu Kola"],
    partner: "banyan",
    partnerName: "Banyan Botanicals",
    productUrl: "https://www.banyanbotanicals.com/products/brahmi-gotu-kola-tablets",
    whoItFits: "A split or turning day that needs one clear thread of attention.",
  },
  {
    id: "ashwagandha",
    name: "Ashwagandha",
    aliases: ["Ashwagandha"],
    partner: "banyan",
    partnerName: "Banyan Botanicals",
    productUrl: "https://www.banyanbotanicals.com/products/ashwagandha-tablets-10",
    whoItFits: "A high-output or long work day that needs an earlier, steadier close.",
  },
  {
    id: "shilajit",
    name: "Shilajit",
    aliases: ["Shilajit"],
    partner: "shilajit",
    partnerName: "Pure Himalayan Shilajit",
    productUrl: "https://www.purehimalayanshilajit.com/shilajit-resin/",
    whoItFits: "A demanding or baseline routine that needs morning constitutional reserve.",
  },
  {
    id: "chyawanprash",
    name: "Amalaki / Chyawanprash",
    aliases: ["Amalaki / Chyawanprash"],
    partner: "banyan",
    partnerName: "Banyan Botanicals",
    productUrl: "https://www.banyanbotanicals.com/products/chyavanprash-7",
    whoItFits: "A morning rasayana for constitutional reserve across a steady or building week.",
  },
  {
    id: "triphala",
    name: "Triphala",
    aliases: ["Triphala"],
    partner: "banyan",
    partnerName: "Banyan Botanicals",
    productUrl: "https://www.banyanbotanicals.com/products/triphala-tablets-11",
    whoItFits: "An evening close when the day needs a settled finish.",
  },
  {
    id: "tongue-cleaner",
    name: "Copper tongue scraper",
    aliases: ["Copper tongue scraper"],
    partner: "banyan",
    partnerName: "Banyan Botanicals",
    productUrl: "https://www.banyanbotanicals.com/products/tongue-cleaner",
    whoItFits: "A waking instrument for a clean start before water or food.",
  },
  {
    id: "kansa-wand",
    name: "Kansa wand",
    aliases: ["Kansa wand"],
    partner: "srisri",
    partnerName: "Sri Sri Tattva",
    productUrl: "https://www.srisritattva.com/products/kansa-massage-wand-by-shankara",
    whoItFits: "A night settling pass when the day has been noisy or unanchored.",
  },
];

const byAlias = new Map(
  preparations.flatMap((item) => item.aliases.map((alias) => [alias, item])),
);

export function preparationForName(name: string) {
  return byAlias.get(name) ?? null;
}

/** Keep partner affiliate query params, then add protocol campaign params. */
export function trackedPreparationUrl(
  preparation: Preparation,
  protocolId: string,
) {
  const product = new URL(preparation.productUrl);
  const affiliate = new URL(partners[preparation.partner].href);
  affiliate.searchParams.forEach((value, key) => {
    if (!product.searchParams.has(key)) product.searchParams.set(key, value);
  });
  return buildTrackedUrl(product.toString(), protocolId, preparation.id);
}
