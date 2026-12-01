"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { img, postUrl, type Product } from "@/lib/catalog";
import { colorsWord, money } from "@/lib/format";
import { useLang } from "@/lib/lang";
import { HELP_SIZE, MEASURE_SIZE, SIZE_LABEL } from "@/lib/order";
import { site, waLink } from "@/lib/site";
import { useStore } from "@/lib/store";
import { Price } from "@/components/Price";
import { IconArrow, IconCheck, IconClose, IconHeart, IconInstagram, IconRuler, IconWhatsapp } from "@/components/Icons";

const SET = "all";

export function ProductView({ product: p, crumbs }: { product: Product; crumbs: { href: string; label: string }[] }) {
  const { add, wishlist, toggleWish, ready } = useStore();
  const { lang, t, lp } = useLang();
  const hasParts = p.parts.length > 0;
  const setPrice = hasParts ? p.parts.reduce((s, x) => s + x.price, 0) : 0;
  const [part, setPart] = useState<string>(hasParts ? SET : "");
  const piece = p.parts.find((x) => x.id === part) ?? null;
  const sizes = piece ? piece.sizes : p.sizes;
  const price = hasParts ? (piece ? piece.price : setPrice) : p.price;

  const [size, setSize] = useState<string | null>(sizes.length === 1 ? sizes[0] : null);
  const [color, setColor] = useState<string>(p.colors.find((c) => c.photos.length)?.id ?? p.colors[0].id);
  const [warn, setWarn] = useState(false);
  const [slide, setSlide] = useState(0);
  const [zoom, setZoom] = useState<number | null>(null);
  const [showBar, setShowBar] = useState(false);
  const [added, setAdded] = useState(false);
  const gallery = useRef<HTMLDivElement>(null);
  const buyRef = useRef<HTMLDivElement>(null);
  const zoomRef = useRef<HTMLDivElement>(null);
  const current = p.colors.find((c) => c.id === color)!;
  const photos = current.photos.length ? current.photos : p.colors.find((c) => c.photos.length)!.photos;
  const wished = ready && wishlist.includes(p.slug);
  const sizeOptions = [...sizes, HELP_SIZE, MEASURE_SIZE];
  const sizeText = (s: string) => (SIZE_LABEL[s] ? SIZE_LABEL[s][lang] : s);

  const pickColor = (id: string) => {
    setColor(id);
    setSlide(0);
    gallery.current?.scrollTo({ left: 0, top: 0, behavior: "smooth" });
  };
  const pickPart = (id: string) => {
    setPart(id);
    const next = p.parts.find((x) => x.id === id)?.sizes ?? p.sizes;
    setSize((s) => (s && (next.includes(s) || s === HELP_SIZE || s === MEASURE_SIZE) ? s : next.length === 1 ? next[0] : null));
  };

  useEffect(() => {
    const el = buyRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setShowBar(!e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("is-locked", zoom !== null);
    if (zoom === null) return;
    const el = zoomRef.current;
    if (el) el.scrollLeft = zoom * el.clientWidth;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setZoom(null);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [zoom]);

  const onScroll = () => {
    const el = gallery.current;
    if (!el) return;
    setSlide(Math.round(el.scrollLeft / el.clientWidth));
  };

  const buy = () => {
    if (!size) {
      setWarn(true);
      document.getElementById("opts")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    if (hasParts && !piece) {
      p.parts.forEach((x, i) =>
        add({ slug: p.slug, part: x.id, price: x.price, size: x.sizes.includes(size) || size === HELP_SIZE || size === MEASURE_SIZE ? size : HELP_SIZE, color, photo: photos[0] }, i === p.parts.length - 1),
      );
    } else {
      add({ slug: p.slug, part: piece?.id ?? "", price: price ?? null, size, color, photo: photos[0] });
    }
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  };

  const waText = t(
    `Здравствуйте! Хочу заказать: ${p.name}${piece ? ` (${piece.name})` : ""}, ${current.name}${size ? `, размер: ${sizeText(size)}` : ""}. ${site.url}${lp(`/product/${p.slug}`)}`,
    `Сәлеметсіз бе! Тапсырыс бергім келеді: ${p.name}${piece ? ` (${piece.name})` : ""}, ${current.name}${size ? `, өлшем: ${sizeText(size)}` : ""}. ${site.url}${lp(`/product/${p.slug}`)}`,
  );

  return (
    <div className="pdp">
      <div className="pdp-gallery">
        <div key={color} className="pdp-track" ref={gallery} onScroll={onScroll} aria-label={`${t("Фото", "Фото")}: ${p.name}`}>
          {photos.map((id, i) => (
            <button key={id} className="pdp-shot" onClick={() => setZoom(i)} aria-label={`${t("Увеличить фото", "Фотоны үлкейту")} ${i + 1}`}>
              <Image src={img(id)} alt={i === 0 ? p.name : ""} fill priority={i === 0} sizes="(max-width: 960px) 100vw, 30vw" quality={85} className="pdp-img" />
            </button>
          ))}
        </div>
        {photos.length > 1 && (
          <div className="pdp-dots" aria-hidden>
            {photos.map((id, i) => (
              <i key={id} className={i === slide ? "is-on" : ""} />
            ))}
          </div>
        )}
      </div>

      <div className="pdp-info">
        <div className="pdp-sticky">
          <nav className="crumbs" aria-label={t("Навигация", "Навигация")}>
            {crumbs.map((c, i) => (
              <span key={c.href}>
                {i > 0 && <i>/</i>}
                <Link href={c.href}>{c.label}</Link>
              </span>
            ))}
          </nav>
          <p className="pdp-brand">{p.fabric}</p>
          <h1 className="pdp-name">{p.name}</h1>
          <Price price={price} className="pdp-price" />
          {hasParts && !piece && <p className="pdp-note">{t("Цена за весь комплект. Каждую вещь можно взять отдельно.", "Бүкіл жиынтықтың бағасы. Әр затты бөлек алуға болады.")}</p>}

          <div id="opts">
            {hasParts && (
              <div className="pdp-opt">
                <p className="pdp-label">{t("Что берёте", "Не аласыз")}</p>
                <div className="pdp-parts" role="radiogroup" aria-label={t("Вещь из комплекта", "Жиынтықтағы зат")}>
                  {[{ id: SET, name: t("Весь комплект", "Бүкіл жиынтық"), price: setPrice }, ...p.parts].map((x) => (
                    <button key={x.id} role="radio" aria-checked={part === x.id} className={`part${part === x.id ? " is-on" : ""}`} onClick={() => pickPart(x.id)}>
                      <span>{x.name}</span>
                      <span>{money(x.price)}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="pdp-opt">
              <p className="pdp-label">
                {t("Цвет", "Түсі")}: <b>{current.name}</b>
                {p.colors.length > 1 && (
                  <span className="pdp-cnt">
                    {p.colors.length} {colorsWord(p.colors.length, lang)}
                  </span>
                )}
              </p>
              <div className="swatches" role="radiogroup" aria-label={t("Цвет", "Түсі")}>
                {p.colors.map((c) => (
                  <button key={c.id} role="radio" aria-checked={color === c.id} aria-label={c.name} title={c.name} className={`swatch${color === c.id ? " is-on" : ""}`} onClick={() => pickColor(c.id)} style={{ "--c": c.hex } as React.CSSProperties}>
                    <i />
                  </button>
                ))}
              </div>
            </div>

            <div className="pdp-opt">
              <p className="pdp-label">
                {t("Размер", "Өлшем")} {warn && !size && <span className="warn">— {t("выберите размер", "өлшемді таңдаңыз")}</span>}
                <Link href={lp("/info/sizes")} className="pdp-guide">
                  <IconRuler /> {t("Размерная сетка", "Өлшемдер кестесі")}
                </Link>
              </p>
              <div className="pdp-sizes" role="radiogroup" aria-label={t("Размер", "Өлшем")}>
                {sizeOptions.map((s) => (
                  <button key={s} role="radio" aria-checked={size === s} className={`size${size === s ? " is-on" : ""}${SIZE_LABEL[s] && s !== "Стандарт" ? " is-help" : ""}`} onClick={() => (setSize(s), setWarn(false))}>
                    {sizeText(s)}
                  </button>
                ))}
              </div>
              {size === MEASURE_SIZE && <p className="pdp-note">{t("Сошьём по вашим меркам — после заказа уточним параметры в WhatsApp.", "Өз өлшеміңізге тігеміз — тапсырыстан кейін параметрлерді WhatsApp арқылы нақтылаймыз.")}</p>}
              {!sizes.length && size !== MEASURE_SIZE && <p className="pdp-note">{t("Размеры этой модели подскажем в WhatsApp — или сошьём по вашим меркам.", "Бұл модельдің өлшемдерін WhatsApp арқылы айтамыз — немесе өз өлшеміңізге тігеміз.")}</p>}
            </div>
          </div>

          <div className="pdp-buy" ref={buyRef}>
            <button className={`btn btn-dark btn-block${added ? " is-done" : ""}`} onClick={buy}>
              {added ? (
                <>
                  <IconCheck /> {t("Добавлено в корзину", "Себетке қосылды")}
                </>
              ) : (
                t("Добавить в корзину", "Себетке қосу")
              )}
            </button>
            <button className={`btn btn-line btn-square${wished ? " is-on" : ""}`} aria-label={wished ? t("Убрать из избранного", "Таңдаулылардан алып тастау") : t("В избранное", "Таңдаулыларға қосу")} aria-pressed={wished} onClick={() => toggleWish(p.slug)}>
              <IconHeart filled={wished} />
            </button>
          </div>
          <div className="pdp-links">
            <a href={waLink(waText)} target="_blank" rel="noopener noreferrer">
              <IconWhatsapp /> {t("Заказать в WhatsApp", "WhatsApp арқылы тапсырыс беру")}
            </a>
            <a href={postUrl(p.source)} target="_blank" rel="noopener noreferrer">
              <IconInstagram /> {t("Смотреть видео в Instagram", "Instagram-да бейнені көру")}
            </a>
          </div>

          <ul className="pdp-perks">
            <li>Made in Kazakhstan</li>
            <li>{t("Сошьём по вашим меркам", "Өз өлшеміңізге тігеміз")}</li>
            <li>{t("Доставка по всему Казахстану", "Бүкіл Қазақстан бойынша жеткізу")}</li>
          </ul>

          <p className="pdp-lead">{p.lead}</p>

          <div className="acc">
            <details open>
              <summary>{t("Детали", "Толығырақ")}</summary>
              <ul className="acc-list">
                <li>
                  {t("Ткань", "Мата")}: {p.fabric}
                </li>
                {p.sizes.length > 0 && (
                  <li>
                    {t("Размеры", "Өлшемдері")}: {p.sizes.map(sizeText).join(", ")}
                  </li>
                )}
                {p.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
                {p.colors.length > 1 && (
                  <li>
                    {t("Цвета", "Түстері")}: {p.colors.map((c) => c.name.toLowerCase()).join(", ")}
                  </li>
                )}
                {hasParts && p.parts.map((x) => <li key={x.id}>{`${x.name}: ${money(x.price)}`}</li>)}
              </ul>
            </details>
            <details>
              <summary>{t("Доставка и оплата", "Жеткізу және төлем")}</summary>
              <p>
                {t(
                  "Доставляем по всему Казахстану из Алматы: после полной оплаты передаём заказ в Казпочту или «Рику» и присылаем накладную для отслеживания. Можно забрать самостоятельно в Алматы.",
                  "Алматыдан бүкіл Қазақстанға жеткіземіз: толық төлемнен кейін тапсырысты Қазпоштаға немесе «Рикаға» беріп, бақылау үшін жүкқұжат жібереміз. Алматыда өзіңіз алып кетуге болады.",
                )}{" "}
                <Link href={lp("/info/delivery")}>{t("Подробнее", "Толығырақ")}</Link>
              </p>
            </details>
            <details>
              <summary>{t("Размер и пошив", "Өлшем және тігу")}</summary>
              <p>
                {t(
                  "Примерки нет — мы работаем онлайн. Подробно подскажем по размерам и посадке, а любую модель можем сшить по вашим меркам.",
                  "Өлшеп көру жоқ — біз онлайн жұмыс істейміз. Өлшем мен пішім бойынша толық кеңес береміз, кез келген модельді өз өлшеміңізге тіге аламыз.",
                )}{" "}
                <Link href={lp("/info/sizes")}>{t("Размерная сетка", "Өлшемдер кестесі")}</Link>
              </p>
            </details>
          </div>
        </div>
      </div>

      <div className={`buybar${showBar ? " is-on" : ""}`} aria-hidden={!showBar}>
        <div className="buybar-info">
          <span>{p.name}</span>
          <span>{[price !== null ? money(price) : t("цену уточним", "бағасын нақтылаймыз"), current.name, size ? sizeText(size) : null].filter(Boolean).join(" · ")}</span>
        </div>
        <button className="btn btn-dark" onClick={buy} tabIndex={showBar ? 0 : -1}>
          {added ? <IconCheck /> : t("В корзину", "Себетке")}
        </button>
      </div>

      {zoom !== null && (
        <div className="zoom" role="dialog" aria-modal="true" aria-label={t("Просмотр фото", "Фотоны қарау")}>
          <button className="zoom-x ico" aria-label={t("Закрыть", "Жабу")} onClick={() => setZoom(null)}>
            <IconClose />
          </button>
          <div className="zoom-track" ref={zoomRef}>
            {photos.map((id) => (
              <div key={id} className="zoom-item">
                <Image src={img(id)} alt="" fill sizes="100vw" quality={90} className="zoom-img-full" />
              </div>
            ))}
          </div>
          <p className="zoom-hint">
            {t("Листайте", "Парақтаңыз")} <IconArrow />
          </p>
        </div>
      )}
    </div>
  );
}
