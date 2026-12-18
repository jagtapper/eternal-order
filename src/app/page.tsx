import { Closing } from "@/components/home/Closing";
import { EditorialDesks } from "@/components/home/EditorialDesks";
import { EducationGrid } from "@/components/home/EducationGrid";
import { FlagshipHero } from "@/components/home/FlagshipHero";
import { FourVarnas } from "@/components/home/FourVarnas";
import { IdeasIndex } from "@/components/home/IdeasIndex";
import { Yugas } from "@/components/home/Yugas";
import { getAllArticles, getFeatured } from "@/lib/content";
import { getFrontierCards } from "@/lib/frontier";
import { getNowNotes, getSpotlights } from "@/lib/now";

export const dynamic = "force-dynamic";

export default function Home() {
  const featured = getFeatured();
  const articles = getAllArticles();
  const newest = articles.find((item) => item.kind !== "now") ?? featured;
  const notes = getNowNotes();
  const spotlights = getSpotlights();
  const frontier = getFrontierCards();

  return (
    <>
      <EditorialDesks
        notes={notes}
        spotlights={spotlights}
        frontier={frontier}
      />
      <FlagshipHero />
      {newest ? <EducationGrid newest={newest} /> : null}
      <FourVarnas />
      <Yugas />
      <IdeasIndex featured={featured} />
      <Closing />
    </>
  );
}
