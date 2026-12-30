import type { Metadata } from "next";
import { cookies } from "next/headers";
import {
  Alexandria,
  El_Messiri,
  Instrument_Serif,
  JetBrains_Mono,
  Space_Grotesk,
  Syne,
} from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { AppProvider, Lang, Theme } from "@/components/AppContext";
import { ALL_FRAMES, PROFILE } from "@/data/portfolio";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const alexandria = Alexandria({
  subsets: ["arabic", "latin"],
  variable: "--font-alexandria",
  display: "swap",
});

const elMessiri = El_Messiri({
  subsets: ["arabic", "latin"],
  variable: "--font-el-messiri",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const fontVariables = [
  syne.variable,
  spaceGrotesk.variable,
  alexandria.variable,
  elMessiri.variable,
  instrumentSerif.variable,
  jetbrainsMono.variable,
].join(" ");

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Zakaria Yahia | Mobile Street Photographer & Visual Storyteller",
    template: "%s | Zakaria Yahia",
  },
  description:
    "Portfolio of Zakaria Yahia — Egyptian mobile street photographer, event documentarian, brand camera lab creator (OPPO, vivo, realme), and video journalist at Tahya Misr Website.",
  keywords: [
    "Zakaria Yahia",
    "زكريا يحيى",
    "Mobile Photography Egypt",
    "Street Photography Cairo",
    "35AWARDS",
    "vivo The Moment Silver Prize",
    "OPPO Reno 15 Pro 5G",
    "Phlog",
    "Tahya Misr Website",
  ],
  authors: [{ name: "Zakaria Yahia", url: PROFILE.instagramUrl }],
  openGraph: {
    title: "Zakaria Yahia — Mobile Street Photography & Visual Stories",
    description:
      "Silver Prize winner at vivo The Moment 2026, 35AWARDS Top 20 Cairo, OPPO & vivo field creator, and video journalist.",
    type: "website",
    locale: "en_US",
    alternateLocale: ["ar_EG"],
    images: [
      {
        url: "/media/oppo/rashid-fishermen-overhead.jpg",
        width: 1080,
        height: 1080,
        alt: "Morning Catch at Rashid Port by Zakaria Yahia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zakaria Yahia | Mobile Street Photographer",
    description:
      "Street photography, brand camera labs, short films, and documentary press work from Egypt.",
    images: ["/media/oppo/rashid-fishermen-overhead.jpg"],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const initialLang: Lang =
    cookieStore.get("zy_lang")?.value === "ar" ? "ar" : "en";
  const initialTheme: Theme =
    cookieStore.get("zy_theme")?.value === "dark" ? "dark" : "light";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "#zakaria-yahia",
        name: "Zakaria Yahia",
        alternateName: "زكريا يحيى",
        jobTitle: "Mobile Street Photographer & Video Journalist",
        description: PROFILE.bio.en,
        url: siteUrl,
        email: PROFILE.email,
        telephone: PROFILE.whatsappNumber,
        sameAs: [PROFILE.instagramUrl, PROFILE.tiktokUrl, PROFILE.tahyaMisrUrl],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Cairo",
          addressCountry: "EG",
        },
        award: [
          "vivo The Moment Photography Award 2026 — Silver Prize (2nd Place)",
          "35AWARDS — 10+ Category Wins by Zakaria Yahia (11th Edition: Top 4% Mobile, Top 20 Cairo, Top 35 Egypt)",
          "Ibdaa University Festival — 2x Participant & Award Winner",
        ],
      },
      {
        "@type": "ImageGallery",
        name: "Zakaria Yahia Photography Monograph",
        creator: { "@id": "#zakaria-yahia" },
        associatedMedia: ALL_FRAMES.slice(0, 8).map((f) => ({
          "@type": "ImageObject",
          name: f.title.en,
          caption: `${f.title.en} (${f.device})`,
          contentLocation: f.location.en,
          contentUrl: f.src,
        })),
      },
    ],
  };

  return (
    <html
      lang={initialLang}
      dir={initialLang === "ar" ? "rtl" : "ltr"}
      className={`${fontVariables}${initialTheme === "dark" ? " dark" : ""}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){
              try {
                var t = localStorage.getItem('zy_theme');
                if (t === 'dark') {
                  document.documentElement.classList.add('dark');
                  document.cookie = 'zy_theme=dark; path=/; max-age=31536000; SameSite=Lax';
                } else if (t === 'light') {
                  document.documentElement.classList.remove('dark');
                  document.cookie = 'zy_theme=light; path=/; max-age=31536000; SameSite=Lax';
                }
                var l = localStorage.getItem('zy_lang');
                if (l === 'ar') {
                  document.documentElement.lang = 'ar';
                  document.documentElement.dir = 'rtl';
                  document.cookie = 'zy_lang=ar; path=/; max-age=31536000; SameSite=Lax';
                } else if (l === 'en') {
                  document.documentElement.lang = 'en';
                  document.documentElement.dir = 'ltr';
                  document.cookie = 'zy_lang=en; path=/; max-age=31536000; SameSite=Lax';
                }
              } catch(e) {}
            })();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased selection:bg-[#d94e28]/25 selection:text-current">
        <AppProvider initialLang={initialLang} initialTheme={initialTheme}>
          {children}
        </AppProvider>
        <Analytics />
      </body>
    </html>
  );
}
