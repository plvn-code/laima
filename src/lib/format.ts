import type { Lang } from "./i18n";

/** 65 000 ₸ */
export const money = (n: number) => `${n.toLocaleString("ru-RU").replace(/\s|,/g, " ")} ₸`;
export const priceAsk = (lang: Lang) => (lang === "kz" ? "Бағасын нақтылаңыз" : "Цену уточняйте");

/** ru: 1 вещь / 2 вещи / 5 вещей; kz: 3 зат */
export function things(n: number, lang: Lang) {
  if (lang === "kz") return `${n} зат`;
  const m10 = n % 10;
  const m100 = n % 100;
  const w = m10 === 1 && m100 !== 11 ? "вещь" : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? "вещи" : "вещей";
  return `${n} ${w}`;
}

/** ru: 1 модель / 2 модели / 5 моделей; kz: 5 модель */
export function models(n: number, lang: Lang) {
  if (lang === "kz") return `${n} модель`;
  const m10 = n % 10;
  const m100 = n % 100;
  const w = m10 === 1 && m100 !== 11 ? "модель" : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? "модели" : "моделей";
  return `${n} ${w}`;
}

export function colorsWord(n: number, lang: Lang) {
  if (lang === "kz") return "түс";
  const m10 = n % 10;
  const m100 = n % 100;
  return m10 === 1 && m100 !== 11 ? "цвет" : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? "цвета" : "цветов";
}
