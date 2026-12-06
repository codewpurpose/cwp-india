import type { Metadata } from "next";
import { INDIA_SITE_URL } from "@/lib/links";
import { Archivo, Fraunces, Spline_Sans_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import "./cartoon-home.css";
import "./events-look.css";
import "./photo-look.css";
import "./intro.css";
import { ScrollProgress } from "@/components/ScrollProgress";
import { INTRO_HEAD_SCRIPT, IntroLoader } from "@/components/IntroLoader";

const SITE_NAME = "CodeWithPurpose India";
const SITE_TITLE = "CodeWithPurpose India — Free Coding Education for Students in India";
const SITE_DESCRIPTION =
  "Free coding workshops and student-led chapters from CodeWithPurpose India.";

const homeSans = Archivo({
  variable: "--font-home-sans",
  subsets: ["latin"],
});

const homeSerif = Fraunces({
  variable: "--font-home-serif",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  style: ["normal", "italic"],
});

const homeMono = Spline_Sans_Mono({
  variable: "--font-home-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(INDIA_SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "free coding education",
    "learn to code for free",
    "student-run nonprofit",
    "free coding courses",
    "coding education for students in india",
    "CodeWithPurpose India",
  ],
  openGraph: {
    title: "Free Education for Every Student in India | CodeWithPurpose India",
    description:
      "Find free coding workshops or start a student-led chapter in India.",
    siteName: SITE_NAME,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Education for Every Student in India | CodeWithPurpose India",
    description:
      "Find free coding workshops or start a student-led chapter in India.",
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/seo/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/seo/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The head script sets data-intro on <html> before React loads, hence the warning opt-out.
    <html lang="en" className="h-full" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_HEAD_SCRIPT }} />
      </head>
      <body
        className={`home-root ${homeSans.variable} ${homeSerif.variable} ${homeMono.variable} min-h-full`}
      >
        <div className="cartoon-home">
          <IntroLoader />
          <ScrollProgress />
          {children}
        </div>
        <Analytics />
      </body>
    </html>
  );
}
