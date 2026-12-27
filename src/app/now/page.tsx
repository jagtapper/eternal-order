import Link from "next/link";
import { IndexFrame } from "@/components/content/IndexFrame";
import { getAll } from "@/lib/content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Michigan now",
  description:
    "What is live for Sanatanis in Michigan this week. Short notes, not a membership feed.",
};

export default function NowPage() {
  return (
    <>
      <div className="px-5 pt-32 md:px-8 md:pt-36">
        <div className="mx-auto max-w-[1180px] rounded-[1.25rem] border border-ivory/10 bg-surface px-5 py-5">
          <p className="text-[15px] leading-relaxed text-ivory-dim">
            Looking for temples, mandals, and seva in Metro Detroit? Open the{" "}
            <Link href="/michigan-hindu-community" className="text-gold">
              Michigan Hindu community directory
            </Link>
            .
          </p>
        </div>
      </div>
      <IndexFrame
        title="Michigan now"
        lede="What is live for Sanatanis in Michigan this week. A private chat is not the same as a public constituency."
        pieces={getAll("now")}
        flushTop
      />
    </>
  );
}
