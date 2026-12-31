import { ogImageContentType, ogImageSize, renderOgCard } from "@/lib/ogCard";

export const size = ogImageSize;
export const contentType = ogImageContentType;
export const alt = "Hindu traditions in interfaith families";

export default async function Image() {
  return renderOgCard({
    headline: "Hindu traditions in interfaith families",
    section: "Education",
  });
}
