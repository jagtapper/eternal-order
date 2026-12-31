import { ogImageContentType, ogImageSize, renderOgCard } from "@/lib/ogCard";

export const size = ogImageSize;
export const contentType = ogImageContentType;
export const alt = "How to request Diwali day off work";

export default async function Image() {
  return renderOgCard({
    headline: "How to request Diwali day off work",
    section: "Education",
  });
}
