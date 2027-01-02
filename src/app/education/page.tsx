import { IndexFrame } from "@/components/content/IndexFrame";
import { YugaSignalBlock } from "@/components/content/YugaSignal";
import { FamilyGuideCards } from "@/components/guides/RelatedGuides";
import { WordsNote } from "@/components/guides/WordsNote";
import { singularityEssay } from "@/data/singularityEssay";
import { getAll } from "@/lib/content";
import { getFrontierCards } from "@/lib/frontier";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Education",
  description:
    "The inner instrument, the four yugas, the four aims, the caste system, pancha mahabhuta and panchamrita, the epics.",
};

export default function EducationPage() {
  return (
    <>
      <IndexFrame
        title="Education"
        lede="A way of life, walked in pieces: how the mind is built, four ages, four aims, how a society divided its labor, two rows of fives, then the stories."
        pieces={[singularityEssay, ...getAll("education")]}
      />
      <div className="px-5 pb-8 md:px-8">
        <div className="mx-auto max-w-[1180px]">
          <WordsNote variant="compact" />
          <FamilyGuideCards />
        </div>
      </div>
      {/* Yuga Signal frontier block */}
      <YugaSignalBlock cards={getFrontierCards()} />
    </>
  );
}
