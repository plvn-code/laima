import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Wordmark } from "@/components/Brand";
import { IconInstagram, IconWhatsapp } from "@/components/Icons";
import { edImg } from "@/lib/catalog";
import { isLang, lp, tr, type Lang } from "@/lib/i18n";
import { site } from "@/lib/site";

type Params = Promise<{ lang: string }>;
const langOf = (l: string): Lang => (isLang(l) ? l : "ru");

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const lang = langOf((await params).lang);
  return {
    title: tr(lang, "О бренде", "Бренд туралы"),
    description: tr(
      lang,
      "Laima — бренд женской одежды из Алматы. Made in Kazakhstan, шьём по вашим меркам, участники модных показов MBFW и VisaFWA. Доставка по всему Казахстану.",
      "Laima — Алматыдағы әйелдер киімі бренді. Made in Kazakhstan, өз өлшеміңізге тігеміз, MBFW және VisaFWA сәндік көрсетілімдерінің қатысушысы. Бүкіл Қазақстан бойынша жеткізу.",
    ),
  };
}

const MOSAIC = ["DcqMhjWiDCe_0", "DcqMhjWiDCe_6", "DcqMhjWiDCe_2", "DcqMhjWiDCe_9", "DcqMhjWiDCe_14", "DcqMhjWiDCe_4"];

/** Copy assembled from the brand's own words (bio, captions, highlights). No invented history or founding year. */
export default async function AboutPage({ params }: { params: Params }) {
  const lang = langOf((await params).lang);
  const t = (ru: string, kz: string) => tr(lang, ru, kz);
  const FACTS = [
    { h: "Made in Kazakhstan", p: t("Каждую вещь шьём в Алматы.", "Әр затты Алматыда тігеміз.") },
    { h: t("По вашим меркам", "Өз өлшеміңізге"), p: t("Любую модель сошьём по индивидуальным меркам — во всех размерах.", "Кез келген модельді жеке өлшем бойынша, барлық өлшемде тігеміз.") },
    { h: "MBFW · VisaFWA", p: t("Участники модных показов.", "Сәндік көрсетілімдердің қатысушысы.") },
    { h: t("Ткани из Италии", "Италия маталары"), p: t("Хлопок, вискоза, шёлк, лён и креп-шифон — а ещё бархат, велюр и кашемир.", "Мақта, вискоза, жібек, зығыр және креп-шифон — сондай-ақ барқыт, велюр және кашемир.") },
  ];
  return (
    <div className="about">
      <section className="about-hero">
        <div className="about-hero-media">
          <Image src={edImg("DcqMhjWiDCe_13")} alt="" fill priority sizes="100vw" quality={85} className="about-img" />
        </div>
        <div className="about-hero-copy wrap">
          <h1 className="about-mast">
            <Wordmark />
          </h1>
          <p className="about-sub">Made in Kazakhstan · {t("Алматы", "Алматы")}</p>
        </div>
      </section>

      <section className="about-intro wrap" data-reveal>
        <p className="eyebrow">Laima Collection</p>
        <p className="statement-h">{t("Женская одежда, которую шьют в Алматы", "Алматыда тігілетін әйелдер киімі")}</p>
        <p className="about-text">
          {t(
            "Laima — онлайн-магазин и собственное производство женской одежды. Мы шьём платья из итальянского хлопка, вискозы, шёлка и льна, бархатные и велюровые модели, костюмы и вещи ручной вязки. Одна и та же модель бывает в разных тканях — и в разных ценовых категориях: разница только в ткани и её себестоимости. Подробно рассказываем о размерах и посадке, а любую модель сошьём по вашим меркам и доставим в любой город Казахстана.",
            "Laima — әйелдер киімінің онлайн-дүкені және өз өндірісі. Біз Италияның мақтасынан, вискозасынан, жібегі мен зығырынан көйлектер, барқыт және велюр модельдер, костюмдер мен қолмен тоқылған киімдер тігеміз. Бір модель әртүрлі матада — әртүрлі баға санатында болуы мүмкін: айырмашылығы тек матада және оның өзіндік құнында. Өлшемдер мен пішім туралы толық айтамыз, кез келген модельді өз өлшеміңізге тігіп, Қазақстанның кез келген қаласына жеткіземіз.",
          )}
        </p>
      </section>

      <section className="about-facts wrap" aria-label={t("О бренде", "Бренд туралы")}>
        {FACTS.map((f, i) => (
          <div key={f.h} className="about-fact" data-reveal style={{ "--d": `${i * 70}ms` } as React.CSSProperties}>
            <p className="about-fact-h">{f.h}</p>
            <p className="muted">{f.p}</p>
          </div>
        ))}
      </section>

      <section className="about-mosaic wrap" aria-label={t("Бархатная коллекция", "Барқыт коллекциясы")}>
        {MOSAIC.map((id, i) => (
          <div key={id} className="about-tile" data-reveal style={{ "--d": `${(i % 3) * 80}ms` } as React.CSSProperties}>
            <Image src={edImg(id)} alt="" fill sizes="(max-width: 760px) 50vw, 33vw" className="zoom-img" />
          </div>
        ))}
      </section>

      <section className="about-ctas wrap">
        <Link href={lp(lang, "/catalog")} className="btn btn-dark">
          {t("Смотреть каталог", "Каталогты көру")}
        </Link>
        <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">
          <IconWhatsapp /> WhatsApp
        </a>
        <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">
          <IconInstagram /> Instagram
        </a>
      </section>
    </div>
  );
}
