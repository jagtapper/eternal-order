export type MichiganListing = {
  name: string;
  kind: "temple" | "organization" | "civic" | "seva";
  city: string;
  address?: string;
  href: string;
  summary: string;
  source: string;
};

export const michiganListings: MichiganListing[] = [
  {
    name: "Bharatiya Temple of Metropolitan Detroit",
    kind: "temple",
    city: "Troy",
    address: "6850 N Adams Rd, Troy, MI 48098",
    href: "https://www.bharatiya-temple.org/",
    summary:
      "A long-standing Metro Detroit mandir. Confirm hours, festival nights, and visitor visits on the temple site.",
    source: "Temple site and Eternal Order Michigan Now coverage",
  },
  {
    name: "Hindu Temple of Canton",
    kind: "temple",
    city: "Canton",
    address: "44955 Cherry Hill Rd, Canton, MI 48188",
    href: "https://www.thehindutemple.org/",
    summary:
      "A Canton mandir with public festival and seva listings. Confirm the current calendar on the temple site.",
    source: "Temple site and Eternal Order Michigan Now coverage",
  },
  {
    name: "Durga Temple",
    kind: "temple",
    city: "Detroit",
    address: "4215 E McNichols Rd, Detroit, MI 48212",
    href: "https://www.durgatemple.net/",
    summary:
      "A Detroit mandir that keeps Durga Puja and Bengali festival practice. Confirm hours on the temple site.",
    source: "Eternal Order Michigan Now coverage, with the temple site named there",
  },
  {
    name: "BAPS Shri Swaminarayan Mandir",
    kind: "temple",
    city: "Sterling Heights",
    address: "43601 Van Dyke Ave, Sterling Heights, MI 48314",
    href: "https://www.baps.org/SterlingHeights",
    summary:
      "A Sterling Heights mandir with public visit information. Confirm hours and festival programs on the BAPS site.",
    source: "Official BAPS Sterling Heights pages",
  },
  {
    name: "ISKCON Detroit, Devasadhan Mandir",
    kind: "temple",
    city: "Detroit",
    address: "383 Lenox Drive, Detroit, MI 48215",
    href: "https://www.iskcondetroit.com/",
    summary:
      "The Fisher Mansion mandir in Detroit. Confirm visit hours and festival nights on the ISKCON Detroit site.",
    source: "Official ISKCON Detroit pages",
  },
  {
    name: "Hindu Community Relations Council of Michigan",
    kind: "organization",
    city: "Michigan",
    href: "https://www.mihindu.org/",
    summary:
      "A statewide civic council for Hindu community education, interfaith work, and public advocacy.",
    source: "Official HCRC site, mihindu.org",
  },
  {
    name: "Maharashtra Mandal of Detroit",
    kind: "organization",
    city: "Metro Detroit",
    href: "https://www.mmdet.org/",
    summary:
      "A Marathi cultural mandal founded in 1977. Festival programs, Marathi shala, and volunteer seva are listed on its site.",
    source: "Official MMD site and Eternal Order Michigan Now coverage",
  },
  {
    name: "Ann Arbor Marathi Mandal",
    kind: "organization",
    city: "Ann Arbor",
    href: "https://www.a2mm.org/",
    summary:
      "A 501(c)(3) Marathi community organization serving Michigan families, with Sankranti, Gudi Padwa, Ganeshotsav, and Diwali programs.",
    source: "Official A2MM site and Eternal Order Michigan Now coverage",
  },
  {
    name: "Uttar Pradesh Association of Detroit",
    kind: "organization",
    city: "Metro Detroit",
    href: "https://www.upad.us/",
    summary:
      "A Metro Detroit cultural association that hosts Diwali and other community gatherings. Confirm events on the UPAD site.",
    source: "Official UPAD site and Eternal Order Michigan Now coverage",
  },
  {
    name: "City of Novi Diwali Fest",
    kind: "civic",
    city: "Novi",
    address: "Novi Civic Center, 45175 Ten Mile Rd, Novi, MI 48375",
    href: "https://www.cityofnovi.org/",
    summary:
      "A civic Diwali evening on the Novi public calendar. Confirm the next year's date with the City of Novi.",
    source: "Eternal Order Michigan Now coverage of the 2026 civic fest",
  },
  {
    name: "Troy Public Library Diwali programs",
    kind: "civic",
    city: "Troy",
    address: "510 W Big Beaver Rd, Troy, MI 48084",
    href: "https://www.troypl.org/",
    summary:
      "The library has hosted public Diwali craft evenings. Confirm the current program calendar on the library site.",
    source: "Eternal Order Michigan Now coverage of the 2026 library program",
  },
  {
    name: "Hindu Temple of Canton Senior Meal Seva",
    kind: "seva",
    city: "Canton",
    address: "44955 Cherry Hill Rd, Canton, MI 48188",
    href: "https://www.thehindutemple.org/",
    summary:
      "The Canton temple lists a senior meal seva program. Confirm the next serving date on the temple events page.",
    source: "Hindu Temple of Canton public events listing",
  },
  {
    name: "Maharashtra Mandal of Detroit volunteer seva",
    kind: "seva",
    city: "Metro Detroit",
    href: "https://www.mmdet.org/about-us/",
    summary:
      "MMD notes youth and member volunteering with Detroit-area groups such as Gleaners and Forgotten Harvest. Confirm current openings with the mandal.",
    source: "MMD About Us page",
  },
];
