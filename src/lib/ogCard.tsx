import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { Mark } from "@/components/brand/Mark";
import { fitOgHeadline } from "@/lib/ogHeadline";
import { site } from "@/lib/site";

export const ogImageSize = { width: 1200, height: 630 };
export const ogImageContentType = "image/png";

const COPPER = "#d98b45";
const INK = "#0d0b0a";
const IVORY = "#f5ece0";

export async function renderOgCard({
  headline = site.tagline,
  section,
}: {
  headline?: string;
  section?: string;
} = {}) {
  const [display, mono] = await Promise.all([
    readFile(join(process.cwd(), "src/app/fonts/InknutAntiqua-Regular.ttf")),
    readFile(join(process.cwd(), "src/app/fonts/GeistMono-Regular.ttf")),
  ]);
  const fitted = fitOgHeadline(headline);
  const isDefault = fitted.text === site.tagline && !section;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: INK,
          padding: 72,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 28,
          }}
        >
          <Mark size={112} color={COPPER} className="" />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                fontFamily: "Inknut Antiqua",
                fontSize: 64,
                lineHeight: 1,
                color: IVORY,
                display: "flex",
              }}
            >
              {site.shortName}
            </div>
            <div
              style={{
                marginTop: 14,
                fontFamily: "Geist Mono",
                fontSize: 22,
                letterSpacing: 6,
                textTransform: "uppercase",
                color: COPPER,
                display: "flex",
              }}
            >
              {site.subtitle}
            </div>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            maxWidth: 1056,
          }}
        >
          {section ? (
            <div
              style={{
                marginBottom: 18,
                fontFamily: "Geist Mono",
                fontSize: 20,
                letterSpacing: 5,
                textTransform: "uppercase",
                color: COPPER,
                display: "flex",
              }}
            >
              {section}
            </div>
          ) : null}
          <div
            style={{
              fontFamily: "Inknut Antiqua",
              fontSize: isDefault ? 64 : fitted.fontSize,
              lineHeight: 1.08,
              color: IVORY,
              display: "flex",
            }}
          >
            {fitted.text}
          </div>
        </div>
      </div>
    ),
    {
      ...ogImageSize,
      fonts: [
        {
          name: "Inknut Antiqua",
          data: display,
          style: "normal",
          weight: 400,
        },
        {
          name: "Geist Mono",
          data: mono,
          style: "normal",
          weight: 400,
        },
      ],
    },
  );
}
