import { AccommodationLetter } from "@/components/guides/AccommodationLetter";
import { GuideFrame, GuideSection, FaqList } from "@/components/guides/GuideFrame";
import { GuideSignup } from "@/components/guides/GuideSignup";
import { ProductWaitlist } from "@/components/guides/ProductWaitlist";
import { RelatedGuides } from "@/components/guides/RelatedGuides";
import { WordsNote } from "@/components/guides/WordsNote";
import { JsonLd } from "@/components/seo/JsonLd";
import { VedicTerm } from "@/components/VedicTerm";
import { GUIDE_DATE, festivals2027 } from "@/data/familyGuides";
import {
  faqJsonLd,
  guideArticleJsonLd,
  guideMetadata,
  howToJsonLd,
} from "@/lib/guide-seo";

const path = "/education/hindu-festivals-time-off-work";
const title = "How to request Diwali day off work";
const description =
  "A US workplace and school accommodation letter generator for Diwali, Holi, Navratri, and other Hindu festivals, with polite request language you can copy or print.";
const image = "/images/now-mi-senate-sb17-diwali-holiday.jpg";

export const metadata = guideMetadata({ title, description, path, image });

const faqs = [
  {
    question: "How do I request Diwali day off work?",
    answer:
      "Ask early, name the festival and date, offer coverage, and keep the note short. Use the generator on this page to draft a workplace letter.",
  },
  {
    question: "Is this legal advice?",
    answer:
      "No. This page offers a polite request letter. Workplace and school policies differ. Check your handbook or ask HR or the school office.",
  },
  {
    question: "Why can a US festival date differ from India?",
    answer:
      "Festivals follow a tithi, a lunar day. Because US clocks sit many hours behind India, the local date can fall one day earlier. Confirm with your temple.",
  },
];

export default function FestivalsTimeOffPage() {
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
          name: "How to request a Hindu festival day off in the US",
          description,
          path,
          steps: [
            {
              name: "Choose workplace or school",
              text: "Pick the audience so the letter uses the right recipient and coverage language.",
            },
            {
              name: "Select festivals and dates",
              text: "Choose Diwali or other festivals and add the dates you need.",
            },
            {
              name: "Copy or print the letter",
              text: "Send the note early and offer a coverage plan.",
            },
          ],
        })}
      />
      <GuideFrame
        kicker="Work and school"
        title={title}
        lede="Draft a clear US accommodation letter for Diwali and other Hindu festivals, for a manager or a school office."
        image={image}
        alt="Michigan Senate chamber, used for the time-off guide"
      >
        <GuideSection title="Ask early, keep it clear">
          <p>
            Searching for how to request Diwali day off work usually means you
            need a letter, not a lecture. US workplaces and schools respond
            better to a short note: the festival, the date, and how the work
            will be covered.{" "}
            <VedicTerm id="diwali">Diwali</VedicTerm> is the most common ask.
            The same form works for Holi, Navratri, and the other festivals
            listed below.
          </p>
          <p>
            US employers and schools often place festival leave under workplace
            or school accommodation policies. This guide keeps the request
            focused on Sanatan Dharma festival observance. Check your handbook
            or ask HR or the school office. This page is not legal advice.
          </p>
          <p>
            Festival dates follow a <VedicTerm id="tithi">tithi</VedicTerm>, so
            a US <VedicTerm id="panchang">Panchang</VedicTerm> can differ from
            an India calendar by a day. The 2027 dates on this page are a
            planning aid. Confirm with your temple before you send the letter.
          </p>
        </GuideSection>

        <WordsNote variant="compact" />

        <AccommodationLetter />

        <section className="mt-14">
          <h2 className="font-display text-3xl tracking-[-0.03em] text-ivory">
            2027 US planning dates
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ivory-dim">
            Eastern Time dates for common US households. Confirm each date with
            your temple or family tradition.
          </p>
          <ul className="mt-6 grid gap-3">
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
            source="annual US festival date reminders"
            heading="Annual US festival date reminders"
            lede="Leave an email for a yearly note when the US festival dates are ready to confirm. No membership."
            buttonLabel="Get date reminders"
            success="You are on the list for annual festival date reminders."
          />
          <ProductWaitlist
            product="Annual Festival Planning Pack"
            heading="Annual Festival Planning Pack"
            lede="A paid digital pack with workplace letters, school notes, and a yearly planning sheet. Join the waitlist for the upcoming file."
          />
        </div>

        <FaqList items={faqs} />
        <RelatedGuides current={path} />
      </GuideFrame>
    </>
  );
}
