import type { Metadata } from "next";
import { WishlistGrid } from "./WishlistGrid";
import { products, toCard } from "@/lib/catalog";
import { isLang, tr, type Lang } from "@/lib/i18n";

type Params = Promise<{ lang: string }>;
const langOf = (l: string): Lang => (isLang(l) ? l : "ru");

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  return { title: tr(langOf((await params).lang), "Избранное", "Таңдаулылар") };
}

export default async function WishlistPage({ params }: { params: Params }) {
  const lang = langOf((await params).lang);
  return (
    <div className="wrap page">
      <header className="page-head">
        <p className="eyebrow">Laima</p>
        <h1 className="h-xl">{tr(lang, "Избранное", "Таңдаулылар")}</h1>
      </header>
      <WishlistGrid cards={products(lang).map(toCard)} />
    </div>
  );
}
