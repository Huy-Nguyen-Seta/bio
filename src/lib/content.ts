/* eslint-disable @typescript-eslint/no-explicit-any */
import { cache } from "react";
import { getPayloadClient } from "@/cms/getPayloadClient";

/**
 * Lớp đọc dữ liệu từ Payload CMS. Mỗi hàm trả về cấu trúc phẳng, đã đổi ảnh → URL,
 * để các component trang chỉ việc hiển thị.
 */

type Doc = Record<string, any>;

export const url = (m: unknown): string | null => (m && typeof m === "object" && "url" in (m as Doc) ? ((m as Doc).url as string) || null : null);
const arr = <T = Doc>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);
const rel = (v: unknown): Doc | null => (v && typeof v === "object" ? (v as Doc) : null);
const relList = (v: unknown): Doc[] => arr(v).filter((x) => x && typeof x === "object");

/** Chỉ cho phép <sub>/<sup> trong bảng thành phần; mọi thẻ khác bị vô hiệu hoá. */
export function safeHtml(s: string): string {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/&lt;(\/?)(sub|sup)&gt;/gi, "<$1$2>");
}

export function formatDate(d?: string | null): string {
  if (!d) return "";
  const x = new Date(d);
  if (Number.isNaN(x.getTime())) return "";
  const p = (n: number) => String(n).padStart(2, "0");
  return `${p(x.getUTCDate())}-${p(x.getUTCMonth() + 1)}-${x.getUTCFullYear()}`;
}

/* ------------------------------------------------------------------ */
/* helpers                                                             */
/* ------------------------------------------------------------------ */

const global = cache(async (slug: string): Promise<Doc> => {
  const payload = await getPayloadClient();
  return (await payload.findGlobal({ slug: slug as any, depth: 2 })) as Doc;
});

export type Lines = { kind: "addr" | "tel" | "fax" | "mail" | "web" | "text"; items: { label: string; href?: string }[] }[];
const mapLines = (v: unknown): Lines =>
  arr(v).map((l) => ({
    kind: (l.kind ?? "text") as Lines[number]["kind"],
    items: arr(l.items).map((i) => ({ label: i.label as string, href: (i.href as string) || undefined })),
  }));

export type NewsItem = { href: string; title: string; image: string | null; date: string; desc: string };
export function newsItem(n: Doc): NewsItem {
  const href = n.externalHref || (n.group === "nha-nong" ? `/nha-nong/${n.slug}/` : `/${n.slug}/`);
  return { href, title: n.title, image: url(n.image), date: formatDate(n.date), desc: n.excerpt ?? "" };
}

export type CardProduct = {
  href: string;
  image: string | null;
  alt: string;
  line1: string;
  line2: string;
  rows: { k: string; v: string }[];
};
function cardProduct(p: Doc): CardProduct {
  return {
    href: `/san-pham/${p.slug}/`,
    image: url(p.image),
    alt: p.alt || p.name || "",
    line1: p.line1,
    line2: p.line2 ?? "",
    rows: arr(p.rows).map((r) => ({ k: safeHtml(r.k), v: safeHtml(r.v) })),
  };
}

/* ------------------------------------------------------------------ */
/* Site / layout                                                       */
/* ------------------------------------------------------------------ */

export const getSite = cache(async () => {
  const [s, h, f] = await Promise.all([global("site-settings"), global("header"), global("footer")]);
  return {
    seo: { title: s.title as string, description: s.description as string, ogImage: url(s.ogImage), favicon: url(s.favicon) },
    header: {
      logo: url(s.logo),
      vinachem: url(s.vinachemStrip),
      groupLogos: arr(s.groupLogos).map((g) => url(g.image)).filter(Boolean) as string[],
      menu: arr(h.navItems).map((m) => ({
        label: m.label as string,
        href: m.href as string,
        children: arr(m.children).map((c) => ({ label: c.label as string, href: c.href as string })),
      })),
      searchPlaceholder: (h.searchPlaceholder as string) || "Tìm kiếm",
    },
    cta: {
      email: s.ctaEmail as string,
      phone: s.ctaPhone as string,
      zalo: s.ctaZalo as string,
      chatHref: s.chatHref as string,
      scanTitle: s.scanTitle as string,
    },
    footer: {
      companyName: f.companyName as string,
      logo: url(f.companyLogo) ?? url(s.logo),
      companyLines: mapLines(f.companyLines),
      badges: arr(f.badges).map((b) => url(b.image)).filter(Boolean) as string[],
      columns: arr(f.columns).map((c) =>
        arr(c.blocks).map((b) => ({ title: b.title as string, lines: mapLines(b.lines) })),
      ),
      quickLinksTitle: f.quickLinksTitle as string,
      quickLinks: arr(f.quickLinks).map((l) => ({ label: l.label as string, href: l.href as string })),
      policyLinks: arr(f.policyLinks).map((l) => ({ label: l.label as string, href: l.href as string })),
      copyright: f.copyright as string,
      newsletterTitle: f.newsletterTitle as string,
      newsletterButton: f.newsletterButton as string,
      social: arr(f.social).map((x) => ({ href: x.href as string, image: url(x.image) })),
      moit: { image: url(f.moitImage), href: f.moitHref as string },
      apps: arr(f.apps).map((x) => ({ href: x.href as string, image: url(x.image) })),
    },
  };
});

/* ------------------------------------------------------------------ */
/* Trang chủ                                                           */
/* ------------------------------------------------------------------ */

export const getHome = cache(async () => {
  const h = await global("home-page");
  const a = (h.about ?? {}) as Doc;
  const sh = (h.shareholders ?? {}) as Doc;
  const su = (h.sustain ?? {}) as Doc;
  const why = (h.why ?? {}) as Doc;
  return {
    banner: arr(h.banner).map((b) => ({ image: url(b.image), alt: (b.alt as string) || "" })),
    about: {
      eyebrow: a.eyebrow as string,
      title: a.title as string,
      desc: a.desc as string,
      buttonLabel: a.buttonLabel as string,
      buttonHref: (a.buttonHref as string) || "#",
      bg: url(a.bg),
      imgGreenhouse: url(a.imgGreenhouse),
      imgSpray: url(a.imgSpray),
      imgMain: url(a.imgMain),
      imgCard: url(a.imgCard),
      imgSoil: url(a.imgSoil),
      imageAlts: {
        imgGreenhouse: (rel(a.imgGreenhouse)?.alt as string) || "Minh họa đọt non cây trồng",
        imgSpray: (rel(a.imgSpray)?.alt as string) || "Minh họa nhận diện dịch hại trên cây trồng",
        imgMain: (rel(a.imgMain)?.alt as string) || "Minh họa chăm đất và trồng cây",
        imgCard: (rel(a.imgCard)?.alt as string) || "Minh họa trao đổi và tư vấn tại vườn",
        imgSoil: (rel(a.imgSoil)?.alt as string) || "Minh họa đất canh tác",
      },
      yearsNumber: (a.yearsNumber as string) || "50",
      yearsLabel: a.yearsLabel as string,
    },
    stats: arr(h.stats).map((s) => ({ icon: url(s.icon), number: s.number as string, plus: Boolean(s.plus), label: s.label as string })),
    servicesTitle: h.servicesTitle as string,
    services: arr(h.services).map((s) => ({ title: s.title as string, href: s.href as string, image: url(s.image), tag: (s.tag as string) || "" })),
    brandsTitle: h.brandsTitle as string,
    brands: arr(h.brands).map((b) => ({ href: b.href as string, image: url(b.image) })),
    productsEyebrow: h.productsEyebrow as string,
    productsTitle: h.productsTitle as string,
    products: relList(h.featuredProducts).map(cardProduct),
    fieldTitle: h.fieldTitle as string,
    field: { big: rel(h.fieldBig) ? newsItem(rel(h.fieldBig)!) : null, list: relList(h.fieldList).map(newsItem) },
    newsColumns: arr(h.newsColumns).map((c) => ({ title: c.title as string, items: relList(c.items).map(newsItem) })),
    shareholders: {
      title: sh.title as string,
      desc: sh.desc as string,
      detailLabel: sh.detailLabel as string,
      detailHref: (sh.detailHref as string) || "/co-dong",
      bg: url(sh.bg),
      cards: arr(sh.cards).map((c) => ({ title: c.title as string, href: c.href as string, image: url(c.image), color: (c.color as string) || "green" })),
      docs: arr(sh.docs).map((d) => ({ year: (d.year as string) || "", title: d.title as string, href: d.href as string, date: (d.date as string) || "" })),
    },
    sustain: {
      bg: url(su.bg),
      title: su.title as string,
      desc: su.desc as string,
      buttonLabel: su.buttonLabel as string,
      buttonHref: (su.buttonHref as string) || "#",
      items: arr(su.items).map((i) => ({ title: i.title as string, href: (i.href as string) || "#" })),
    },
    why: {
      title: why.title as string,
      desc: why.desc as string,
      buttonLabel: why.buttonLabel as string,
      items: arr(why.items).map((i) => ({ title: i.title as string, desc: (i.desc as string) || "", image: url(i.image), href: (i.href as string) || "#" })),
    },
    factoriesTitle: h.factoriesTitle as string,
    mapLabel: h.mapLabel as string,
    factories: arr(h.factories).map((f) => ({
      title: f.title as string,
      image: url(f.image),
      mapHref: (f.mapHref as string) || "",
      address: (f.address as string) || "",
      phones: arr(f.phones).map((p) => ({ label: p.label as string, fax: Boolean(p.fax) })),
    })),
  };
});

/* ------------------------------------------------------------------ */
/* Sản phẩm                                                            */
/* ------------------------------------------------------------------ */

export type Cat = { id: string; label: string; path: string; children: Cat[] };
export type CatalogProduct = CardProduct & { slug: string; cats: string[]; brand: string; main: boolean };

export const BRANDS = [
  { id: "biomax", label: "Biomax" },
  { id: "phan-bon-mien-nam", label: "Phân Bón Miền Nam" },
  { id: "phan-bon-con-en-do", label: "Phân Bón Con Én Đỏ" },
  { id: "supe-lan-long-thanh", label: "Supe Lân Long Thành" },
  { id: "khac", label: "Khác" },
];

export const getCategories = cache(async () => {
  const payload = await getPayloadClient();
  const { docs } = await payload.find({ collection: "product-categories", limit: 500, depth: 0, sort: "order", pagination: false });
  const byId = new Map<string, Doc>(docs.map((d: Doc) => [String(d.id), d]));
  const parentOf = (d: Doc): Doc | null => (d.parent ? byId.get(String(rel(d.parent)?.id ?? d.parent)) ?? null : null);
  const pathOf = (d: Doc): string => {
    const p = parentOf(d);
    return p ? `${pathOf(p)}/${d.slug}` : d.slug;
  };
  const build = (parentId: string | null): Cat[] =>
    (docs as Doc[])
      .filter((d) => (d.parent ? String(rel(d.parent)?.id ?? d.parent) : null) === parentId)
      .map((d) => ({ id: d.slug as string, label: d.label as string, path: pathOf(d), children: build(String(d.id)) }));
  const tree = build(null);
  const flat: Cat[] = [];
  const walk = (cs: Cat[]) => cs.forEach((c) => (flat.push(c), walk(c.children)));
  walk(tree);
  // slug → danh sách slug của chính nó và tổ tiên
  const ancestors = new Map<string, string[]>();
  const bySlug = new Map<string, Doc>(docs.map((d: Doc) => [d.slug as string, d]));
  for (const d of docs as Doc[]) {
    const chain: string[] = [];
    let cur: Doc | null = d;
    while (cur) {
      chain.push(cur.slug);
      cur = parentOf(cur);
    }
    ancestors.set(d.slug, chain);
  }
  void bySlug;
  return { tree, flat, ancestors };
});

export const getCatalog = cache(async (): Promise<CatalogProduct[]> => {
  const payload = await getPayloadClient();
  const [{ docs }, cats] = await Promise.all([
    payload.find({ collection: "products", limit: 1000, depth: 2, sort: "sortOrder", pagination: false }),
    getCategories(),
  ]);
  return (docs as Doc[]).map((p) => {
    const slugs = new Set<string>();
    for (const c of relList(p.categories)) for (const s of cats.ancestors.get(c.slug) ?? [c.slug]) slugs.add(s);
    const brand = /biomax/i.test(`${p.line1 ?? ""} ${p.slug ?? ""}`) ? "biomax" : (p.brand as string) || "khac";
    return { ...cardProduct(p), slug: p.slug as string, cats: [...slugs], brand, main: p.inMainList !== false };
  });
});

export const getProductsPage = cache(async () => {
  const g = await global("products-page");
  return {
    banner: url(g.banner),
    breadcrumb: g.breadcrumb as string,
    heading: g.heading as string,
    searchPlaceholder: g.searchPlaceholder as string,
    categoriesTitle: g.categoriesTitle as string,
    brandsTitle: g.brandsTitle as string,
  };
});

/* ------------------------------------------------------------------ */
/* Đồng hành cùng nhà nông                                             */
/* ------------------------------------------------------------------ */

export const getFarmersPage = cache(async () => {
  const g = await global("farmers-page");
  return {
    banner: url(g.banner),
    breadcrumb: g.breadcrumb as string,
    heading: g.heading as string,
    perPage: Math.max(3, Number(g.perPage) || 15),
    tabs: arr(g.tabs).map((t) => ({
      id: t.anchor as string,
      label: t.label as string,
      big: rel(t.big) ? newsItem(rel(t.big)!) : null,
      items: relList(t.items).map(newsItem),
    })),
  };
});

export const getFarmersGrid = cache(async (page: number, perPage: number) => {
  const payload = await getPayloadClient();
  const res = await payload.find({
    collection: "news",
    where: { group: { equals: "nha-nong" } },
    sort: ["-date", "createdAt"],
    limit: perPage,
    page,
    depth: 1,
  });
  return { items: (res.docs as Doc[]).map(newsItem), totalPages: Math.max(1, res.totalPages) };
});

/* ------------------------------------------------------------------ */
/* Liên hệ                                                             */
/* ------------------------------------------------------------------ */

export const getContactPage = cache(async () => {
  const g = await global("contact-page");
  return {
    breadcrumb: g.breadcrumb as string,
    heading: g.heading as string,
    blocks: arr(g.addressBlocks).map((b) => ({ title: b.title as string, mapHref: (b.mapHref as string) || "", lines: mapLines(b.lines) })),
    formHeading: g.formHeading as string,
    formIntro: g.formIntro as string,
    formIntroHighlight: g.formIntroHighlight as string,
    submitLabel: g.submitLabel as string,
    successMessage: g.successMessage as string,
    socialTitle: g.socialTitle as string,
    socials: arr(g.socials).map((s) => ({ text: s.text as string, href: s.href as string, logo: url(s.logo), qr: url(s.qr) })),
    hotline: g.hotline as string,
    decoration: url(g.decoration),
  };
});

/* ------------------------------------------------------------------ */
/* Chi tiết bài viết                                                   */
/* ------------------------------------------------------------------ */

export const getArticle = cache(async (slug: string) => {
  const payload = await getPayloadClient();
  const { docs } = await payload.find({ collection: "news", where: { slug: { equals: slug } }, limit: 1, depth: 2 });
  const d = docs[0] as Doc | undefined;
  if (!d) return null;
  const related = await payload.find({
    collection: "news",
    where: { and: [{ group: { equals: d.group } }, { slug: { not_equals: slug } }] },
    sort: ["-date", "createdAt"],
    limit: 6,
    depth: 1,
  });
  return {
    slug: d.slug as string,
    title: d.title as string,
    group: d.group as string,
    date: formatDate(d.date),
    image: url(d.image),
    excerpt: (d.excerpt as string) || "",
    body: d.body ?? null,
    related: (related.docs as Doc[]).map(newsItem),
  };
});

/* ------------------------------------------------------------------ */
/* Chi tiết sản phẩm                                                   */
/* ------------------------------------------------------------------ */

export const getProduct = cache(async (slug: string) => {
  const payload = await getPayloadClient();
  const { docs } = await payload.find({ collection: "products", where: { slug: { equals: slug } }, limit: 1, depth: 2 });
  const p = docs[0] as Doc | undefined;
  if (!p) return null;
  const cats = await getCategories();
  const own = relList(p.categories).map((c) => c.slug as string);
  const leaf = cats.flat.find((c) => own.includes(c.id));
  // chuỗi breadcrumb: danh mục gốc → con
  const crumbs: { label: string; href: string }[] = [];
  if (leaf) {
    const chain = (cats.ancestors.get(leaf.id) ?? [leaf.id]).slice().reverse();
    for (const id of chain) {
      const c = cats.flat.find((x) => x.id === id);
      if (c) crumbs.push({ label: c.label, href: `/san-pham-dich-vu/${c.path}/` });
    }
  }
  const ownIds = relList(p.categories).map((c) => c.id);
  const near = await payload.find({
    collection: "products",
    where: { and: [{ slug: { not_equals: slug } }, ...(ownIds.length ? [{ categories: { in: ownIds } }] : [])] },
    sort: "sortOrder",
    limit: 8,
    depth: 1,
  });
  const others: CardProduct[] = (near.docs as Doc[]).filter((x) => x.image).map(cardProduct);
  const base = cardProduct(p);
  return {
    ...base,
    slug,
    title: [p.line1, p.line2].filter(Boolean).join(" "),
    groupLabel: (p.groupLabel as string) || leaf?.label || "",
    crumbs,
    gallery: arr(p.gallery).map((g) => url(g.image)).filter(Boolean) as string[],
    info: arr(p.info).map((i) => ({ label: i.label as string, value: i.value as string })),
    packs: arr(p.packs).map((x) => x.size as string),
    accordions: arr(p.accordions)
      .map((a) => ({ title: a.title as string, items: arr(a.items).map((i) => safeHtml(i.text as string)) }))
      .filter((a) => a.items.length),
    usageTitle: (p.usageTitle as string) || "Hướng dẫn sử dụng",
    usageTable: arr(p.usageTable).map((r) => arr(r.cells).map((c) => safeHtml((c.text as string) ?? ""))),
    usageNote: (p.usageNote as string) || "",
    others,
  };
});

export const getAllProductSlugs = cache(async () => {
  const payload = await getPayloadClient();
  const { docs } = await payload.find({ collection: "products", limit: 2000, depth: 0, pagination: false, select: { slug: true } });
  return (docs as Doc[]).map((d) => d.slug as string);
});

export const getAllNews = cache(async () => {
  const payload = await getPayloadClient();
  const { docs } = await payload.find({ collection: "news", limit: 2000, depth: 0, pagination: false, select: { slug: true, group: true } });
  return docs as Doc[];
});
