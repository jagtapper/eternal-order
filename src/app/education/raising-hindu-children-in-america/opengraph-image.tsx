import { ogImageContentType, ogImageSize, renderOgCard } from "@/lib/ogCard";

export const size = ogImageSize;
export const contentType = ogImageContentType;
export const alt = "How to raise Hindu children in America";

export default async function Image() {
  return renderOgCard({
    headline: "How to raise Hindu children in America",
    section: "Education",
  });
}
