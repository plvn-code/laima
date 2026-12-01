import type { Metadata, Viewport } from "next";
import { Commissioner } from "next/font/google";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { StoreProvider } from "@/lib/store";
import { LangProvider } from "@/lib/lang";
import { Header } from "@/components/Header";
import { BagDrawer } from "@/components/BagDrawer";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { isLang, LANG_LABEL, LANGS, lp, tr, type Lang } from "@/lib/i18n";
import { site } from "@/lib/site";
import "../globals.css";

// onebyone.ua is set in TT Norms Pro (a paid font). Commissioner is its closest free twin; cyrillic-ext covers Kazakh (ә ғ қ ң ө ұ ү һ і).
const sans = Commissioner({ subsets: ["latin", "cyrillic", "cyrillic-ext"], weight: ["200", "300", "400", "500", "600"], variable: "--font-sans", display: "swap" });

type Params = Promise<{ lang: string }>;

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang: l } = await params;
  const lang = (isLang(l) ? l : "ru") as Lang;
  const description = tr(
    lang,
    "Laima — женская одежда, сшитая в Казахстане: платья из итальянского хлопка, вискозы, шёлка и льна, бархат, костюмы и ручная вязка. Шьём по вашим меркам. Доставка по всему Казахстану из Алматы.",
    "Laima — Қазақстанда тігілген әйелдер киімі: Италия мақтасынан, вискозасынан, жібегі мен зығырынан көйлектер, барқыт, костюмдер және қолмен тоқылған киімдер. Өз өлшеміңізге тігеміз. Алматыдан бүкіл Қазақстанға жеткіземіз.",
  );
  return {
    metadataBase: new URL(site.url),
    title: { default: tr(lang, "Laima — женская одежда · Made in Kazakhstan", "Laima — әйелдер киімі · Made in Kazakhstan"), template: "%s — Laima" },
    description,
    alternates: { languages: { ru: "/", kk: "/kz" } },
    openGraph: { title: tr(lang, "Laima — Made in Kazakhstan", "Laima — Made in Kazakhstan"), description, locale: LANG_LABEL[lang].og, type: "website", url: lp(lang, "/") },
    robots: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true" ? undefined : { index: false, follow: false },
  };
}

export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Params }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={LANG_LABEL[lang].html} className={sans.variable}>
      <body>
        <LangProvider lang={lang}>
          <StoreProvider>
            <a href="#main" className="skip">
              {tr(lang, "К содержанию", "Мазмұнға өту")}
            </a>
            <Suspense>
              <Header />
            </Suspense>
            <main id="main">{children}</main>
            <Footer lang={lang} />
            <BagDrawer />
            <Suspense>
              <Reveal />
            </Suspense>
          </StoreProvider>
        </LangProvider>
      </body>
    </html>
  );
}
