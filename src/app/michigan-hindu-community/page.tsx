import Link from "next/link";
import { GuideFrame, GuideSection, FaqList } from "@/components/guides/GuideFrame";
import { GuideSignup } from "@/components/guides/GuideSignup";
import { MichiganInquiry } from "@/components/guides/MichiganInquiry";
import { RelatedGuides } from "@/components/guides/RelatedGuides";
import { WordsNote } from "@/components/guides/WordsNote";
import { JsonLd } from "@/components/seo/JsonLd";
import { VedicTerm } from "@/components/VedicTerm";
import { festivals2027 } from "@/data/familyGuides";
import { michiganListings } from "@/data/michiganDirectory";
import { faqJsonLd, guideMetadata, itemListJsonLd } from "@/lib/guide-seo";

const path = "/michigan-hindu-community";
const title = "Hindu organizations in Michigan and Metro Detroit";
const description =
  "A Metro Detroit and Michigan directory of Hindu temples, community organizations, seva opportunities, and a seasonal festival calendar. Confirm schedules on each organization's site.";
const image = "/images/now-troy-bharatiya-birmingham-next-sacred-spaces.jpg";

export const metadata = guideMetadata({ title, description, path, image });

const faqs = [
  {
    question: "Where can I find Hindu organizations in Michigan?",
    answer:
      "Start with established Metro Detroit temples and mandals, then check Michigan Now for current civic notes. Confirm every schedule on the organization's own site.",
  },
  {
    question: "Is this a complete list of every Michigan temple?",
    answer:
      "No. This page lists verified institutions already covered by Eternal Order or well-known Metro Detroit centers whose public details were checked. Other communities exist across the state.",
  },
  {
    question: "How do I get involved?",
    answer:
      "Visit a mandir, join a mandal event, or ask about seva. Use the listing inquiry form if a verified group is missing.",
  },
];

const groups = [
  { kind: "temple" as const, label: "Temples" },
  { kind: "organization" as const, label: "Community organizations" },
  { kind: "civic" as const, label: "Civic and public programs" },
  { kind: "seva" as const, label: "Seva" },
];

export default function MichiganHinduCommunityPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd
        data={itemListJsonLd({
          name: title,
          path,
          items: michiganListings.map((item) => ({
            name: item.name,
            url: item.href,
          })),
        })}
      />
      <GuideFrame
        kicker="Michigan"
        title={title}
        lede="A local directory and seasonal calendar for Metro Detroit and Michigan: temples, mandals, civic festivals, and seva. Confirm every schedule on the organization's own site."
        image={image}
        alt="Exterior of Bharatiya Temple in Troy, Michigan"
        parentHref="/now"
        parentLabel="Michigan Now"
      >
        <GuideSection title="A public map, not a membership roll">
          <p>
            People searching for Hindu organizations in Michigan or Metro
            Detroit usually want a practical next step: a{" "}
            <VedicTerm id="mandir">mandir</VedicTerm>, a festival night, or a
            place to offer <VedicTerm id="seva">seva</VedicTerm>. Eternal Order
            already covers Michigan civic life on{" "}
            <Link href="/now">Michigan Now</Link>. This page gathers verified
            institutions into one directory.
          </p>
          <p>
            Addresses and websites below come from organization sites or from
            Eternal Order reporting. Hours and festival dates change. Confirm
            the current schedule on the organization&apos;s own site before you
            go.
          </p>
        </GuideSection>

        <WordsNote variant="compact" />

        {groups.map((group) => (
          <section key={group.kind} className="mt-12">
            <h2 className="font-display text-3xl tracking-[-0.03em] text-ivory">
              {group.label}
            </h2>
            <ul className="mt-5 grid gap-4 md:grid-cols-2">
              {michiganListings
                .filter((item) => item.kind === group.kind)
                .map((item) => (
                  <li
                    key={item.name}
                    className="rounded-[1.25rem] border border-ivory/10 bg-surface px-5 py-5"
                  >
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold">
                      {item.city}
                    </p>
                    <h3 className="mt-2 font-display text-2xl tracking-tight text-ivory">
                      {item.name}
                    </h3>
                    {item.address ? (
                      <p className="mt-2 text-sm text-ivory-dim">{item.address}</p>
                    ) : null}
                    <p className="mt-3 text-[15px] leading-relaxed text-ivory-dim">
                      {item.summary}
                    </p>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-block text-[13px] tracking-[0.04em] text-gold"
                    >
                      Visit the official site
                    </a>
                  </li>
                ))}
            </ul>
          </section>
        ))}

        <section className="mt-14">
          <h2 className="font-display text-3xl tracking-[-0.03em] text-ivory">
            Seasonal festival calendar, 2027 US dates
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ivory-dim">
            Planning dates for Michigan households. Local temples may announce a
            weekend gathering even when the tithi falls on a weekday. Confirm
            each date on the temple or mandal site.
          </p>
          <ul className="mt-6 grid gap-3 md:grid-cols-2">
            {festivals2027.map((festival) => (
              <li
                key={festival.id}
                className="rounded-[1.25rem] border border-ivory/10 bg-surface px-5 py-4"
              >
                <p className="font-display text-xl text-ivory">{festival.name}</p>
                <p className="mt-1 text-sm text-gold">{festival.usDate}</p>
                <p className="mt-1 text-sm text-ivory-dim">{festival.note}</p>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-14 grid gap-6">
          <GuideSignup
            source="Michigan Hindu community updates"
            heading="Michigan email updates"
            lede="Leave an email for local Michigan notes: festivals, civic programs, and community listings. No membership."
            buttonLabel="Get Michigan updates"
            success="You are on the Michigan updates list."
          />
          <MichiganInquiry />
        </div>

        <FaqList items={faqs} />
        <RelatedGuides current={path} />
      </GuideFrame>
    </>
  );
}
