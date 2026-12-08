import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { GridPattern } from "@/components/grid-pattern";
import { BottomNav } from "@/components/bottom-nav";
import { SiteIndex } from "@/components/site-index";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

const title = "Velprabhakaran Basker | AI Product Engineer & Builder";
const description =
  "AI Product Engineer building agentic systems, production RAG pipelines, and full-stack software that eliminate operational bottlenecks.";
const socialImageAlt =
  "Velprabhakaran Basker — AI Product Engineer. I build AI systems people can actually use. Selected work: RFP Orchestrator, HireFlow AI, Querybase, Diary.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    type: "website",
    title,
    description,
    siteName: "Velprabhakaran Basker",
    locale: "en_US",
    images: [
      {
        url: "/assets/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: socialImageAlt,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@iamprabha0",
    images: [
      {
        url: "/assets/twitter-image.png",
        width: 1200,
        height: 630,
        alt: socialImageAlt,
        type: "image/png",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${bricolage.variable} relative min-h-screen bg-background font-sans antialiased`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-background"
        >
          Skip to content
        </a>
        <GridPattern className="h-45" />
        <div className="relative z-10 mx-auto w-full max-w-300 px-6 pb-28 pt-10 sm:px-8 sm:pt-14 lg:px-10">
          <div className="xl:grid xl:grid-cols-[150px_minmax(0,1fr)] xl:gap-14">
            <aside className="hidden xl:block">
              <SiteIndex />
            </aside>
            <main
              id="main"
              className="flex min-w-0 flex-col gap-16 sm:gap-20 lg:gap-24"
            >
              {children}
            </main>
          </div>
        </div>
        <BottomNav />
      </body>
    </html>
  );
}
