/**
 * Two languages: Russian (default, no URL prefix) and Kazakh (/kz/…). The middleware rewrites every
 * un-prefixed path to /ru/… internally, so the app tree is src/app/[lang]/…
 * Inline pairs keep both languages next to each other: tr(lang, "по-русски", "қазақша").
 */
export const LANGS = ["ru", "kz"] as const;
export type Lang = (typeof LANGS)[number];
export const isLang = (s: string): s is Lang => (LANGS as readonly string[]).includes(s);

export interface T2 {
  ru: string;
  kz: string;
}

export const tr = (lang: Lang, ru: string, kz: string) => (lang === "kz" ? kz : ru);
export const pick = (lang: Lang, t: T2) => t[lang];

/** localized path: lp("kz", "/catalog?c=dresses") → "/kz/catalog?c=dresses" */
export function lp(lang: Lang, path: string) {
  if (lang === "ru") return path;
  if (path === "/") return "/kz";
  return path.startsWith("/?") ? `/kz${path.slice(1)}` : `/kz${path}`;
}

/** strip the /kz prefix from a visible URL path */
export const basePath = (path: string) => (path === "/kz" ? "/" : path.startsWith("/kz/") ? path.slice(3) : path);

export const LANG_LABEL: Record<Lang, { short: string; full: string; html: string; og: string }> = {
  ru: { short: "РУС", full: "Русский", html: "ru", og: "ru_KZ" },
  kz: { short: "ҚАЗ", full: "Қазақша", html: "kk", og: "kk_KZ" },
};
