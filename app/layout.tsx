import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bigencfest.com"),
  title: {
    default: "BIGENCFEST 2025 | Akdeniz Etkinlik",
    template: "%s | BIGENCFEST 2025",
  },
  description:
    "BIGENCFEST 2025 – Akdeniz Etkinlik tarafından düzenlenen Antalya'nın en büyük açık hava müzik festivali. 15–17 Ağustos 2025, Konyaaltı Sahil Amfisi.",
  keywords: [
    "BIGENCFEST",
    "Akdeniz Etkinlik",
    "müzik festivali",
    "Antalya festival",
    "açık hava konseri",
    "festival bilet",
    "2025 festival",
  ],
  authors: [{ name: "Akdeniz Etkinlik", url: "https://instagram.com/akdenizetkinlik" }],
  creator: "Akdeniz Etkinlik",
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://bigencfest.com",
    siteName: "BIGENCFEST",
    title: "BIGENCFEST 2025 | Akdeniz Etkinlik",
    description:
      "15–17 Ağustos 2025 | Konyaaltı Sahil Amfisi, Antalya. Türkiye'nin en büyük açık hava müzik festivali.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "BIGENCFEST 2025",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BIGENCFEST 2025",
    description: "15–17 Ağustos 2025 | Antalya",
    images: ["/og-image.jpg"],
    creator: "@akdenizetkinlik",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="scroll-smooth">
      <body className={`${inter.variable} antialiased bg-[#080808] text-white`}>
        <div className="noise-overlay" aria-hidden="true" />
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
