import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NUPY — Makhana Premium | Le Snack Sain pour l'Apéro",
  description:
    "Découvrez NUPY, le makhana premium torréfié à la perfection. Un super-aliment ancestral d'Inde, sans gluten, riche en protéines, réinventé pour l'apéritif français.",
  keywords: [
    "makhana",
    "nupy",
    "snack premium",
    "apéritif sain",
    "fox nuts",
    "noix de lotus",
    "sans gluten",
    "super-aliment",
  ],
  openGraph: {
    title: "NUPY — Makhana Premium",
    description:
      "Le snack premium qui réinvente l'apéro français avec un super-aliment ancestral d'Inde.",
    type: "website",
    locale: "fr_FR",
    siteName: "NUPY",
  },
  twitter: {
    card: "summary_large_image",
    title: "NUPY — Makhana Premium",
    description:
      "Le snack premium qui réinvente l'apéro français avec un super-aliment ancestral d'Inde.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${playfair.variable} ${inter.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
