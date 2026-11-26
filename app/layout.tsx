import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { WARD_NAME } from "@/lib/meetings-db";
import { metadataBaseUrl, SITE_NAME } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const lora = Lora({ subsets: ["latin"], variable: "--font-lora", display: "swap" });

const description = `Sacrament meeting programs for the ${WARD_NAME}: speakers, hymns, prayers and the agenda for each Sunday.`;

// Site-wide defaults. Pages override title and description; the title template adds the ward
// name. The Open Graph image comes from app/opengraph-image.tsx and the icons from app/icon.svg
// and app/apple-icon.tsx, which Next.js links automatically.
export const metadata: Metadata = {
  // Turns relative URLs (the Open Graph image, og:url) into absolute ones, which social sites require.
  metadataBase: metadataBaseUrl(),
  title: {
    default: `${WARD_NAME} · ${SITE_NAME}`,
    template: `%s · ${WARD_NAME}`,
  },
  description,
  applicationName: `${WARD_NAME} ${SITE_NAME}`,
  openGraph: {
    type: "website",
    siteName: `${WARD_NAME} · ${SITE_NAME}`,
    title: `${WARD_NAME} · ${SITE_NAME}`,
    description,
    locale: "en_US",
    // No `url` here: every page without its own openGraph inherits this object, and a fixed
    // og:url would claim they are all the home page.
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${lora.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-page flex-1 px-gutter py-section focus:outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
