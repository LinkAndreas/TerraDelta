import { DEFAULT_LEGAL_LANG, LEGAL_LANG_NAMES, LEGAL_LANGS, legalPath, type LegalPage } from "@/lib/legal";

/**
 * /imprint/ and /privacy/ without a language: forwards to the language chosen in the app (saved by
 * components/Providers.tsx), else the browser's language, else German. Without JavaScript the page
 * lists the languages as links.
 */
export default function LanguageRedirect({ page }: { page: LegalPage }) {
  const script = `(function(){var s=${JSON.stringify(LEGAL_LANGS)},l=null;try{l=localStorage.getItem("orthophoto-diff:lang")}catch(e){}if(s.indexOf(l)<0){l=${JSON.stringify(DEFAULT_LEGAL_LANG)};var p=navigator.languages||[navigator.language];outer:for(var i=0;i<p.length;i++){var b=String(p[i]).toLowerCase().split(/[-_]/)[0];for(var j=0;j<s.length;j++)if(s[j]===b){l=s[j];break outer}}}location.replace("/${page}/"+l+"/"+location.hash)})()`;
  return (
    <main className="container">
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <ul>
        {LEGAL_LANGS.map((code) => (
          <li key={code}>
            <a href={legalPath(page, code)} hrefLang={code} lang={code}>
              {LEGAL_LANG_NAMES[code]}
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
