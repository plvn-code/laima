"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { categories, img } from "@/lib/catalog";
import { basePath, LANG_LABEL, LANGS, lp as lpath } from "@/lib/i18n";
import { useLang } from "@/lib/lang";
import { site } from "@/lib/site";
import { useStore } from "@/lib/store";
import { IconBag, IconChevron, IconClose, IconHeart, IconInstagram, IconPhone, IconSearch, IconWhatsapp } from "./Icons";
import { Wordmark } from "./Brand";

const NOTES = [
  ["Made in Kazakhstan · шьём в Алматы", "Made in Kazakhstan · Алматыда тігеміз"],
  ["Сошьём по вашим меркам", "Өз өлшеміңізге тігеміз"],
  ["Доставка по всему Казахстану", "Бүкіл Қазақстан бойынша жеткізу"],
  ["Участники показов MBFW и VisaFWA", "MBFW және VisaFWA сәндік көрсетілімдерінің қатысушысы"],
] as const;
const NAV = [
  { href: "/catalog?c=new", label: ["Новинки", "Жаңалықтар"] },
  { href: "/catalog?c=dresses", label: ["Платья", "Көйлектер"] },
  { href: "/catalog?c=velvet", label: ["Бархат", "Барқыт"] },
] as const;
const NAV_R = [
  { href: "/catalog", label: ["Каталог", "Каталог"] },
  { href: "/about", label: ["О бренде", "Бренд туралы"] },
] as const;

/** РУС / ҚАЗ — the same page in the other language */
export function LangSwitch({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  const { lang } = useLang();
  const pathname = usePathname();
  const sp = useSearchParams();
  const base = basePath(pathname);
  const qs = sp.toString();
  return (
    <nav className={`langs ${className}`} aria-label="Язык / Тіл">
      {LANGS.filter((l) => !compact || l !== lang).map((l) => (
        <Link key={l} href={lpath(l, `${base}${qs ? `?${qs}` : ""}`)} className={l === lang ? "is-on" : ""} aria-current={l === lang ? "true" : undefined} hrefLang={LANG_LABEL[l].html} lang={LANG_LABEL[l].html}>
          {LANG_LABEL[l].short}
        </Link>
      ))}
    </nav>
  );
}

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { count, openBag, wishlist, ready } = useStore();
  const { lang, t, lp } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menu, setMenu] = useState(false);
  const [note, setNote] = useState(0);
  const [q, setQ] = useState("");
  const overHero = basePath(pathname) === "/";

  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 400 && y > last + 4 ? true : y < last - 4 ? false : (h) => h);
      last = y;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setNote((n) => (n + 1) % NOTES.length), 4200);
    return () => window.clearInterval(t);
  }, []);

  useEffect(() => setMenu(false), [pathname]);

  useEffect(() => {
    document.documentElement.classList.toggle("is-menu", menu);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [menu]);

  const solid = !overHero || scrolled || menu;

  return (
    <>
      <div className="note" aria-live="off">
        {NOTES.map((n, i) => (
          <span key={n[0]} className={i === note ? "is-on" : ""} aria-hidden={i !== note}>
            {t(n[0], n[1])}
          </span>
        ))}
      </div>

      <header className={`hdr${solid ? " is-solid" : ""}${hidden && !menu ? " is-hidden" : ""}`}>
        <div className="hdr-row">
          <div className="hdr-left">
            <button className="burger" aria-label={menu ? t("Закрыть меню", "Мәзірді жабу") : t("Меню", "Мәзір")} aria-expanded={menu} onClick={() => setMenu((v) => !v)}>
              <span />
              <span />
            </button>
            <LangSwitch className="show-s" compact />
            <nav className="hdr-nav" aria-label={t("Основное меню", "Негізгі мәзір")}>
              {NAV.map((n) => (
                <Link key={n.href} href={lp(n.href)}>
                  {t(n.label[0], n.label[1])}
                </Link>
              ))}
            </nav>
          </div>

          <Link href={lp("/")} className="hdr-logo" aria-label={t("Laima — на главную", "Laima — басты бетке")}>
            <Wordmark />
          </Link>

          <div className="hdr-right">
            <nav className="hdr-nav" aria-label={t("Дополнительно", "Қосымша")}>
              {NAV_R.map((n) => (
                <Link key={n.href} href={lp(n.href)}>
                  {t(n.label[0], n.label[1])}
                </Link>
              ))}
            </nav>
            <LangSwitch className="hide-s" />
            <button className="ico hide-s" aria-label={t("Поиск", "Іздеу")} onClick={() => setMenu(true)}>
              <IconSearch />
            </button>
            <Link href={lp("/wishlist")} className="ico hide-xs" aria-label={t("Избранное", "Таңдаулылар")}>
              <IconHeart />
              {ready && wishlist.length > 0 && <i className="dot">{wishlist.length}</i>}
            </Link>
            <button className="ico" aria-label={`${t("Корзина", "Себет")}: ${count}`} onClick={openBag}>
              <IconBag />
              {ready && count > 0 && <i className="dot">{count}</i>}
            </button>
          </div>
        </div>
      </header>

      <div className={`menu${menu ? " is-open" : ""}`} aria-hidden={!menu} inert={!menu}>
        <button className="menu-scrim" tabIndex={-1} aria-label={t("Закрыть меню", "Мәзірді жабу")} onClick={() => setMenu(false)} />
        <aside
          className="menu-panel"
          role="dialog"
          aria-modal="true"
          aria-label={t("Меню", "Мәзір")}
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) setMenu(false);
          }}
        >
          <div className="menu-top">
            <button className="ico" aria-label={t("Закрыть меню", "Мәзірді жабу")} onClick={() => setMenu(false)}>
              <IconClose />
            </button>
            <Wordmark className="menu-logo" />
            <LangSwitch />
          </div>

          <form
            className="menu-search"
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              router.push(lp(`/catalog${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ""}`));
              setMenu(false);
            }}
          >
            <IconSearch />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("Платье, бархат, лён…", "Көйлек, барқыт, зығыр…")} aria-label={t("Поиск по каталогу", "Каталог бойынша іздеу")} enterKeyHint="search" />
          </form>

          <nav className="menu-links" aria-label={t("Категории", "Санаттар")}>
            <Link href={lp("/catalog?c=new")} className="menu-link is-text">
              {t("Новинки", "Жаңалықтар")}
              <IconChevron />
            </Link>
            {categories().map((c, i) => (
              <Link key={c.id} href={lp(`/catalog?c=${c.id}`)} className="menu-link" style={{ "--i": i } as React.CSSProperties}>
                <span className="menu-thumb">
                  <Image src={img(c.cover)} alt="" fill sizes="48px" />
                </span>
                {c.name[lang]}
                <IconChevron />
              </Link>
            ))}
            <Link href={lp("/catalog")} className="menu-link is-text is-all">
              {t("Весь каталог", "Барлық каталог")}
              <IconChevron />
            </Link>
          </nav>

          <div className="menu-sub">
            <Link href={lp("/about")}>{t("О бренде", "Бренд туралы")}</Link>
            <Link href={lp("/info/how-to-order")}>{t("Как заказать", "Қалай тапсырыс беру")}</Link>
            <Link href={lp("/info/delivery")}>{t("Доставка и оплата", "Жеткізу және төлем")}</Link>
            <Link href={lp("/info/sizes")}>{t("Размерная сетка", "Өлшемдер кестесі")}</Link>
            <Link href={lp("/info/contacts")}>{t("Контакты", "Байланыс")}</Link>
            <Link href={lp("/wishlist")}>{t("Избранное", "Таңдаулылар")}</Link>
          </div>

          <div className="menu-contact">
            <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-dark btn-block">
              <IconWhatsapp /> {t("Написать в WhatsApp", "WhatsApp-қа жазу")}
            </a>
            <a href={site.phoneHref} className="menu-row">
              <IconPhone /> {site.phone}
            </a>
            <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="menu-row">
              <IconInstagram /> @{site.instagram}
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
