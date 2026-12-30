import { Closing } from "@/components/home/Closing";
import { DharmaAspects } from "@/components/home/DharmaAspects";
import { DigitalElements } from "@/components/home/DigitalElements";
import { Epics } from "@/components/home/Epics";
import { FeaturedFilm } from "@/components/home/FeaturedFilm";
import { FourVarnas } from "@/components/home/FourVarnas";
import { Hero } from "@/components/home/Hero";
import { InnerInstrument } from "@/components/home/InnerInstrument";
import { UnityLesson } from "@/components/home/UnityLesson";
import { VesselCue } from "@/components/home/VesselCue";
import { Yugas } from "@/components/home/Yugas";
import { getAllArticles, getFeatured } from "@/lib/content";
import { getFrontierCards } from "@/lib/frontier";
import { metadataBaseFromRequest } from "@/lib/metadataBase";
import { getNowNotes, getSpotlights } from "@/lib/now";
import type { Metadata } from "next";
import { headers } from "next/headers";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const headerList = await headers();
  const origin = metadataBaseFromRequest(
    headerList.get("x-forwarded-host") ?? headerList.get("host"),
    headerList.get("x-forwarded-proto"),
  );
  const image = `${origin}/opengraph-image`;
  return {
    metadataBase: new URL(origin),
    openGraph: {
      images: [{ url: image, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      images: [image],
    },
  };
}

export default function Home() {
  const featured = getFeatured();
  const articles = getAllArticles();
  const newest = articles.find((item) => item.kind !== "now") ?? featured;
  const notes = getNowNotes();
  const spotlights = getSpotlights();
  const frontier = getFrontierCards();

  return (
    <>
      <Hero
        newest={newest!}
        notes={notes}
        spotlights={spotlights}
        frontier={frontier}
      />
      <VesselCue />
      <FourVarnas />
      <DharmaAspects />
      <Yugas />
      <Epics />
      <UnityLesson />
      <DigitalElements />
      <FeaturedFilm piece={featured} />
      <InnerInstrument />
      <Closing />
    </>
  );
}
