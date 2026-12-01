import type { Metadata } from "next";
import { CheckoutForm } from "./CheckoutForm";
import { isLang, tr } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: tr(isLang(lang) ? lang : "ru", "Оформление заказа", "Тапсырыс беру"), robots: { index: false } };
}

export default function Page() {
  return <CheckoutForm />;
}
