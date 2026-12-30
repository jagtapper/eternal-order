import {
  buildTrackedUrl,
  partnerAccessPaused,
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

export type PreparationLinkType = "fullscript" | "direct";

export type PreparationSlug =
  | "ashwagandha"
  | "triphala"
  | "gotu-kola"
  | "shilajit-resin"
  | "tulsi"
  | "chyawanprash"
  | "copper-tongue-scraper"
  | "kansa-wand";

export type Preparation = {
  id: PreparationId;
  slug: PreparationSlug;
  name: string;
  aliases: readonly string[];
  partner: PartnerKey;
  partnerName: string;
  productUrl: string;
  linkType: PreparationLinkType;
  whoItFits: string;
  image: string;
  imageAlt: string;
};

/** Product-level URLs verified live on the vetted partner storefronts. */
export const preparations: readonly Preparation[] = [
  {
    id: "tulsi",
    slug: "tulsi",
    name: "Tulsi",
    aliases: ["Tulsi"],
    partner: "banyan",
    partnerName: "Banyan Botanicals",
    productUrl: "https://www.banyanbotanicals.com/products/tulsi-tablets",
    linkType: "direct",
    whoItFits: "A morning or afternoon reset when the day needs a calm opening.",
    image: "/images/protocol/cards/product-tulsi.webp",
    imageAlt: "Fresh Tulsi holy basil sprigs on dark stone",
  },
  {
    id: "brahmi-gotu-kola",
    slug: "gotu-kola",
    name: "Gotu Kola",
    aliases: ["Gotu Kola", "Brahmi / Gotu Kola", "Brahmi"],
    partner: "banyan",
    partnerName: "Banyan Botanicals",
    productUrl:
      "https://us.fullscript.com/s/pjagtap/shop/product/U3ByZWU6OlByb2R1Y3QtOTg1MzQ=",
    linkType: "fullscript",
    whoItFits: "A split or turning day that needs one clear thread of attention.",
    image: "/images/protocol/cards/product-brahmi.webp",
    imageAlt: "Fresh Brahmi gotu kola leaves on dark stone",
  },
  {
    id: "ashwagandha",
    slug: "ashwagandha",
    name: "Ashwagandha",
    aliases: ["Ashwagandha"],
    partner: "banyan",
    partnerName: "Banyan Botanicals",
    productUrl:
      "https://us.fullscript.com/s/pjagtap/shop/product/U3ByZWU6OlByb2R1Y3QtNTY0OTE=",
    linkType: "fullscript",
    whoItFits: "A high-output or long work day that needs an earlier, steadier close.",
    image: "/images/protocol/cards/product-ashwagandha.webp",
    imageAlt: "Dried ashwagandha roots beside a bowl of pale powder on dark stone",
  },
  {
    id: "shilajit",
    slug: "shilajit-resin",
    name: "Shilajit resin",
    aliases: ["Shilajit resin", "Shilajit"],
    partner: "shilajit",
    partnerName: "Trace Minerals Research",
    productUrl:
      "https://us.fullscript.com/s/pjagtap/shop/product/U3ByZWU6OlByb2R1Y3QtMTEzMzc5",
    linkType: "fullscript",
    whoItFits: "A demanding or baseline routine that needs morning constitutional reserve.",
    image: "/images/protocol/cards/product-shilajit.webp",
    imageAlt: "Dark shilajit resin in a brass spoon beside a rough mineral stone",
  },
  {
    id: "chyawanprash",
    slug: "chyawanprash",
    name: "Amalaki / Chyawanprash",
    aliases: ["Amalaki / Chyawanprash"],
    partner: "banyan",
    partnerName: "Banyan Botanicals",
    productUrl: "https://www.banyanbotanicals.com/products/chyavanprash-7",
    linkType: "direct",
    whoItFits: "A morning rasayana for constitutional reserve across a steady or building week.",
    image: "/images/protocol/cards/product-chyawanprash.webp",
    imageAlt: "Fresh amalaki fruit beside a clay jar and a wooden spoon of chyawanprash",
  },
  {
    id: "triphala",
    slug: "triphala",
    name: "Triphala",
    aliases: ["Triphala"],
    partner: "banyan",
    partnerName: "Banyan Botanicals",
    productUrl:
      "https://us.fullscript.com/s/pjagtap/shop/product/U3ByZWU6OlByb2R1Y3QtNjc1NzQ=",
    linkType: "fullscript",
    whoItFits: "An evening close when the day needs a settled finish.",
    image: "/images/protocol/cards/product-triphala.webp",
    imageAlt: "Triphala fruits and a small pile of powder on dark stone",
  },
  {
    id: "tongue-cleaner",
    slug: "copper-tongue-scraper",
    name: "Copper tongue cleaner",
    aliases: ["Copper tongue cleaner", "Copper tongue scraper"],
    partner: "paavani",
    partnerName: "PAAVANI Ayurveda",
    productUrl: "https://paavaniayurveda.com/products/copper-tongue-cleaner",
    linkType: "direct",
    whoItFits: "A waking instrument for a clean start before water or food.",
    image: "/images/protocol/cards/product-copper-tongue-scraper.webp",
    imageAlt: "A copper tongue scraper resting on dark stone",
  },
  {
    id: "kansa-wand",
    slug: "kansa-wand",
    name: "Kansa wand",
    aliases: ["Kansa wand"],
    partner: "srisri",
    partnerName: "Sri Sri Tattva",
    productUrl: "https://www.srisritattva.com/products/kansa-massage-wand-by-shankara",
    linkType: "direct",
    whoItFits: "A night settling pass when the day has been noisy or unanchored.",
    image: "/images/protocol/cards/product-kansa-wand.webp",
    imageAlt: "A kansa massage wand with a wooden handle on dark stone",
  },
];

const byAlias = new Map(
  preparations.flatMap((item) => item.aliases.map((alias) => [alias, item])),
);

export function preparationForName(name: string) {
  return byAlias.get(name) ?? null;
}

export function preparationAnchorUrl(preparation: Preparation) {
  return `https://eternalorder.org/protocol#${preparation.slug}`;
}

/** Keep partner affiliate query params on direct links, then add protocol campaign params. */
export function trackedPreparationUrl(
  preparation: Preparation,
  protocolId: string,
) {
  if (partnerAccessPaused) return "";
  const product = new URL(preparation.productUrl);
  if (preparation.linkType === "direct") {
    const affiliate = new URL(partners[preparation.partner].href);
    affiliate.searchParams.forEach((value, key) => {
      if (!product.searchParams.has(key)) product.searchParams.set(key, value);
    });
  }
  return buildTrackedUrl(product.toString(), protocolId, preparation.id);
}
