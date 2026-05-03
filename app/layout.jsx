import { Manrope, Syne } from "next/font/google";

import { getCurrentLanguage, getDictionary } from "@/lib/i18n";
import "./globals.css";

const bodyFont = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-body"
});

const headingFont = Syne({
  subsets: ["latin"],
  variable: "--font-heading"
});

export async function generateMetadata() {
  const language = await getCurrentLanguage();
  const dictionary = getDictionary(language);

  return {
    title: `${dictionary.metaTitle} | Private Access`,
    description: dictionary.metaDescription
  };
}

export default async function RootLayout({ children }) {
  const language = await getCurrentLanguage();

  return (
    <html lang={language}>
      <body className={`${bodyFont.variable} ${headingFont.variable}`}>{children}</body>
    </html>
  );
}
