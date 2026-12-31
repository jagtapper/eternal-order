import { ogImageContentType, ogImageSize, renderOgCard } from "@/lib/ogCard";

export const size = ogImageSize;
export const contentType = ogImageContentType;
export const alt = "Hindu organizations in Michigan and Metro Detroit";

export default async function Image() {
  return renderOgCard({
    headline: "Hindu organizations in Michigan and Metro Detroit",
    section: "Michigan Now",
  });
}
