"use client";

import { money, priceAsk } from "@/lib/format";
import { useLang } from "@/lib/lang";

/** price (₸) · «от» for a set sold by pieces · «Цену уточняйте» when the caption has no price */
export function Price({ price, from = false, className = "" }: { price: number | null; from?: boolean; className?: string }) {
  const { lang } = useLang();
  if (price === null) return <span className={`price is-ask ${className}`}>{priceAsk(lang)}</span>;
  return (
    <span className={`price ${className}`}>
      <span className="price-now">{from ? (lang === "kz" ? `${money(price)}-ден бастап` : `от ${money(price)}`) : money(price)}</span>
    </span>
  );
}
