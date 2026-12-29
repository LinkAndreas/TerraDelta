import { readFileSync } from "node:fs";
import { join } from "node:path";
import { SITE_URL } from "./site";

// Settings, strings and content of the legal pages (/imprint/<lang>/ and /privacy/<lang>/).
// Server-only: the pages are prerendered at build time, so the HTML in content/legal is read
// during `next build` and is never needed at runtime. lib/i18n.ts is a client module, so the few
// strings these pages need live here instead.

export const LEGAL_LANGS = ["de", "en"] as const;
export type LegalLang = (typeof LEGAL_LANGS)[number];
/** German is the binding version of the Legal Notice, and the app's own default language. */
export const DEFAULT_LEGAL_LANG: LegalLang = "de";

export const LEGAL_LANG_NAMES: Record<LegalLang, string> = { de: "Deutsch", en: "English" };

export const isLegalLang = (code: string): code is LegalLang => (LEGAL_LANGS as readonly string[]).includes(code);

export const legalSite = {
  url: SITE_URL,
  privacyEmail: "privacy@linkandreas.de",
  developer: {
    name: "Andreas Link",
    email: "feedback@linkandreas.de",
    address: ["Schwarzwaldstr. 22", "76473 Iffezheim", "Deutschland"],
  },
  /** Effective date of the legal pages (ISO). Update whenever their text changes. */
  effectiveDate: "2026-11-21",
};

export type LegalPage = "imprint" | "privacy";
export const LEGAL_PAGES: LegalPage[] = ["imprint", "privacy"];

export const legalPath = (page: LegalPage, lang: LegalLang) => `/${page}/${lang}/`;

export const LEGAL_STRINGS = {
  de: {
    legalNav: "Rechtliches",
    imprintTitle: "Impressum",
    privacyTitle: "Datenschutzerklärung",
    imprintShort: "Impressum",
    sourceCode: "Open Source",
    privacyShort: "Datenschutz",
    imprintDescription: "Impressum von TerraDelta: Anbieterkennzeichnung nach § 5 DDG.",
    privacyDescription:
      "Wie TerraDelta mit deinen Daten umgeht: kein Konto, keine Cookies, kein Tracking – und was bei der KI-Analyse an Anthropic geht.",
    lastUpdated: "Stand: ",
    otherLanguages: "Auch verfügbar auf: ",
    contents: "Inhalt",
    backToApp: "TerraDelta öffnen",
  },
  en: {
    legalNav: "Legal",
    imprintTitle: "Legal Notice",
    privacyTitle: "Privacy Policy",
    imprintShort: "Legal Notice",
    sourceCode: "Open Source",
    privacyShort: "Privacy",
    imprintDescription: "Legal Notice of TerraDelta: provider identification pursuant to § 5 DDG.",
    privacyDescription:
      "How TerraDelta handles your data: no account, no cookies, no tracking – and what is sent to Anthropic for the AI analysis.",
    lastUpdated: "Last updated: ",
    otherLanguages: "Also available in: ",
    contents: "Contents",
    backToApp: "Open TerraDelta",
  },
} satisfies Record<LegalLang, Record<string, string>>;

const escapeHtml = (text: string) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

/** The Legal Notice or Privacy Policy body from content/legal/<page>.<lang>.html, placeholders filled in. */
export function legalDocument(page: LegalPage, lang: LegalLang): string {
  const { name, email, address } = legalSite.developer;
  const addressLines = [`<strong>${escapeHtml(name)}</strong>`, ...address.map(escapeHtml)];
  const html = readFileSync(join(process.cwd(), "content/legal", `${page}.${lang}.html`), "utf8")
    .replaceAll("{{developerName}}", escapeHtml(name))
    .replaceAll("{{developerEmail}}", email)
    .replaceAll("{{privacyEmail}}", legalSite.privacyEmail)
    .replaceAll("{{developerBlock}}", [...addressLines, `<a href="mailto:${email}">${email}</a>`].join("<br />\n  "))
    .replaceAll("{{developerAddress}}", addressLines.join("<br />\n  "));
  const unresolved = html.match(/\{\{\w+\}\}/);
  if (unresolved) throw new Error(`Unresolved placeholder ${unresolved[0]} in ${page}.${lang}.html`);
  return html;
}

/** Table of contents entries from the document's <h2 id="…"> headings. */
export function headings(html: string): { id: string; text: string }[] {
  return [...html.matchAll(/<h2 id="([^"]+)">(.*?)<\/h2>/g)].map(([, id, text]) => ({ id, text }));
}
