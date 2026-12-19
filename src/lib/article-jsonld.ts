import type { Article } from "@/lib/content";
import type { FrontierCard } from "@/lib/frontier";
import { absoluteUrl, canonicalSiteUrl } from "@/lib/canonical";
import { kindMeta } from "@/lib/site";

function publisher() {
  const url = canonicalSiteUrl();
  return {
    "@type": "Organization",
    name: "Eternal Order",
    alternateName: "Sanatan Dharma International Order",
    url,
    logo: absoluteUrl("/brand/eo-appicon.svg"),
  };
}

export function articleJsonLd(article: Article) {
  const path = `${kindMeta[article.kind].href}/${article.slug}`;
  const url = absoluteUrl(path);

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    image: absoluteUrl(article.cover),
    url,
    mainEntityOfPage: url,
    author: publisher(),
    publisher: publisher(),
  };
}

export function frontierArticleJsonLd(card: FrontierCard) {
  const url = absoluteUrl(`/education/yuga-signal/${card.slug}`);

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: card.title,
    description: card.description,
    datePublished: card.date,
    image: card.cover ? absoluteUrl(card.cover) : undefined,
    url,
    mainEntityOfPage: url,
    author: publisher(),
    publisher: publisher(),
    citation: card.sourceUrl || undefined,
  };
}

export function siteJsonLd() {
  const url = canonicalSiteUrl();
  const organizationId = `${url}/#organization`;
  const websiteId = `${url}/#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: "Eternal Order",
        alternateName: ["Sanatan Dharma International Order", "SDIO"],
        url,
        logo: absoluteUrl("/brand/eo-appicon.svg"),
        description:
          "Eternal Order is the public journal of Sanatan Dharma International Order. Sanatan Dharma is treated as philosophies and an eternal order of principles: a way of life, not a religion.",
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: "Eternal Order",
        alternateName: "Sanatan Dharma International Order",
        url,
        description:
          "Sanatan Dharma as philosophies and an eternal order of principles. Yuga Signal, Sanatan Spotlight, and Michigan Now.",
        publisher: { "@id": organizationId },
        inLanguage: "en",
      },
    ],
  };
}
