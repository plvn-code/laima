/** Brand facts — from Instagram @laima_co (bio, captions, highlights «Доставка», «Скидки», «Отзывы»).
 *  Bio: «Женская Одежда ОНЛАЙН МАГАЗИН · Made in Kazakhstan 🪡 +7-775-511-33-55 · Сошьем по Вашим меркам ·
 *  Участники модных показов MBFW и VisaFWA · г.Алматы · mssg.me/laimacollection».
 *  Highlights: work online only (no fitting); after full payment the order goes to a courier service (Казпочта
 *  or Рика) with a waybill for tracking; pickup in Almaty possible; no discounts — the same model is sewn in
 *  different fabrics at different prices; own size chart. Captions: «По всем вопросам — WhatsApp». */
export const site = {
  name: "Laima",
  full: "Laima Collection",
  city: { ru: "Алматы", kz: "Алматы" },
  phone: "+7 775 511 33 55",
  phoneHref: "tel:+77755113355",
  whatsapp: "77755113355",
  whatsappUrl: "https://wa.me/77755113355",
  instagram: "laima_co",
  instagramUrl: "https://www.instagram.com/laima_co/",
  linksUrl: "https://mssg.me/laimacollection",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3056",
};

export const waLink = (text: string) => `${site.whatsappUrl}?text=${encodeURIComponent(text)}`;
