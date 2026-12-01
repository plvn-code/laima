"use client";

import Link from "next/link";
import { BagLines, BagTotal } from "@/components/BagDrawer";
import { things } from "@/lib/format";
import { useLang } from "@/lib/lang";
import { useStore } from "@/lib/store";

export function CartView() {
  const { bag, count, ready } = useStore();
  const { lang, t, lp } = useLang();
  return (
    <div className="wrap page">
      <header className="page-head">
        <p className="eyebrow">{ready && count > 0 ? things(count, lang) : "Laima"}</p>
        <h1 className="h-xl">{t("Корзина", "Себет")}</h1>
      </header>
      {ready && bag.length === 0 ? (
        <div className="empty">
          <p className="h-s">{t("Здесь пока пусто", "Мұнда әзірге бос")}</p>
          <p className="muted">{t("Загляните в новинки или бархатную коллекцию.", "Жаңалықтарды немесе барқыт коллекциясын қараңыз.")}</p>
          <Link href={lp("/catalog?c=new")} className="btn btn-dark">
            {t("Новинки", "Жаңалықтар")}
          </Link>
        </div>
      ) : (
        <div className="cart">
          <BagLines />
          <aside className="cart-side">
            <BagTotal />
            <Link href={lp("/checkout")} className="btn btn-dark btn-block">
              {t("Оформить заказ", "Тапсырыс беру")}
            </Link>
            <Link href={lp("/catalog")} className="btn btn-line btn-block">
              {t("Продолжить покупки", "Сатып алуды жалғастыру")}
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
