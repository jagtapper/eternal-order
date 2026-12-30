import { ogImageContentType, ogImageSize, renderOgCard } from "@/lib/ogCard";

export const size = ogImageSize;
export const contentType = ogImageContentType;
export const alt = "How to explain Hinduism to my child's teacher";

export default async function Image() {
  return renderOgCard({
    headline: "How to explain Hinduism to my child's teacher",
    section: "Education",
  });
}
