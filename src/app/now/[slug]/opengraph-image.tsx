import { renderArticleOgImage } from "@/lib/articleOgImage";
import { ogImageContentType, ogImageSize } from "@/lib/ogCard";

export const size = ogImageSize;
export const contentType = ogImageContentType;
export const alt = "Eternal Order Michigan Now";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return renderArticleOgImage("now", slug);
}
