import { site } from "@/lib/site";
import {
  ogImageContentType,
  ogImageSize,
  renderOgCard,
} from "@/lib/ogCard";

export const size = ogImageSize;
export const contentType = ogImageContentType;
export const alt = site.tagline;

export default async function OpenGraphImage() {
  return renderOgCard();
}
