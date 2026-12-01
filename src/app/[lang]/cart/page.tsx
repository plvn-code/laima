import type { Metadata } from "next";
import { CartView } from "./CartView";
import { isLang, tr } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: tr(isLang(lang) ? lang : "ru", "Корзина", "Себет") };
}

export default function Page() {
  return <CartView />;
}
