import type { Metadata } from "next";
import { Chivo, IBM_Plex_Sans_Thai_Looped, Instrument_Sans } from "next/font/google";
import { LocaleProvider } from "@/context/LocaleContext";
import "./globals.css";

/** Headings: Chivo has the sturdy, sign-painted feel of map lettering. */
const chivo = Chivo({
  variable: "--font-display-latin",
  subsets: ["latin"],
  weight: ["500", "700", "800"],
});

/** Body copy. */
const instrument = Instrument_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

/** Thai: a looped face that sits well next to Chivo and Instrument Sans. */
const plexThai = IBM_Plex_Sans_Thai_Looped({
  variable: "--font-thai",
  subsets: ["thai"],
  weight: ["400", "500", "600", "700"],
});

const SITE_URL = "https://nutjp-portcv-2026.vercel.app";
const TITLE = "Jatuwit Pitukdansakul (Nut) | Senior Software Engineer";
const DESCRIPTION =
  "Senior Software Engineer building AI tooling, geospatial platforms and fast web products. Seven years of experience, based in Bangkok.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Jatuwit Pitukdansakul",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
    alternateLocale: ["th_TH"],
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "A miniature city map with the title: full stack engineer building agentic platforms" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${chivo.variable} ${instrument.variable} ${plexThai.variable} font-sans antialiased`}>
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
