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

export const metadata: Metadata = {
  title: "Jatuwit Pitukdansakul (Nut) | Full Stack & Agentic Platform Engineer",
  description:
    "7+ years building scalable platforms, geospatial systems and AI tooling. Portfolio of Jatuwit Pitukdansakul (Nut).",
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
