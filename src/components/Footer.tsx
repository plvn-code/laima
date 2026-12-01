import Link from "next/link";
import { categories } from "@/lib/catalog";
import { lp, tr, type Lang } from "@/lib/i18n";
import { site } from "@/lib/site";
import { Wordmark } from "./Brand";
import { IconInstagram, IconPhone, IconWhatsapp } from "./Icons";

export function Footer({ lang }: { lang: Lang }) {
  const t = (ru: string, kz: string) => tr(lang, ru, kz);
  const L = (p: string) => lp(lang, p);
  return (
    <footer className="ftr">
      <div className="ftr-cta wrap">
        <p className="eyebrow">{t("Личная консультация", "Жеке кеңес")}</p>
        <p className="ftr-cta-h">{t("Подберём размер и ткань", "Өлшем мен матаны таңдаймыз")}</p>
        <p className="muted">{t("Напишите параметры и рост — подскажем размер или сошьём по вашим меркам.", "Параметрлеріңіз бен бойыңызды жазыңыз — өлшемді айтамыз немесе өз өлшеміңізге тігеміз.")}</p>
        <div className="ftr-cta-row">
          <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
            <IconWhatsapp /> WhatsApp
          </a>
          <a href={site.phoneHref} className="btn btn-line">
            <IconPhone /> {site.phone}
          </a>
        </div>
      </div>

      <div className="ftr-grid wrap">
        <nav className="ftr-col" aria-label={t("Каталог", "Каталог")}>
          <p className="ftr-h">{t("Каталог", "Каталог")}</p>
          <Link href={L("/catalog?c=new")}>{t("Новинки", "Жаңалықтар")}</Link>
          {categories().map((c) => (
            <Link key={c.id} href={L(`/catalog?c=${c.id}`)}>
              {c.name[lang]}
            </Link>
          ))}
          <Link href={L("/catalog")}>{t("Весь каталог", "Барлық каталог")}</Link>
        </nav>
        <nav className="ftr-col" aria-label={t("Покупателям", "Сатып алушыларға")}>
          <p className="ftr-h">{t("Покупателям", "Сатып алушыларға")}</p>
          <Link href={L("/info/how-to-order")}>{t("Как заказать", "Қалай тапсырыс беру")}</Link>
          <Link href={L("/info/delivery")}>{t("Доставка и оплата", "Жеткізу және төлем")}</Link>
          <Link href={L("/info/sizes")}>{t("Размерная сетка", "Өлшемдер кестесі")}</Link>
          <Link href={L("/info/contacts")}>{t("Контакты", "Байланыс")}</Link>
          <Link href={L("/wishlist")}>{t("Избранное", "Таңдаулылар")}</Link>
        </nav>
        <div className="ftr-col">
          <p className="ftr-h">Laima</p>
          <Link href={L("/about")}>{t("О бренде", "Бренд туралы")}</Link>
          <span>{t("Алматы · доставка по Казахстану", "Алматы · Қазақстан бойынша жеткізу")}</span>
          <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer">
            <IconWhatsapp /> {site.phone}
          </a>
          <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
            <IconInstagram /> @{site.instagram}
          </a>
          <span className="ftr-langs">
            <Link href="/" hrefLang="ru" className={lang === "ru" ? "is-on" : ""}>
              Русский
            </Link>
            <Link href="/kz" hrefLang="kk" className={lang === "kz" ? "is-on" : ""}>
              Қазақша
            </Link>
          </span>
        </div>
      </div>

      <div className="ftr-end">
        <Wordmark className="ftr-logo" />
        <p className="ftr-sign">Made in Kazakhstan</p>
        <p className="ftr-copy">© {new Date().getFullYear()} Laima Collection · {t("Алматы", "Алматы")}</p>
      </div>
    </footer>
  );
}
