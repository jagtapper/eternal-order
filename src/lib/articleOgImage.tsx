import { getArticle } from "@/lib/content";
import { getFrontierCard } from "@/lib/frontier";
import { renderOgCard } from "@/lib/ogCard";
import { site, type Kind } from "@/lib/site";

const sectionByKind: Record<Kind, string> = {
  now: "Michigan Now",
  education: "Education",
  video: "Shorts",
  digest: "Digests",
  idea: "Ideas",
};

export async function renderArticleOgImage(kind: Kind, slug: string) {
  const article = await getArticle(kind, slug);
  return renderOgCard({
    headline: article?.title ?? site.tagline,
    section: article ? sectionByKind[kind] : undefined,
  });
}

export async function renderYugaSignalOgImage(slug: string) {
  const card = await getFrontierCard(slug);
  return renderOgCard({
    headline: card?.title ?? site.tagline,
    section: card ? "Yuga Signal" : undefined,
  });
}
