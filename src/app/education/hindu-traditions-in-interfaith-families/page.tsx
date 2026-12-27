import Link from "next/link";
import { GuideFrame, GuideSection, FaqList } from "@/components/guides/GuideFrame";
import { GuideSignup } from "@/components/guides/GuideSignup";
import { ProductWaitlist } from "@/components/guides/ProductWaitlist";
import { RelatedGuides } from "@/components/guides/RelatedGuides";
import { WordsNote } from "@/components/guides/WordsNote";
import { JsonLd } from "@/components/seo/JsonLd";
import { VedicTerm } from "@/components/VedicTerm";
import { GUIDE_DATE } from "@/data/familyGuides";
import { faqJsonLd, guideArticleJsonLd, guideMetadata } from "@/lib/guide-seo";

const path = "/education/hindu-traditions-in-interfaith-families";
const title = "Hindu traditions in interfaith families";
const description =
  "A warm, practical guide for interfaith households, including Hindu and Christian families, on sharing festivals, honoring both traditions, and building a yearly family calendar.";
const image = "/images/cover-unity-essay.jpg";

export const metadata = guideMetadata({ title, description, path, image });

const faqs = [
  {
    question: "How do interfaith Hindu and Christian families raise children?",
    answer:
      "Name both calendars, keep a few shared meals, and let children see respect in daily life. A written yearly plan reduces last-minute tension.",
  },
  {
    question: "Do children have to choose one tradition?",
    answer:
      "Not in childhood. Many families teach both calendars as household knowledge and let older children ask deeper questions in time.",
  },
  {
    question: "How do we handle festivals that land on the same weekend?",
    answer:
      "Decide early. Split the day, keep one home rite and one public gathering, or trade emphasis by year. Write the plan down.",
  },
];

export default function InterfaithFamiliesPage() {
  return (
    <>
      <JsonLd
        data={guideArticleJsonLd({
          title,
          description,
          path,
          image,
          datePublished: GUIDE_DATE,
        })}
      />
      <JsonLd data={faqJsonLd(faqs)} />
      <GuideFrame
        kicker="Family guide"
        title={title}
        lede="Share festivals, honor both traditions, and build a yearly family calendar without turning the house into a debate."
        image={image}
        alt="Editorial still for the interfaith family guide"
      >
        <GuideSection title="Two calendars, one household">
          <p>
            Searches about interfaith marriage, Hindu and Christian parenting,
            and how to raise children with Hindu traditions usually come from
            love, not theory. The practical work is a shared year.{" "}
            <VedicTerm id="vasudhaiva-kutumbakam">Vasudhaiva Kutumbakam</VedicTerm>{" "}
            names the world as one family. Inside one house, that means
            difference held with care.
          </p>
          <p>
            Sanatan Dharma practice here is a way of life: a lamp, a story, a
            meal, a festival. Christian practice in many homes is also a calendar
            of meals, songs, and holy days. Children can learn both without being
            asked to rank them.
          </p>
        </GuideSection>

        <WordsNote />

        <section className="mt-14 grid gap-4 md:grid-cols-3">
          {[
            {
              title: "Share the festivals",
              body: "Let Diwali sit beside Christmas or Easter on the same fridge calendar. Explain each day in one sentence a child can repeat.",
            },
            {
              title: "Honor both without tension",
              body: "Agree on what is required, what is optional, and what is private. Write it down before the busy weeks arrive.",
            },
            {
              title: "Build a yearly calendar",
              body: "In January, mark the Hindu festivals, the other tradition's days, school breaks, and travel. Revisit the plan each season.",
            },
          ].map((card) => (
            <article
              key={card.title}
              className="rounded-[1.25rem] border border-ivory/10 bg-surface px-5 py-5"
            >
              <h2 className="font-display text-2xl tracking-tight text-ivory">
                {card.title}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-ivory-dim">
                {card.body}
              </p>
            </article>
          ))}
        </section>

        <GuideSection title="A shared yearly family calendar">
          <p>
            Start with the immovable days: school start, winter break, and the
            festivals each adult will not skip. Then add{" "}
            <VedicTerm id="diwali">Diwali</VedicTerm>,{" "}
            <VedicTerm id="holi">Holi</VedicTerm>, and one regional new year.
            If a Hindu date may shift, pencil it and confirm with a temple.
          </p>
          <p>
            Give children a job on both calendars. Lighting a{" "}
            <VedicTerm id="diya">diya</VedicTerm>, setting a table, or reading a
            short story makes the day theirs. For home practice by age, see the{" "}
            <Link href="/education/raising-hindu-children-in-america">
              raising children guide
            </Link>
            .
          </p>
        </GuideSection>

        <GuideSection title="Conversation rules that keep the peace">
          <ul>
            <li>Speak about your own practice first. Do not grade the other tradition.</li>
            <li>Let grandparents keep their forms. Offer a shorter home version if travel is hard.</li>
            <li>If a child asks which story is true, answer with honesty and patience, not a forced verdict.</li>
            <li>Keep one shared value visible: hospitality, truth-telling, and care for elders.</li>
          </ul>
        </GuideSection>

        <div className="mt-14 grid gap-6">
          <GuideSignup
            source="shared yearly family calendar template"
            heading="Shared yearly calendar template"
            lede="Leave an email to unlock a printable calendar template for interfaith households."
            success="The calendar template is unlocked."
            unlockKey="eo-interfaith-calendar"
            downloadHref="/downloads/shared-family-calendar.html"
            downloadLabel="Download the shared calendar"
          />
          <ProductWaitlist
            product="Interfaith Family Festival Workbook"
            heading="Interfaith Family Festival Workbook"
            lede="A paid digital workbook with conversation prompts, festival notes, and a fuller yearly planner. Join the waitlist for the upcoming file."
          />
        </div>

        <FaqList items={faqs} />
        <RelatedGuides current={path} />
      </GuideFrame>
    </>
  );
}
