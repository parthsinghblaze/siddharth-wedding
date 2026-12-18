import type { Metadata, Viewport } from "next";
import {
  Cinzel_Decorative,
  Cormorant_Garamond,
  Tiro_Devanagari_Hindi,
  Rozha_One,
  Lora,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const cinzelDecorative = Cinzel_Decorative({
  variable: "--font-cinzel-decorative",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant-garamond",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const tiroDevanagariHindi = Tiro_Devanagari_Hindi({
  variable: "--font-tiro-devanagari-hindi",
  subsets: ["devanagari", "latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const rozhaOne = Rozha_One({
  variable: "--font-rozha-one",
  subsets: ["devanagari", "latin"],
  weight: ["400"],
  display: "swap",
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#5C0A1B",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Siddharth & Vartika | शुभ विवाह · 19 January 2027",
  description:
    "With the immense grace of Chora Mai Odna Maa, we cordially invite you to the auspicious wedding ceremony of Siddharth Singh & Vartika Singh on Tuesday, 19 January 2027 at Vapi, Gujarat.",
  openGraph: {
    title: "Siddharth & Vartika — Royal Wedding Invitation",
    description:
      "|| श्री गणेशाय नमः || Join us to celebrate the Shubh Vivah of Chi. Siddharth Singh & Ayu. Vartika Singh · 19 January 2027, Vapi, Gujarat.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="hi-IN"
      className={`${cinzelDecorative.variable} ${cormorantGaramond.variable} ${tiroDevanagariHindi.variable} ${rozhaOne.variable} ${lora.variable} ${plusJakartaSans.variable}`}
    >
      <body className="min-h-screen bg-ivory text-espresso antialiased selection:bg-crimson selection:text-gold-champagne">
        {children}
      </body>
    </html>
  );
}
