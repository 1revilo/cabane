import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://www.cabane.cz";
const TITLE = "Glamping chata u Vysokého Mýta | Cabane Badger Ridge";
const DESCRIPTION =
  "Cabane Badger Ridge – luxusní glamping chata v přírodě u Vysokého Mýta v Pardubickém kraji. Moderní dřevěná chata k pronájmu pro páry, rodiny i přátele.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["glamping", "glamping Vysoké Mýto", "glamping Pardubice", "glamping Pardubický kraj", "chata k pronájmu", "pronájem chaty Pardubice", "ubytování v přírodě", "Vysoké Mýto"],
  authors: [{ name: "Cabane Badger Ridge" }],
  creator: "Atelier Lavit",
  publisher: "Cabane Badger Ridge",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "cs_CZ",
    url: "/",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Cabane Badger Ridge",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Cabane Badger Ridge – glamping chata u Vysokého Mýta",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og.jpg"],
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="cs">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
