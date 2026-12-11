import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Archivo, Source_Serif_4 } from "next/font/google";
import "../globals.css";
import { StillMode } from "@/components/still-mode";
import { getDictionary } from "@/dictionaries";
import { hasLocale, localeTags, locales } from "@/lib/i18n";

const serif = Source_Serif_4({
  variable: "--font-serif",
  subsets: ["latin"],
  axes: ["opsz"],
  weight: "variable",
  style: ["normal", "italic"],
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  weight: "variable",
});

/* Only /es, /en and /it exist; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = await getDictionary(lang);
  return {
    title: t.meta.title,
    description: t.meta.description,
    alternates: {
      canonical: `/${lang}`,
      languages: { ...Object.fromEntries(locales.map((l) => [localeTags[l], `/${l}`])), "x-default": "/" },
    },
    openGraph: { title: t.meta.title, description: t.meta.description, locale: localeTags[lang].replace("-", "_") },
  };
}

export const viewport: Viewport = {
  themeColor: "#1d1c1a",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <html lang={localeTags[lang]} className={`${serif.variable} ${archivo.variable}`}>
      <body className="min-h-screen bg-hormigon-900 font-body text-cal antialiased">
        <StillMode />
        {children}
      </body>
    </html>
  );
}
