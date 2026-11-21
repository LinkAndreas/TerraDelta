import type { Metadata } from "next";
import LanguageRedirect from "@/components/legal/LanguageRedirect";
import { LEGAL_STRINGS } from "@/lib/legal";

export const metadata: Metadata = { title: `${LEGAL_STRINGS.en.imprintTitle} – TerraDelta`, robots: { index: false } };

export default function ImprintRedirect() {
  return <LanguageRedirect page="imprint" />;
}
