import type { Metadata } from "next";
import { Fredoka, Geist, Geist_Mono, Noto_Sans_Thai } from "next/font/google";
import { LocaleProvider } from "@/context/LocaleContext";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/** Rounded display font for headings: friendly but still clean. */
const fredoka = Fredoka({
  variable: "--font-display-latin",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

/** Thai fallback so Thai text keeps a consistent look. */
const notoThai = Noto_Sans_Thai({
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
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${fredoka.variable} ${notoThai.variable} font-sans antialiased`}
      >
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
