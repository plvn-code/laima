import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Rail } from "@/components/Rail";
import { Reels } from "@/components/Reels";
import { IconArrow, IconPhone, IconWhatsapp } from "@/components/Icons";
import { categories, edImg, img, inCat, newIn, toCard } from "@/lib/catalog";
import { isLang, lp, tr, type Lang } from "@/lib/i18n";
import { site } from "@/lib/site";

/** Real client messages from the highlight «Отзывы» — quoted in the language the client wrote in. */
const REVIEWS = [
  { text: "Вчера получила свою двойку. Она шикарная, а ткань супер. Тело дышит.", lang: "ru" },
  { text: "Мен көйлегімді алдым. Уақытында келді, әдемі нежный көйлек екен. Размері кушті болды.", lang: "kk" },
  { text: "Привезли костюмы, спасибо большое, они такие классные, мягкие, красивые! Размер подошёл идеально.", lang: "ru" },
  { text: "Тапсырысымды алдым. Үлкен рақмет! Қандай керемет! Өте сапалы тігілген.", lang: "kk" },
] as const;

const FABRIC_ROW = [
  ["Итальянский хлопок", "Италия мақтасы"],
  ["Вискоза", "Вискоза"],
  ["Шёлк", "Жібек"],
  ["Лён", "Зығыр"],
  ["Бархат", "Барқыт"],
  ["Кашемир", "Кашемир"],
] as const;

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: l } = await params;
  const lang: Lang = isLang(l) ? l : "ru";
  const t = (ru: string, kz: string) => tr(lang, ru, kz);
  const L = (p: string) => lp(lang, p);
  const fresh = newIn(lang).map(toCard);
  const velvet = inCat("velvet", lang).map(toCard);
  const reels = [
    { src: "/video/DfOy9looZv4.mp4", poster: "DfOy9looZv4_f1", slug: "plate-barhat-na-zapah-volany", name: t("Бархат с воланами", "Воланды барқыт") },
    { src: "/video/Db8LCRmoit5.mp4", poster: "Db8LCRmoit5_f5", slug: "plate-hlopok-limony", name: t("Платье с лимонами", "Лимон өрнекті көйлек") },
    { src: "/video/DgXtrJDoKkj.mp4", poster: "DgXtrJDoKkj_f2", slug: "plate-rubashka-belyi-vorotnik", name: t("Белый воротник", "Ақ жаға") },
    { src: "/video/DdEtBL7owvI.mp4", poster: "DdEtBL7owvI_f0", slug: "dvoika-len-kupra", name: t("Двойка из льна", "Зығыр жиынтық") },
  ];

  return (
    <>
      <Hero />

      <section className="sec" aria-labelledby="new-h">
        <header className="lux-head wrap" data-reveal>
          <p className="eyebrow">{t("Только что сшили", "Жаңа ғана тігілді")}</p>
          <h2 id="new-h" className="h-l">
            {t("Новинки", "Жаңалықтар")}
          </h2>
          <Link href={L("/catalog?c=new")} className="lux-link">
            {t("Все новинки", "Барлық жаңалықтар")}
          </Link>
        </header>
        <Rail cards={fresh} label={t("Новинки", "Жаңалықтар")} />
      </section>

      <section className="sec sec-tight" aria-labelledby="cat-h">
        <header className="lux-head wrap" data-reveal>
          <p className="eyebrow">{t("Каталог", "Каталог")}</p>
          <h2 id="cat-h" className="h-l">
            {t("Выбрать категорию", "Санатты таңдау")}
          </h2>
        </header>
        <div className="tiles tiles-4 wrap">
          {categories().map((c, i) => (
            <Link key={c.id} href={L(`/catalog?c=${c.id}`)} className="tile" data-reveal style={{ "--d": `${(i % 4) * 70}ms` } as React.CSSProperties}>
              <span className="tile-media">
                <Image src={img(c.cover)} alt="" fill sizes="(max-width: 760px) 50vw, 25vw" className="zoom-img" />
              </span>
              <span className="tile-name">{c.name[lang]}</span>
              <span className="tile-dept">{c.lead[lang]}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="edit" aria-labelledby="velvet-h">
        <div className="edit-media">
          <div className="edit-shot">
            <Image src={edImg("DcqMhjWiDCe_5")} alt={t("Бархатное платье с кружевом", "Шілтерлі барқыт көйлек")} fill sizes="(max-width: 760px) 100vw, 34vw" className="zoom-img" />
          </div>
          <div className="edit-shot hide-s">
            <Image src={edImg("DcqMhjWiDCe_11")} alt="" fill sizes="25vw" className="zoom-img" />
          </div>
        </div>
        <div className="edit-copy" data-reveal>
          <p className="eyebrow">{t("Принимаем заказы", "Тапсырыс қабылдаймыз")}</p>
          <h2 id="velvet-h" className="h-l">
            {t("Бархатный сезон", "Барқыт маусымы")}
          </h2>
          <p className="edit-lead">
            {t(
              "Самые лучшие бархатные изделия — у нас. Платья с кружевом, воланами и белыми воротниками: шьём в Алматы во всех размерах, от 97 500 до 115 000 ₸.",
              "Ең жақсы барқыт бұйымдар — бізде. Шілтерлі, воланды, ақ жағалы көйлектер: Алматыда барлық өлшемде тігеміз, 97 500-ден 115 000 ₸-ге дейін.",
            )}
          </p>
          <Link href={L("/catalog?c=velvet")} className="btn btn-line">
            {t("Смотреть бархат", "Барқытты көру")}
          </Link>
        </div>
      </section>

      <section className="sec" aria-label={t("Бархат и велюр", "Барқыт және велюр")}>
        <Rail cards={velvet} label={t("Бархат и велюр", "Барқыт және велюр")} />
      </section>

      <section className="statement" aria-label="Made in Kazakhstan">
        <div className="wrap" data-reveal>
          <p className="eyebrow">Made in Kazakhstan</p>
          <p className="statement-h">
            {t("Шьём в Алматы — и сошьём по вашим меркам", "Алматыда тігеміз — және өз өлшеміңізге тігіп береміз")}
          </p>
          <p className="statement-sub">{t("Участники модных показов MBFW и VisaFWA", "MBFW және VisaFWA сәндік көрсетілімдерінің қатысушысы")}</p>
          <p className="statement-row">
            {FABRIC_ROW.map((f) => (
              <span key={f[0]}>{t(f[0], f[1])}</span>
            ))}
          </p>
        </div>
      </section>

      <section className="sec sec-soft" aria-labelledby="reels-h">
        <header className="lux-head wrap" data-reveal>
          <p className="eyebrow">@{site.instagram}</p>
          <h2 id="reels-h" className="h-l">
            {t("Laima в движении", "Laima қозғалыста")}
          </h2>
          <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="lux-link">
            {t("Больше в Instagram", "Instagram-да көбірек")}
          </a>
        </header>
        <Reels items={reels} />
      </section>

      <section className="sec reviews" aria-labelledby="rev-h">
        <header className="lux-head wrap" data-reveal>
          <p className="eyebrow">{t("Наши клиентки", "Біздің клиенттер")}</p>
          <h2 id="rev-h" className="h-l">
            {t("Отзывы", "Пікірлер")}
          </h2>
        </header>
        <div className="rev-grid wrap">
          {REVIEWS.map((r, i) => (
            <figure key={i} className="rev" data-reveal style={{ "--d": `${(i % 4) * 80}ms` } as React.CSSProperties}>
              <blockquote lang={r.lang}>«{r.text}»</blockquote>
              <figcaption>{t("Клиентка Laima", "Laima клиенті")}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="shop" aria-labelledby="shop-h">
        <div className="shop-media">
          <Image src={edImg("DcqMhjWiDCe_10")} alt={t("Платье Laima с кружевным воротником", "Шілтер жағалы Laima көйлегі")} fill sizes="(max-width: 760px) 100vw, 50vw" className="zoom-img" />
        </div>
        <div className="shop-copy" data-reveal>
          <p className="eyebrow">{t("Онлайн-магазин", "Онлайн-дүкен")}</p>
          <h2 id="shop-h" className="h-l">
            {t("Заказ в два сообщения", "Екі хабарламамен тапсырыс")}
          </h2>
          <dl className="shop-facts">
            <div>
              <dt>{t("Где", "Қайда")}</dt>
              <dd>{t("Алматы · доставка по всему Казахстану", "Алматы · бүкіл Қазақстан бойынша жеткізу")}</dd>
            </div>
            <div>
              <dt>{t("Доставка", "Жеткізу")}</dt>
              <dd>{t("Казпочта или «Рика», накладная для отслеживания. Самовывоз в Алматы.", "Қазпошта немесе «Рика», бақылауға арналған жүкқұжат. Алматыда өзіңіз алып кету.")}</dd>
            </div>
            <div>
              <dt>WhatsApp</dt>
              <dd>
                <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer">
                  {site.phone}
                </a>
              </dd>
            </div>
          </dl>
          <div className="shop-ctas">
            <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
              <IconWhatsapp /> {t("Написать в WhatsApp", "WhatsApp-қа жазу")}
            </a>
            <a href={site.phoneHref} className="btn btn-line">
              <IconPhone /> {t("Позвонить", "Қоңырау шалу")}
            </a>
          </div>
          <Link href={L("/info/how-to-order")} className="lux-link">
            {t("Как заказать", "Қалай тапсырыс беру")} <IconArrow />
          </Link>
        </div>
      </section>
    </>
  );
}
