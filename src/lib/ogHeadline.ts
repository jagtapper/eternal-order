import { site } from "@/lib/site";

export function fitOgHeadline(raw: string) {
  const text = raw.replace(/\u2014/g, ",").replace(/\s+/g, " ").trim();
  if (!text) {
    return { text: site.tagline, fontSize: 64 };
  }
  if (text.length > 132) {
    const clipped = text.slice(0, 129).replace(/\s+\S*$/, "");
    return { text: `${clipped}...`, fontSize: 40 };
  }
  if (text.length > 90) return { text, fontSize: 44 };
  if (text.length > 60) return { text, fontSize: 52 };
  return { text, fontSize: 60 };
}
