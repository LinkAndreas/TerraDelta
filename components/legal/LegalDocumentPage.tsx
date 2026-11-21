import { LEGAL_STRINGS, headings, legalDocument, legalSite, type LegalLang, type LegalPage } from "@/lib/legal";
import LegalLayout from "./LegalLayout";

/** Legal Notice or Privacy Policy in one language, from content/legal. */
export default function LegalDocumentPage({ page, lang }: { page: LegalPage; lang: LegalLang }) {
  const html = legalDocument(page, lang);
  const date = new Intl.DateTimeFormat(lang, { dateStyle: "long", timeZone: "UTC" }).format(new Date(legalSite.effectiveDate));
  const meta =
    page === "privacy" ? (
      <>
        {LEGAL_STRINGS[lang].lastUpdated}
        <time dateTime={legalSite.effectiveDate}>{date}</time>
      </>
    ) : undefined;
  return (
    <LegalLayout page={page} lang={lang} meta={meta} toc={headings(html)}>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </LegalLayout>
  );
}
