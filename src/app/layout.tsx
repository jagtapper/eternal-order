import type { Metadata, Viewport } from "next";
import { Eczar, Geist_Mono, Inknut_Antiqua, Noto_Serif_Devanagari } from "next/font/google";
import { Footer } from "@/components/site/Footer";
import { YugaSignalOffer } from "@/components/site/YugaSignalOffer";
import { Nav } from "@/components/site/Nav";
import { Analytics } from "@/components/site/Analytics";
import { MotionRoot } from "@/components/motion/MotionRoot";
import { ScrollWheel } from "@/components/motion/ScrollWheel";
import { CodexClaimModal } from "@/components/protocol/CodexClaimModal";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteJsonLd } from "@/lib/article-jsonld";
import { site } from "@/lib/site";
import "./globals.css";

const display = Inknut_Antiqua({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inknut",
  display: "swap",
});

const sans = Eczar({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-eczar",
  display: "swap",
});

const deva = Noto_Serif_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "600"],
  variable: "--font-deva",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

function metadataBaseUrl() {
  if (process.env.CONTEXT === "deploy-preview" && process.env.DEPLOY_PRIME_URL) {
    return process.env.DEPLOY_PRIME_URL;
  }
  return site.url;
}

export const metadata: Metadata = {
  metadataBase: new URL(metadataBaseUrl()),
  title: {
    default: site.title,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    other: {
      "bixgrow-verification": "BG-324886",
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#0d0b0a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${deva.variable} ${mono.variable} h-full antialiased`}
    >
      <head>
        <meta
          name="impact-site-verification"
          {...{
            value: "a53e864e-e587-47d7-816f-ac1841538d20",
          }}
        />
        {/* Raw HTML keeps the AvantLink tag verbatim, including the unescaped & in src. */}
        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html:
              '</script><script type="text/javascript" src="http://classic.avantlink.com/affiliate_app_confirm.php?mode=js&authResponse=40a7d608c88d92be77a857defea8dc64d15e978e">',
          }}
        />
      </head>
      <body className="min-h-full bg-ink font-sans text-ivory">
        <Analytics />
        <div className="grain" aria-hidden="true" />
        <div className="sutra hidden md:block" aria-hidden="true" />
        <ScrollWheel />
        <Nav />
        <MotionRoot />
        <JsonLd data={siteJsonLd()} />
        <main className="relative z-[1] flex-1">{children}</main>
        <Footer />
        <YugaSignalOffer />
        <CodexClaimModal />
      </body>
    </html>
  );
}
