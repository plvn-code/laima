import type { T2 } from "./i18n";

/** Delivery (highlight «Доставка»): after full payment the order goes to a courier service — Казпочта or Рика —
 *  with a waybill for tracking; or pickup in Almaty. */
export const DELIVERY: { id: string; label: T2; hint: T2; place: T2; pickup?: boolean }[] = [
  { id: "kazpost", label: { ru: "Казпочта", kz: "Қазпошта" }, hint: { ru: "Индекс и адрес", kz: "Индекс және мекенжай" }, place: { ru: "050000, ул. Абая, 10, кв. 5", kz: "050000, Абай к-сі, 10, 5-пәтер" } },
  { id: "rika", label: { ru: "Курьерская служба «Рика»", kz: "«Рика» курьерлік қызметі" }, hint: { ru: "Адрес доставки", kz: "Жеткізу мекенжайы" }, place: { ru: "ул. Абая, 10, кв. 5", kz: "Абай к-сі, 10, 5-пәтер" } },
  { id: "pickup", label: { ru: "Самовывоз в Алматы", kz: "Алматыда өзіңіз алып кету" }, hint: { ru: "", kz: "" }, place: { ru: "", kz: "" }, pickup: true },
];

export const CONTACT: { id: string; label: T2 }[] = [
  { id: "whatsapp", label: { ru: "WhatsApp", kz: "WhatsApp" } },
  { id: "telegram", label: { ru: "Telegram", kz: "Telegram" } },
  { id: "instagram", label: { ru: "Instagram", kz: "Instagram" } },
  { id: "phone", label: { ru: "Звонок", kz: "Қоңырау" } },
];

/** size options besides the real ones */
export const HELP_SIZE = "help";
export const MEASURE_SIZE = "measure";
export const SIZE_LABEL: Record<string, T2> = {
  [HELP_SIZE]: { ru: "Подберите мне", kz: "Таңдап беріңіз" },
  [MEASURE_SIZE]: { ru: "По моим меркам", kz: "Өз өлшемім бойынша" },
  Стандарт: { ru: "Стандарт", kz: "Стандарт" },
};
