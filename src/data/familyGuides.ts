export const GUIDE_DATE = "2026-12-27";

export const familyGuides = [
  {
    href: "/education/raising-hindu-children-in-america",
    kicker: "Home",
    title: "Raising Hindu children in America",
    description:
      "An age-by-age home guide for teaching Hinduism at home through Sanatan Dharma: stories, festivals, and daily rhythms.",
    image: "/images/cover-dharma-lived.jpg",
    alt: "A quiet household still used for the home guide",
  },
  {
    href: "/education/share-hinduism-with-your-childs-school",
    kicker: "School",
    title: "Share Hinduism with your child's school",
    description:
      "A ready-to-share parent-to-teacher letter and classroom handouts for Diwali, Holi, and Navratri, centered on Sanatan Dharma.",
    image: "/images/now-troy-pl-diwali-lights-sparkles.jpg",
    alt: "Books and lamps on a library table, used for the school guide",
  },
  {
    href: "/education/hindu-festivals-time-off-work",
    kicker: "Work and school",
    title: "Hindu festivals and time off work",
    description:
      "A US workplace and school accommodation letter generator for Diwali and other Hindu festivals.",
    image: "/images/now-mi-senate-sb17-diwali-holiday.jpg",
    alt: "The Michigan Senate chamber, used for the time-off guide",
  },
  {
    href: "/education/hindu-traditions-in-interfaith-families",
    kicker: "Family",
    title: "Hindu traditions in interfaith families",
    description:
      "A practical guide for sharing festivals and building a yearly family calendar across two traditions.",
    image: "/images/cover-unity-essay.jpg",
    alt: "An editorial still used for the interfaith family guide",
  },
  {
    href: "/michigan-hindu-community",
    kicker: "Michigan",
    title: "Michigan Hindu community",
    description:
      "A Metro Detroit and Michigan directory of temples, organizations, seva, and a seasonal festival calendar.",
    image: "/images/now-troy-bharatiya-birmingham-next-sacred-spaces.jpg",
    alt: "Exterior of Bharatiya Temple in Troy, Michigan",
  },
] as const;

export const festivals2027 = [
  {
    id: "makar-sankranti",
    name: "Makar Sankranti / Pongal",
    usDate: "Thursday, January 14, 2027",
    note: "US date is often one day earlier than India. Confirm with your temple.",
  },
  {
    id: "maha-shivaratri",
    name: "Maha Shivaratri",
    usDate: "Saturday, March 6, 2027 (Eastern and Central)",
    note: "Some West Coast cities keep Friday, March 5. Confirm locally.",
  },
  {
    id: "holi",
    name: "Holi",
    usDate: "Monday, March 22, 2027 (Holika Dahan Sunday, March 21)",
    note: "Many US communities gather on the nearest weekend.",
  },
  {
    id: "ugadi",
    name: "Ugadi / Gudi Padwa",
    usDate: "Wednesday, April 7, 2027",
    note: "Chaitra Navratri also begins this day in many calendars.",
  },
  {
    id: "raksha-bandhan",
    name: "Raksha Bandhan",
    usDate: "Monday, August 16, 2027",
    note: "US date is often one day earlier than India.",
  },
  {
    id: "janmashtami",
    name: "Janmashtami",
    usDate: "Tuesday, August 24 or Wednesday, August 25, 2027",
    note: "Smarta and Vaishnava calendars can differ by a day. Follow your temple.",
  },
  {
    id: "ganesh-chaturthi",
    name: "Ganesh Chaturthi",
    usDate: "Friday, September 3, 2027",
    note: "US date is often one day earlier than India.",
  },
  {
    id: "navratri",
    name: "Navratri",
    usDate: "Thursday, September 30, 2027 (Sharad Navratri begins)",
    note: "Nine nights follow. Confirm the local close of the festival.",
  },
  {
    id: "diwali",
    name: "Diwali",
    usDate: "Thursday, October 28, 2027 (Lakshmi Puja)",
    note: "US date is often one day earlier than India. Confirm with your temple.",
  },
] as const;

export type FestivalId = (typeof festivals2027)[number]["id"];
