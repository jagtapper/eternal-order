import { ImageResponse } from "next/og";
import { BRAND_MARK_GOLD, BRAND_MARK_INK } from "@/lib/brandMark";
import { site } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = site.tagline;

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          background: BRAND_MARK_INK,
          padding: 72,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 64,
            left: 72,
            width: 120,
            height: 120,
            borderRadius: 28,
            background: BRAND_MARK_INK,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 84,
              height: 84,
              borderRadius: 999,
              border: `8px solid ${BRAND_MARK_GOLD}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: 22,
                height: 22,
                borderRadius: 999,
                background: BRAND_MARK_GOLD,
                display: "flex",
              }}
            />
          </div>
        </div>
        <div
          style={{
            fontSize: 20,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: BRAND_MARK_GOLD,
            display: "flex",
          }}
        >
          Eternal Order | Sanatan Dharma
        </div>
        <div
          style={{
            marginTop: 24,
            fontSize: 68,
            lineHeight: 1.05,
            color: "#f5ece0",
            maxWidth: 940,
            display: "flex",
          }}
        >
          A Way of Life, not a Religion.
        </div>
      </div>
    ),
    size,
  );
}
