import { singularityEssay } from "@/data/singularityEssay";
import { ogImageContentType, ogImageSize, renderOgCard } from "@/lib/ogCard";

export const size = ogImageSize;
export const contentType = ogImageContentType;
export const alt = singularityEssay.title;

export default async function Image() {
  return renderOgCard({
    headline: singularityEssay.title,
    section: "Education",
  });
}
