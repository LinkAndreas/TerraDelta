import type { MetadataRoute } from "next";
import { LEGAL_LANGS, LEGAL_PAGES, legalPath } from "@/lib/legal";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/` },
    ...LEGAL_PAGES.flatMap((page) => LEGAL_LANGS.map((lang) => ({ url: `${SITE_URL}${legalPath(page, lang)}` }))),
  ];
}
