import Link from "next/link";
import { GuideFrame, GuideSection, FaqList } from "@/components/guides/GuideFrame";
import { GuideSignup } from "@/components/guides/GuideSignup";
import { ProductWaitlist } from "@/components/guides/ProductWaitlist";
import { RelatedGuides } from "@/components/guides/RelatedGuides";
import { TeacherLetter } from "@/components/guides/TeacherLetter";
import { WordsNote } from "@/components/guides/WordsNote";
import { JsonLd } from "@/components/seo/JsonLd";
import { VedicTerm } from "@/components/VedicTerm";
import { GUIDE_DATE } from "@/data/familyGuides";
import {
  faqJsonLd,
  guideArticleJsonLd,
  guideMetadata,
  howToJsonLd,
} from "@/lib/guide-seo";

const path = "/education/share-hinduism-with-your-childs-school";
const title = "How to explain Hinduism to my child's teacher";
const description =
  "A ready-to-share US parent-to-teacher letter and classroom handouts for Diwali, Holi, and Navratri, written so a school can welcome a child's home festival.";
const image = "/images/now-troy-pl-diwali-lights-sparkles.jpg";

export const metadata = guideMetadata({ title, description, path, image });

const faqs = [
  {
    question: "How do I explain Hinduism to my child's teacher?",
    answer:
      "Send a short, positive note. Name the festival, say that the family practices Sanatan Dharma, and offer a one-page handout. Keep the tone practical and classroom-friendly.",
  },
  {
    question: "Should I ask the class to celebrate the festival?",
    answer:
      "Offer information, not a requirement. A teacher can mention a festival, read a short note, or invite a parent share. The child should never be put on the spot.",
  },
  {
    question: "What if the textbook has an error?",
    answer:
      "Write privately first. Quote the line, offer a clearer sentence, and keep the note collaborative. The goal is a better classroom, not a public fight.",
  },
];

export default function ShareHinduismSchoolPage() {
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
      <JsonLd
        data={howToJsonLd({
          name: "How to share Hinduism with your child's school",
          description,
          path,
          steps: [
            {
              name: "Fill the parent-to-teacher letter",
              text: "Add the child's name, grade, teacher, and festival, then copy or print the note.",
            },
            {
              name: "Attach a festival handout",
              text: "Share the Diwali, Holi, or Navratri handout if the teacher wants a classroom page.",
            },
            {
              name: "Follow up kindly",
              text: "Thank the teacher and offer to answer a question after school.",
            },
          ],
        })}
      />
      <GuideFrame
        kicker="School guide"
        title={title}
        lede="A positive US parent-to-teacher letter, plus classroom handouts for Diwali, Holi, and Navratri."
        image={image}
        alt="Library table with books and lamps, used for the school guide"
      >
        <GuideSection title="A note a teacher can actually use">
          <p>
            US parents often search for how to explain Hinduism to a
            child&apos;s teacher because the school year and the festival year
            do not share a calendar. A short letter works better than a long
            essay. Say who the child is, what the festival is, and what you are
            offering. Keep <VedicTerm id="sanatan-dharma">Sanatan Dharma</VedicTerm>{" "}
            framed as a home way of life: lamps, stories, food, and respect.
          </p>
          <p>
            The letter below is interactive. Fill the fields, copy the text, or
            print it. If you also need a day off, use the{" "}
            <Link href="/education/hindu-festivals-time-off-work">
              workplace and school accommodation letter
            </Link>
            .
          </p>
        </GuideSection>

        <WordsNote />

        <TeacherLetter />

        <section className="mt-14 grid gap-4 md:grid-cols-3">
          {[
            {
              name: "Diwali",
              body: "Diwali is the festival of lights. Families light diyas, share sweets, and welcome a clearer season. A classroom can talk about light, kindness, and new beginnings.",
            },
            {
              name: "Holi",
              body: "Holi is the spring festival of color. Many families mark the night before with a small fire story, then play with color. A classroom can talk about forgiveness and joy.",
            },
            {
              name: "Navratri",
              body: "Navratri is nine nights honoring the divine feminine. Some families dance, some fast, some keep a quiet lamp. A classroom can talk about courage and care.",
            },
          ].map((card) => (
            <article
              key={card.name}
              className="rounded-[1.25rem] border border-ivory/10 bg-surface px-5 py-5"
            >
              <h2 className="font-display text-2xl tracking-tight text-ivory">
                <VedicTerm
                  id={
                    card.name === "Diwali"
                      ? "diwali"
                      : card.name === "Holi"
                        ? "holi"
                        : "navratri"
                  }
                >
                  {card.name}
                </VedicTerm>
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-ivory-dim">
                {card.body}
              </p>
            </article>
          ))}
        </section>

        <GuideSection title="What to tell a classroom">
          <ul>
            <li>Hindu festivals follow a lunar calendar, so the US date can move each year.</li>
            <li>Practices vary by family and region. There is no single costume or menu.</li>
            <li>
              A <VedicTerm id="namaste">Namaste</VedicTerm> greeting is a sign of
              respect, not a required classroom ritual.
            </li>
            <li>Children should be invited to share, never required to perform.</li>
          </ul>
        </GuideSection>

        <div className="mt-14 grid gap-6">
          <GuideSignup
            source="parent-to-teacher letter and handouts"
            heading="Free letter and festival handouts"
            lede="Leave an email to unlock a printable pack with the parent-to-teacher letter and the Diwali, Holi, and Navratri handouts."
            success="The printable pack is unlocked."
            unlockKey="eo-teacher-pack"
            downloadHref="/downloads/teacher-letter-handouts.html"
            downloadLabel="Download the letter and handouts"
          />
          <ProductWaitlist
            product="Classroom and Family Printable Pack"
            heading="Classroom and Family Printable Pack"
            lede="A paid digital pack with extra classroom pages, coloring sheets, and family conversation cards. Join the waitlist for the upcoming file."
          />
        </div>

        <FaqList items={faqs} />
        <RelatedGuides current={path} />
      </GuideFrame>
    </>
  );
}
