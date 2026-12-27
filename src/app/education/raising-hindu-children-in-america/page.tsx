import Link from "next/link";
import { GuideFrame, GuideSection, FaqList } from "@/components/guides/GuideFrame";
import { GuideSignup } from "@/components/guides/GuideSignup";
import { ProductWaitlist } from "@/components/guides/ProductWaitlist";
import { RelatedGuides } from "@/components/guides/RelatedGuides";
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

const path = "/education/raising-hindu-children-in-america";
const title = "How to raise Hindu children in America";
const description =
  "A practical home guide for US parents who want to teach Hinduism at home: age-by-age stories, festivals, and daily rhythms rooted in lived Dharma.";
const image = "/images/cover-dharma-lived.jpg";

export const metadata = guideMetadata({ title, description, path, image });

const faqs = [
  {
    question: "How do I raise Hindu children in America without turning home into a classroom?",
    answer:
      "Keep a few repeating rhythms: a story at night, a festival on the calendar, and one daily act of care. Children learn a way of life by walking it with you.",
  },
  {
    question: "How can I teach Hinduism at home if I am not a scholar?",
    answer:
      "Start with what you already do. Light a lamp, share a meal, tell a short epic scene, and name the Sanatan Dharma principle in plain English. Depth can grow with the child.",
  },
  {
    question: "What if my child asks why classmates do not keep these festivals?",
    answer:
      "Treat difference as ordinary. Other homes keep other calendars. Your job is to make your own calendar clear, warm, and livable.",
  },
];

const steps = [
  {
    name: "Name the yearly festivals",
    text: "Put Diwali, Holi, and one family festival on a shared calendar so children can see the year.",
  },
  {
    name: "Match practice to age",
    text: "Use stories and sensory rites in early childhood, then add questions and responsibility as children grow.",
  },
  {
    name: "Keep a daily rhythm",
    text: "Choose one small daily act, such as a lamp, a thank-you, or a short reading, and keep it light.",
  },
];

export default function RaisingHinduChildrenPage() {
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
          name: "How to teach Hinduism at home in America",
          description,
          path,
          steps,
        })}
      />
      <GuideFrame
        kicker="Home guide"
        title={title}
        lede="Teach Hinduism at home as a lived way of life: stories, festivals, and daily rhythms a US household can actually keep."
        image={image}
        alt="A household still for the home guide on raising children"
      >
        <GuideSection title="A way of life, walked at home">
          <p>
            Many US parents search for how to raise Hindu children in America
            because school, sports, and a thin weekend leave little room for a
            second culture. The useful answer is smaller than a curriculum.{" "}
            <VedicTerm id="sanatan-dharma">Sanatan Dharma</VedicTerm> is an
            eternal order of principles: how a household tells the truth, keeps
            a festival, and trains Attention. Children inherit that order by
            seeing it, not by memorizing a label.
          </p>
          <p>
            This page is a home guide. It is not a conversion plan, and it is
            not a contest with anyone else&apos;s calendar. If you want a
            classroom note, use the{" "}
            <Link href="/education/share-hinduism-with-your-childs-school">
              parent-to-teacher letter
            </Link>
            . If two traditions share the house, use the{" "}
            <Link href="/education/hindu-traditions-in-interfaith-families">
              interfaith family guide
            </Link>
            .
          </p>
        </GuideSection>

        <WordsNote />

        <section className="mt-14 grid gap-4 md:grid-cols-2">
          {[
            {
              age: "Early childhood",
              body: "Ages 0 to 5 learn through senses. Light a diya, share prasad, sing one short song, and tell a two-minute scene from the Ramayana. Keep the rite brief and joyful.",
            },
            {
              age: "Elementary",
              body: "Ages 6 to 10 can hold a festival story and a simple duty. Let them draw rangoli, set the table, and retell why Holi or Diwali matters in one sentence.",
            },
            {
              age: "Middle school",
              body: "Ages 11 to 13 start asking harder questions. Read a Gita verse together, talk about fairness at school, and let them help plan a festival rather than only attend it.",
            },
            {
              age: "High school",
              body: "Ages 14 to 18 need room to argue and choose. Offer texts, seva, and honest conversation. A teenager who can explain Dharma in their own words is already teaching it at home.",
            },
          ].map((card) => (
            <article
              key={card.age}
              className="rounded-[1.25rem] border border-ivory/10 bg-surface px-5 py-5"
            >
              <h2 className="font-display text-2xl tracking-tight text-ivory">
                {card.age}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-ivory-dim">
                {card.body}
              </p>
            </article>
          ))}
        </section>

        <GuideSection title="Stories, festivals, and daily rhythm">
          <p>
            Stories carry the map. The <VedicTerm id="ramayana">Ramayana</VedicTerm>{" "}
            is a book about keeping a vow. The{" "}
            <VedicTerm id="mahabharata">Mahabharata</VedicTerm> is a book about
            duty when every clean option is gone. You do not need the whole epic
            in one night. One scene, one question, then stop.
          </p>
          <p>
            Festivals make the year visible. Put{" "}
            <VedicTerm id="diwali">Diwali</VedicTerm>,{" "}
            <VedicTerm id="holi">Holi</VedicTerm>,{" "}
            <VedicTerm id="navratri">Navratri</VedicTerm>, and one regional new
            year on the fridge. Children remember a calendar they can see.
          </p>
          <p>
            Daily rhythm is <VedicTerm id="dinacharya">Dinacharya</VedicTerm> in
            ordinary clothes: wake, eat, work, thank, rest. A lamp at dusk, a
            shared meal, or a one-line gratitude is enough. The point is
            repetition, not performance.
          </p>
        </GuideSection>

        <GuideSection title="A simple weekly pattern">
          <ul>
            <li>One story night, even if it is only ten minutes.</li>
            <li>One festival prep task the child can own.</li>
            <li>One act of <VedicTerm id="seva">seva</VedicTerm> a month, such as cooking for a neighbor or helping at a temple meal.</li>
            <li>One honest answer when a child asks why your home does this.</li>
          </ul>
        </GuideSection>

        <div className="mt-14 grid gap-6">
          <GuideSignup
            source="family festival calendar"
            heading="Free family festival calendar"
            lede="Leave an email and unlock a printable yearly calendar for US households. Dates can shift by a day, so confirm with your temple."
            success="The calendar is unlocked. Print it or save it as a PDF."
            unlockKey="eo-family-calendar"
            downloadHref="/downloads/family-festival-calendar.html"
            downloadLabel="Download the family calendar"
          />
          <ProductWaitlist
            product="Sanatan Dharma Starter Guide"
            heading="Sanatan Dharma Starter Guide"
            lede="A paid digital guide for parents who want a fuller home sequence: stories, festival notes, and conversation prompts. Join the waitlist for the upcoming file."
          />
        </div>

        <FaqList items={faqs} />
        <RelatedGuides current={path} />
      </GuideFrame>
    </>
  );
}
