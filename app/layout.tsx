import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { site } from "@/lib/content";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], axes: ["opsz"], variable: "--font-display" });
const text = Instrument_Sans({ subsets: ["latin"], variable: "--font-text" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `Iky | ${site.name}`, template: `%s | ${site.name}` },
  description: site.description,
  alternates: { canonical: "./" },
  openGraph: { type: "website", siteName: site.name, locale: "id_ID", images: ["/og.png"] },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#121217" };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: "Developer",
  url: site.url,
  sameAs: [site.github, site.instagram],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // <a> biasa (bukan next/link) dipakai supaya @view-transition di CSS jalan antar halaman.
  return (
    <html lang="id" className={`${display.variable} ${text.variable}`}>
      <body>
        <a className="skip" href="#main">Lompat ke isi</a>
        <header className="top">
          <a href="/" className="brand">ikydevs</a>
          <nav aria-label="Utama">
            <a href="/#tentang">Tentang</a>
            <a href="/#project">Project</a>
            <a href="/#pengalaman">Pengalaman</a>
            <a href="/#kontak">Kontak</a>
          </nav>
        </header>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
