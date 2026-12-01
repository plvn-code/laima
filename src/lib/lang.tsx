"use client";

import { createContext, useContext } from "react";
import { lp as lpath, tr as trans, type Lang } from "./i18n";

const Ctx = createContext<Lang>("ru");

export function LangProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return <Ctx.Provider value={lang}>{children}</Ctx.Provider>;
}

/** client components: const { lang, t, lp } = useLang(); t("рус", "қаз"); lp("/catalog") */
export function useLang() {
  const lang = useContext(Ctx);
  return { lang, t: (ru: string, kz: string) => trans(lang, ru, kz), lp: (p: string) => lpath(lang, p) };
}
