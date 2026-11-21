import type { ReactNode } from "react";
import Logo from "@/components/Logo";
import { LEGAL_LANG_NAMES, LEGAL_LANGS, LEGAL_PAGES, LEGAL_STRINGS, legalPath, type LegalLang, type LegalPage } from "@/lib/legal";
import { SOURCE_URL } from "@/lib/site";

/** The frame of the Legal Notice and Privacy Policy pages. */
export default function LegalLayout({
  page,
  lang,
  meta,
  toc,
  children,
}: {
  page: LegalPage;
  lang: LegalLang;
  /** Line under the title, e.g. the effective date. */
  meta?: ReactNode;
  toc: { id: string; text: string }[];
  children: ReactNode;
}) {
  const t = LEGAL_STRINGS[lang];
  const titles: Record<LegalPage, string> = { imprint: t.imprintTitle, privacy: t.privacyTitle };
  const shortTitles: Record<LegalPage, string> = { imprint: t.imprintShort, privacy: t.privacyShort };

  return (
    <div className="container legal-page" lang={lang}>
      {/* The root layout and the app's language setting own <html lang>; these pages have their
          own language. data-legal tells components/Providers.tsx to leave it alone. */}
      <script
        dangerouslySetInnerHTML={{
          __html: `document.documentElement.lang=${JSON.stringify(lang)};document.documentElement.setAttribute("data-legal","")`,
        }}
      />

      <header className="legal-header">
        <a href="/" className="row legal-brand">
          <Logo size={32} />
          <strong>TerraDelta</strong>
        </a>
        <a href="/" className="legal-back">
          {t.backToApp}
        </a>
      </header>

      <main>
        <h1 id="page-title" className="legal-title">
          {titles[page]}
        </h1>
        {meta && <p className="legal-meta">{meta}</p>}
        <p className="legal-meta">
          {t.otherLanguages}
          {LEGAL_LANGS.filter((code) => code !== lang).map((code, i) => (
            <span key={code}>
              {i > 0 && " · "}
              <a href={legalPath(page, code)} hrefLang={code} lang={code}>
                {LEGAL_LANG_NAMES[code]}
              </a>
            </span>
          ))}
        </p>

        <div className="legal-grid">
          <nav aria-labelledby="toc-title" className="legal-toc">
            <h2 id="toc-title">{t.contents}</h2>
            <ol role="list">
              {toc.map(({ id, text }) => (
                <li key={id}>
                  <a href={`#${id}`} dangerouslySetInnerHTML={{ __html: text }} />
                </li>
              ))}
            </ol>
          </nav>
          <article aria-labelledby="page-title" className="card legal">
            {children}
          </article>
        </div>
      </main>

      <footer className="footer">
        <nav aria-label={t.legalNav} className="row legal-footer-nav">
          {LEGAL_PAGES.map((p) => (
            <a key={p} href={legalPath(p, lang)} aria-current={p === page ? "page" : undefined}>
              {shortTitles[p]}
            </a>
          ))}
          <a href={SOURCE_URL} rel="noopener">{t.sourceCode}</a>
        </nav>
      </footer>
    </div>
  );
}
