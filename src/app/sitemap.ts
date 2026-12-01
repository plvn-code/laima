import type { MetadataRoute } from "next";
import { RAW } from "@/lib/catalog";
import { LANGS, lp } from "@/lib/i18n";
import { INFO } from "@/lib/info";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/catalog", "/catalog?c=new", "/about", ...Object.keys(INFO).map((s) => `/info/${s}`), ...RAW.map((p) => `/product/${p.slug}`)];
  return LANGS.flatMap((lang) => paths.map((p) => ({ url: `${site.url}${lp(lang, p)}` })));
}
