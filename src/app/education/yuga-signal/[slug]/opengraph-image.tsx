import { renderYugaSignalOgImage } from "@/lib/articleOgImage";
import { ogImageContentType, ogImageSize } from "@/lib/ogCard";

export const size = ogImageSize;
export const contentType = ogImageContentType;
export const alt = "Eternal Order Yuga Signal";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return renderYugaSignalOgImage(slug);
}
