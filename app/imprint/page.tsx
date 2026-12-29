import type { Metadata } from "next";
import LanguageRedirect from "@/components/legal/LanguageRedirect";
import { DEFAULT_LEGAL_LANG, LEGAL_STRINGS, legalPath } from "@/lib/legal";

export const metadata: Metadata = {
  title: `${LEGAL_STRINGS.en.imprintTitle} – TerraDelta`,
  robots: { index: false },
  alternates: { canonical: legalPath("imprint", DEFAULT_LEGAL_LANG) },
};

export default function ImprintRedirect() {
  return <LanguageRedirect page="imprint" />;
}
