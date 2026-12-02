import type { MetadataRoute } from "next";
import { getPayloadClient } from "@/cms/getPayloadClient";
import { absoluteSiteUrl } from "@/lib/seo";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const payload = await getPayloadClient();
  const [home, products, news] = await Promise.all([
    payload.findGlobal({ slug: "home-page", depth: 0 }),
    payload.find({ collection: "products", where: { inMainList: { equals: true } }, pagination: false, depth: 0 }),
    payload.find({ collection: "news", pagination: false, depth: 0 }),
  ]);
  const entries: MetadataRoute.Sitemap = [
    { url: absoluteSiteUrl("/"), lastModified: home.updatedAt || undefined },
    { url: absoluteSiteUrl("/san-pham-dich-vu") },
    { url: absoluteSiteUrl("/dong-hanh-cung-nha-nong") },
    { url: absoluteSiteUrl("/lien-he") },
  ];
  for (const product of products.docs) {
    entries.push({ url: absoluteSiteUrl(`/san-pham/${product.slug}`), lastModified: product.updatedAt });
  }
  for (const article of news.docs) {
    if (article.externalHref) continue;
    const prefix = article.group === "nha-nong" ? "/nha-nong" : "";
    entries.push({ url: absoluteSiteUrl(`${prefix}/${article.slug}`), lastModified: article.updatedAt });
  }
  return entries;
}
