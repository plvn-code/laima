"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { edImg } from "@/lib/catalog";
import { useLang } from "@/lib/lang";

/** Three stories: the velvet campaign shoot (their carousel), Italian cotton dresses from the reels,
 *  «Made in Kazakhstan · сошьём по меркам». Phones: one frame fills the screen; desktop: a triptych per slide. */
const SLIDES = [
  {
    frames: ["DcqMhjWiDCe_8", "DcqMhjWiDCe_3", "DcqMhjWiDCe_12"],
    kicker: ["Новая коллекция", "Жаңа коллекция"],
    title: ["Бархатный сезон", "Барқыт маусымы"],
    href: "/catalog?c=velvet",
    cta: ["Смотреть бархат", "Барқытты көру"],
  },
  {
    frames: ["Db8LCRmoit5_f5", "DcoS78uI-Sn_f5", "DbiPMeCoTIh_f6"],
    kicker: ["Хлопок · шёлк · лён из Италии", "Италия мақтасы · жібек · зығыр"],
    title: ["Платья", "Көйлектер"],
    href: "/catalog?c=dresses",
    cta: ["Выбрать платье", "Көйлек таңдау"],
  },
  {
    frames: ["DfOy9looZv4_f5", "DgXtrJDoKkj_f2", "DdMWRJ4oQDC_f5"],
    kicker: ["Made in Kazakhstan", "Made in Kazakhstan"],
    title: ["Сошьём по вашим меркам", "Өз өлшеміңізге тігеміз"],
    href: "/about",
    cta: ["О бренде", "Бренд туралы"],
  },
] as const;
const MS = 6500;

export function Hero() {
  const [i, setI] = useState(0);
  const { t, lp } = useLang();
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setI((v) => (v + 1) % SLIDES.length), MS);
    return () => window.clearTimeout(t);
  }, [i, paused]);

  // swipe on phones
  const [x0, setX0] = useState<number | null>(null);
  const go = (d: number) => setI((v) => (v + d + SLIDES.length) % SLIDES.length);

  return (
    <section
      className="hero"
      aria-label={t("Laima — женская одежда", "Laima — әйелдер киімі")}
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onTouchStart={(e) => setX0(e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (x0 === null) return;
        const dx = e.changedTouches[0].clientX - x0;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        setX0(null);
      }}
    >
      <div className="hero-stage">
        {SLIDES.map((s, k) => (
          <div key={k} className={`hero-slide${k === i ? " is-on" : ""}`} aria-hidden={k !== i}>
            {s.frames.map((f, n) => (
              <div key={f} className="hero-frame">
                <Image
                  src={edImg(f)}
                  alt={n === 0 ? t(s.title[0], s.title[1]) : ""}
                  fill
                  priority={k === 0 && n === 0}
                  loading={k === 0 ? "eager" : undefined}
                  sizes={n === 0 ? "(max-width: 760px) 100vw, 34vw" : "(max-width: 760px) 1px, 34vw"}
                  quality={85}
                  className="hero-img"
                />
              </div>
            ))}
          </div>
        ))}
        <div className="hero-shade" />
      </div>

      <div className="hero-copy">
        <h1 className="sr-only">{t("Laima — женская одежда, сшитая в Казахстане. Алматы, доставка по всему Казахстану", "Laima — Қазақстанда тігілген әйелдер киімі. Алматы, бүкіл Қазақстан бойынша жеткізу")}</h1>

        <div className="hero-bar">
          <div key={i} className="hero-text">
            <p className="hero-kicker">{t(SLIDES[i].kicker[0], SLIDES[i].kicker[1])}</p>
            <p className="hero-title">{t(SLIDES[i].title[0], SLIDES[i].title[1])}</p>
            <Link href={lp(SLIDES[i].href)} className="hero-cta">
              {t(SLIDES[i].cta[0], SLIDES[i].cta[1])}
            </Link>
          </div>
          <div className="hero-dots" role="tablist" aria-label={t("Слайды", "Слайдтар")}>
            {SLIDES.map((s, k) => (
              <button key={k} role="tab" aria-selected={k === i} aria-label={t(s.title[0], s.title[1])} className={k === i ? "is-on" : ""} onClick={() => setI(k)} style={{ "--ms": `${MS}ms` } as React.CSSProperties}>
                <i key={k === i ? `on-${i}` : "off"} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
