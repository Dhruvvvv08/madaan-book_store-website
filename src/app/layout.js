import { Bricolage_Grotesque, Figtree } from "next/font/google";
import AnnouncementBar from "@/components/AnnouncementBar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import { business } from "@/data/business";
import { businessJsonLd, siteUrl } from "@/lib/seo";
import "./globals.css";

const heading = Bricolage_Grotesque({
  variable: "--font-heading",
  subsets: ["latin"],
});

const body = Figtree({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: business.name,
  applicationName: business.name,
};

export const viewport = {
  themeColor: "#0f1c3f",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      className={`${heading.variable} ${body.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col font-sans text-[1.0625rem] leading-relaxed">
        <a
          href="#main"
          className="sr-only z-50 rounded-md bg-sun px-4 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to main content
        </a>
        <JsonLd data={businessJsonLd()} />
        <AnnouncementBar />
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
