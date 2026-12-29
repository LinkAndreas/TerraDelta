import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegalDocumentPage from "@/components/legal/LegalDocumentPage";
import { DEFAULT_LEGAL_LANG, LEGAL_LANGS, LEGAL_STRINGS, isLegalLang, legalPath, legalSite, type LegalLang } from "@/lib/legal";

type Props = { params: Promise<{ lang: string }> };

async function pageLang(params: Props["params"]): Promise<LegalLang> {
  const { lang } = await params;
  if (!isLegalLang(lang)) notFound();
  return lang;
}

// Only the languages in LEGAL_LANGS exist; every page is prerendered at build time.
export const dynamicParams = false;

export function generateStaticParams() {
  return LEGAL_LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await pageLang(params);
  const t = LEGAL_STRINGS[lang];
  return {
    title: `${t.privacyTitle} – TerraDelta`,
    description: t.privacyDescription,
    alternates: {
      canonical: `${legalSite.url}${legalPath("privacy", lang)}`,
      languages: {
        ...Object.fromEntries(LEGAL_LANGS.map((code) => [code, `${legalSite.url}${legalPath("privacy", code)}`])),
        "x-default": `${legalSite.url}${legalPath("privacy", DEFAULT_LEGAL_LANG)}`,
      },
    },
  };
}

export default async function PrivacyPage({ params }: Props) {
  const lang = await pageLang(params);
  return <LegalDocumentPage page="privacy" lang={lang} />;
}
