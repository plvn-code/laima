import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { INFO } from "@/lib/info";
import { isLang, LANGS, lp, tr, type Lang } from "@/lib/i18n";
import { site } from "@/lib/site";
import { IconInstagram, IconPhone, IconWhatsapp } from "@/components/Icons";

type Params = Promise<{ lang: string; slug: string }>;

export function generateStaticParams() {
  return LANGS.flatMap((lang) => Object.keys(INFO).map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang: l, slug } = await params;
  const lang: Lang = isLang(l) ? l : "ru";
  const page = INFO[slug];
  return page ? { title: page.title[lang], description: page.lead[lang] } : {};
}

export default async function InfoPage({ params }: { params: Params }) {
  const { lang: l, slug } = await params;
  const lang: Lang = isLang(l) ? l : "ru";
  const t = (ru: string, kz: string) => tr(lang, ru, kz);
  const page = INFO[slug];
  if (!page) notFound();

  return (
    <div className="wrap page info">
      <nav className="info-nav" aria-label={t("Покупателям", "Сатып алушыларға")}>
        {Object.entries(INFO).map(([s, p]) => (
          <Link key={s} href={lp(lang, `/info/${s}`)} className={s === slug ? "is-on" : ""} aria-current={s === slug ? "page" : undefined}>
            {p.title[lang]}
          </Link>
        ))}
      </nav>
      <article className="info-body">
        <header className="page-head">
          <p className="eyebrow">{t("Покупателям", "Сатып алушыларға")}</p>
          <h1 className="h-xl">{page.title[lang]}</h1>
          <p className="info-lead">{page.lead[lang]}</p>
        </header>
        {page.blocks.map((b) => (
          <section key={b.h.ru} className="info-block" data-reveal>
            <h2>{b.h[lang]}</h2>
            {b.p.length > 2 ? (
              <ul>
                {b.p.map((x) => (
                  <li key={x.ru}>{x[lang]}</li>
                ))}
              </ul>
            ) : (
              b.p.map((x) => <p key={x.ru}>{x[lang]}</p>)
            )}
          </section>
        ))}
        {page.table && (
          <section className="info-block">
            <h2>{t("Наша сетка", "Біздің кесте")}</h2>
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    {page.table.head.map((h) => (
                      <th key={h.ru}>{h[lang]}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {page.table.rows.map((r) => (
                    <tr key={r[0]}>
                      {r.map((c, i) => (i === 0 ? <th key={i}>{c}</th> : <td key={i}>{c}</td>))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
        {page.note && <p className="muted small">{page.note[lang]}</p>}
        <div className="info-ctas">
          <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
            <IconWhatsapp /> {t("Написать в WhatsApp", "WhatsApp-қа жазу")}
          </a>
          <a href={site.phoneHref} className="btn btn-line">
            <IconPhone /> {site.phone}
          </a>
          <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">
            <IconInstagram /> @{site.instagram}
          </a>
        </div>
      </article>
    </div>
  );
}
