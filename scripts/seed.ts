/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * Nhập nội dung hiện có (seed/data/*.json + public/images) vào Payload CMS.
 *   npm run seed            → chỉ chạy nếu CMS còn trống
 *   SEED_FORCE=1 npm run seed → ghi đè lại toàn bộ globals (sản phẩm / bài viết được cập nhật theo slug)
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { getPayload } from "payload";
import config from "../payload.config";

const dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(dirname, "..");
const readJson = (f: string) => JSON.parse(fs.readFileSync(path.join(root, "seed/data", f), "utf8"));

const home = readJson("home.json");
const catalog = readJson("catalog.json");
const farmers = readJson("farmers.json");
const contact = readJson("contact.json");

type P = Awaited<ReturnType<typeof getPayload>>;

async function run() {
  const payload: P = await getPayload({ config: await config });
  const log = (m: string) => payload.logger.info(m);

  const existing = await payload.findGlobal({ slug: "site-settings", depth: 0 });
  if ((existing as any).logo && !process.env.SEED_FORCE) {
    log("CMS đã có dữ liệu — bỏ qua seed (đặt SEED_FORCE=1 để ghi đè).");
    process.exit(0);
  }

  /* ---------------- Media ---------------- */
  const mediaCache = new Map<string, number>();
  async function media(src?: string | null, alt = ""): Promise<number | undefined> {
    if (!src) return undefined;
    if (mediaCache.has(src)) return mediaCache.get(src);
    const filename = decodeURIComponent(path.basename(src));
    const file = path.join(root, "public", src.replace(/^\//, ""));
    if (!fs.existsSync(file)) {
      log(`  ! thiếu file ${src}`);
      return undefined;
    }
    const found = await payload.find({ collection: "media", where: { filename: { equals: filename } }, limit: 1, depth: 0 });
    let id: number;
    if (found.docs[0]) id = found.docs[0].id as number;
    else id = (await payload.create({ collection: "media", data: { alt: alt || filename.replace(/\.[^.]+$/, "") }, filePath: file })).id as number;
    mediaCache.set(src, id);
    return id;
  }

  /* ---------------- Danh mục sản phẩm ---------------- */
  log("Danh mục sản phẩm…");
  const tree: { slug: string; label: string; children?: { slug: string; label: string }[] }[] = [
    {
      slug: "phan-bon",
      label: "Phân bón",
      children: [
        { slug: "phan-lan", label: "Phân lân" },
        { slug: "phan-bon-npk", label: "Phân bón NPK" },
        { slug: "phan-bon-la", label: "Phân bón lá" },
        { slug: "phan-bon-huu-co", label: "Phân bón hữu cơ" },
        { slug: "phan-don-cac-loai", label: "Phân đơn các loại" },
        { slug: "phan-bon-nong-nghiep-do-thi", label: "Phân bón nông nghiệp đô thị" },
        { slug: "phan-bon-khac", label: "Phân bón khác" },
      ],
    },
    { slug: "bao-bi", label: "Bao bì", children: [{ slug: "bao-bi-pe", label: "Bao bì PE" }, { slug: "bao-bi-pp", label: "Bao bì PP" }] },
    {
      slug: "hoa-chat",
      label: "Hóa chất",
      children: [
        { slug: "axit", label: "Axit" },
        { slug: "luu-huynh", label: "Lưu huỳnh" },
        { slug: "hoa-chat-xu-ly-moi-truong", label: "Hóa chất xử lý môi trường" },
      ],
    },
    { slug: "dich-vu-logistics", label: "Dịch vụ logistics" },
  ];
  const catId = new Map<string, number>();
  const parentOf = new Map<string, string>();
  async function upsert(collection: any, slug: string, data: any): Promise<number> {
    const f = await payload.find({ collection, where: { slug: { equals: slug } }, limit: 1, depth: 0 });
    if (f.docs[0]) return (await payload.update({ collection, id: f.docs[0].id, data })).id as number;
    return (await payload.create({ collection, data })).id as number;
  }
  let order = 0;
  for (const c of tree) {
    const pid = await upsert("product-categories", c.slug, { label: c.label, slug: c.slug, order: order++ });
    catId.set(c.slug, pid);
    for (const k of c.children ?? []) {
      const id = await upsert("product-categories", k.slug, { label: k.label, slug: k.slug, parent: pid, order: order++ });
      catId.set(k.slug, id);
      parentOf.set(k.slug, c.slug);
    }
  }

  /* ---------------- Sản phẩm ---------------- */
  log("Sản phẩm…");
  const brandOf = (name: string) => {
    const t = name.toLowerCase();
    if (t.includes("yogen")) return "phan-bon-con-en-do";
    if (t.includes("long thành")) return "supe-lan-long-thanh";
    if (t.includes("miền nam")) return "phan-bon-mien-nam";
    return "khac";
  };
  const catsOfSlug = new Map<string, Set<string>>();
  for (const [cat, slugs] of Object.entries<string[]>(catalog.categories)) for (const s of slugs) (catsOfSlug.get(s) ?? catsOfSlug.set(s, new Set()).get(s)!).add(cat);
  const MAIN = 107;
  const all: any[] = [...catalog.products.map((p: any, i: number) => ({ ...p, _i: i }))];
  const known = new Set(all.map((p) => p.slug));
  for (const p of home.products) {
    const slug = p.href.replace(/^\/san-pham\//, "").replace(/\/$/, "");
    if (!known.has(slug)) {
      all.push({ ...p, slug, _i: 1000 + all.length });
      known.add(slug);
    }
  }
  const productId = new Map<string, number>();
  for (const p of all) {
    const cats = catsOfSlug.get(p.slug) ?? new Set<string>();
    // giữ danh mục con; chỉ giữ danh mục cha khi không có con nào
    const leaves = [...cats].filter((c) => !tree.some((t) => t.slug === c && t.children?.some((k) => cats.has(k.slug))));
    const id = await upsert("products", p.slug, {
      line1: p.line1,
      line2: p.line2,
      slug: p.slug,
      image: await media(p.image, p.alt),
      alt: p.alt,
      categories: leaves.map((c) => catId.get(c)).filter(Boolean),
      brand: brandOf(`${p.line1} ${p.line2}`),
      inMainList: p._i < MAIN,
      sortOrder: p._i,
      rows: p.rows,
    });
    productId.set(p.slug, id);
  }

  /* ---------------- Bài viết ---------------- */
  log("Bài viết…");
  const iso = (d?: string) => {
    const m = d?.match(/^(\d\d)-(\d\d)-(\d{4})$/);
    return m ? `${m[3]}-${m[2]}-${m[1]}T12:00:00.000Z` : undefined;
  };
  const newsId = new Map<string, number>();
  async function news(n: { slug: string; title: string; image?: string | null; date?: string; desc?: string }, group: string) {
    if (newsId.has(n.slug)) return newsId.get(n.slug)!;
    const id = await upsert("news", n.slug, { title: n.title, slug: n.slug, group, date: iso(n.date), image: await media(n.image, n.title), excerpt: n.desc ?? "" });
    newsId.set(n.slug, id);
    return id;
  }
  const slugOf = (href: string) => href.replace(/^\/nha-nong\//, "").replace(/^\//, "").replace(/\/$/, "");
  for (const page of farmers.pages) for (const n of page) await news(n, "nha-nong");
  for (const t of farmers.tabs) {
    if (t.big) await news(t.big, "nha-nong");
    for (const n of t.items) await news(n, "nha-nong");
  }
  const fromHref = (n: any) => ({ slug: slugOf(n.href), title: n.title, image: n.image, date: n.date, desc: n.desc });
  if (home.field.big) await news(fromHref(home.field.big), "nha-nong");
  for (const n of home.field.list) await news(fromHref(n), "nha-nong");
  const groups = ["tin-moi", "khuyen-mai"];
  for (let i = 0; i < home.news.length; i++) for (const n of home.news[i].items) await news(fromHref(n), groups[i] ?? "tin-moi");

  /* ---------------- Globals ---------------- */
  log("Nội dung website…");
  const ids = async (list: (string | null | undefined)[]) => (await Promise.all(list.map((s) => media(s)))).filter(Boolean);
  const lineMail = (label: string) => ({ kind: "mail" as const, items: [{ label, href: `mailto:${label}` }] });

  await payload.updateGlobal({
    slug: "site-settings",
    data: {
      title: "Công ty Cổ phần Phân Bón Miền Nam – Nâng tầm nông sản Việt",
      description: "Công ty Cổ phần Phân Bón Miền Nam (SFJC) – Thương hiệu quốc gia Việt Nam 2026. Phân bón NPK, phân hữu cơ, supe lân, hóa chất, bao bì và dịch vụ logistics.",
      logo: await media(home.header.logo, "Logo Phân Bón Miền Nam"),
      favicon: await media(home.header.logo, "Logo"),
      ogImage: await media(home.banner[0]?.image, "Banner"),
      vinachemStrip: await media(home.header.vinachem, "Thành viên Tập đoàn Hóa chất Việt Nam"),
      groupLogos: (await ids(home.header.groupLogos)).map((image) => ({ image })),
    },
  });

  await payload.updateGlobal({
    slug: "header",
    data: { navItems: home.menu.map((m: any) => ({ label: m.label, href: m.href, children: m.children })) },
  });

  const foot = home.footer;
  await payload.updateGlobal({
    slug: "footer",
    data: {
      companyLogo: await media(home.header.logo, "Logo"),
      companyLines: [
        { kind: "addr", items: [{ label: "125B Cách Mạng Tháng Tám, Phường Bàn Cờ, Tp.Hồ Chí Minh, Việt Nam", href: "https://maps.app.goo.gl/FNmFNZNzAv952Ery9" }] },
        { kind: "tel", items: [{ label: "(028) 3832 5889", href: "tel:02838325889" }, { label: "3839 393", href: "tel:0283839393" }] },
        { kind: "tel", items: [{ label: "(028) 3832 2807", href: "tel:02838322807" }] },
        lineMail("congty@phanbonmiennam.com.vn"),
        { kind: "text", items: [{ label: "Mã số thuế: 0300430500" }] },
        { kind: "text", items: [{ label: "Hotline: 1900 5555 46", href: "tel:19005555 46" }] },
        { kind: "web", items: [{ label: "https://biomax.vn", href: "https://biomax.vn" }] },
      ],
      badges: (await ids(foot.badges)).map((image) => ({ image })),
      columns: [
        {
          blocks: [
            { title: "Nhà máy Phân bón Hiệp Phước", lines: [{ kind: "text", items: [{ label: "Lô B2, Khu B, KCN Hiệp Phước, Xã Hiệp Phước, Tp. Hồ Chí Minh, Việt Nam", href: "https://maps.app.goo.gl/5MsAGC23BS3HVLaw5" }] }, { kind: "tel", items: [{ label: "(028) 3781 8964", href: "tel:02837818964" }, { label: "(028) 3781 8965", href: "tel:02837818965" }] }] },
            { title: "Nhà máy Super Phốt phát Long Thành", lines: [{ kind: "text", items: [{ label: "KCN Gò Dầu, Xã Phước Thái, Thành phố Đồng Nai, Việt Nam", href: "https://maps.app.goo.gl/muixe3NtiruHQ6mJA" }] }, { kind: "tel", items: [{ label: "(0251) 3841 792", href: "tel:02513841792" }, { label: "(0251) 3551 188", href: "tel:02513551188" }] }] },
            { title: "Nhà máy Phân bón Cửu Long", lines: [{ kind: "text", items: [{ label: "405 Khóm Tân Thuận, Phường Tân Ngãi, Tỉnh Vĩnh Long, Việt Nam", href: "https://maps.app.goo.gl/gLnEQDf8NoLYdMhB8" }] }, { kind: "tel", items: [{ label: "(0270) 3822 421 – 3822 910" , href: "tel:02703822421" }, { label: "(0270) 3827 945", href: "tel:02703827945" }] }] },
          ],
        },
        {
          blocks: [
            { title: "Nhà máy Sản xuất Bao Bì", lines: [{ kind: "text", items: [{ label: "1578 Lê Khả Phiêu, Ấp 44, Xã Tân Nhựt, Tp. Hồ Chí Minh, Việt Nam", href: "https://maps.app.goo.gl/1UiNMNhhew5Wn4L26" }] }, { kind: "tel", items: [{ label: "(028) 3875 0242", href: "tel:02838750242" }] }] },
            {
              title: "Công ty TNHH Hoá chất Chất hóa dẻo VINA",
              lines: [
                { kind: "text", items: [{ label: "(Đơn vị liên doanh)" }] },
                { kind: "text", items: [{ label: "Văn phòng Đại diện tại Hồ Chí Minh:" }] },
                { kind: "text", items: [{ label: "Phòng 1105, Empress Tower, 138-142 Hai Bà Trưng, Phường Sài Gòn, Tp. Hồ Chí Minh, Việt Nam", href: "https://maps.app.goo.gl/hHDLw9kGByAcg7cj6" }] },
                { kind: "tel", items: [{ label: "(028) 3827 8070", href: "tel:02838278070" }, { label: "(0251) 3827 8069", href: "tel:02838278069" }] },
                { kind: "web", items: [{ label: "www.vpchem.net", href: "https://vpchem.net/vn/trang-chu.html" }] },
                { kind: "text", items: [{ label: "Nhà máy Chất hóa dẻo:" }] },
                { kind: "text", items: [{ label: "KCN Gò Dầu, Xã Phước Thái, Thành phố Đồng Nai, Việt Nam", href: "https://maps.app.goo.gl/f32mgBGRdpnGSHrD9" }] },
                { kind: "tel", items: [{ label: "(0251) 3384 1241", href: "tel:02513841241" }, { label: "(0251) 3384 1230", href: "tel:02513841230" }] },
              ],
            },
          ],
        },
      ],
      quickLinks: foot.links.slice(0, 10),
      policyLinks: foot.links.slice(10),
      social: await Promise.all(foot.social.map(async (s: any) => ({ href: s.href, image: await media(s.image) }))),
      moitImage: await media(foot.moit, "Đã thông báo Bộ Công Thương"),
      apps: [
        { href: "https://play.google.com/store/apps/details?id=com.phanbonmiennam.app", image: await media(foot.gplay, "Google Play") },
        { href: "https://apps.apple.com/vn/app/id6756565648?l=vi", image: await media(foot.appstore, "App Store") },
      ],
    },
  });

  const A = home.about;
  const colorOf = (c?: string) => (c === "bg-primary-2" ? "yellow" : c === "bg-primary-3" ? "orange" : "green");
  const pid = (href: string) => productId.get(href.replace(/^\/san-pham\//, "").replace(/\/$/, ""));
  await payload.updateGlobal({
    slug: "home-page",
    data: {
      banner: await Promise.all(home.banner.map(async (b: any) => ({ image: await media(b.image, "Banner"), alt: "Dòng chảy thương hiệu Việt" }))),
      about: {
        eyebrow: A.eyebrow,
        title: A.title,
        desc: A.desc,
        buttonLabel: "Tìm hiểu thêm",
        buttonHref: A.href,
        bg: await media(A.bg),
        imgMain: await media(A.images[0]),
        imgGreenhouse: await media(A.images[1]),
        imgSpray: await media(A.images[2]),
        imgCard: await media(A.images[3]),
        imgSoil: await media(A.images[4]),
        yearsNumber: "50",
        yearsLabel: A.yearsLabel,
      },
      stats: await Promise.all(home.stats.map(async (s: any) => ({ icon: await media(s.icon), number: s.number, plus: s.plus, label: s.label }))),
      services: await Promise.all(home.services.map(async (s: any) => ({ title: s.title, href: s.href, image: await media(s.image, s.title), tag: s.tag }))),
      brands: await Promise.all(home.brands.map(async (b: any) => ({ href: b.href, image: await media(b.image) }))),
      featuredProducts: home.products.map((p: any) => pid(p.href)).filter(Boolean),
      fieldBig: newsId.get(slugOf(home.field.big.href)),
      fieldList: home.field.list.map((n: any) => newsId.get(slugOf(n.href))).filter(Boolean),
      newsColumns: home.news.map((c: any) => ({ title: c.title, items: c.items.map((n: any) => newsId.get(slugOf(n.href))).filter(Boolean) })),
      shareholders: {
        desc: home.shareholders.desc,
        bg: await media(home.shareholders.bg),
        cards: await Promise.all(home.shareholders.cards.map(async (c: any) => ({ title: c.title, href: c.href, image: await media(c.image), color: colorOf(c.color) }))),
        docs: home.shareholders.docs,
      },
      sustain: {
        bg: await media(home.sustain.bg),
        title: home.sustain.title,
        desc: home.sustain.desc,
        items: home.sustain.items.map((t: string) => ({ title: t.trim(), href: "/phat-trien-ben-vung" })),
      },
      why: {
        title: home.why.title,
        desc: home.why.desc,
        items: await Promise.all(home.why.items.map(async (i: any) => ({ title: i.title, desc: i.desc, image: await media(i.image, i.title), href: "#" }))),
      },
      factories: await Promise.all(home.factories.map(async (f: any) => ({ title: f.title, image: await media(f.image, f.title), mapHref: f.mapHref, address: f.address, phones: f.phones }))),
    },
  });

  await payload.updateGlobal({
    slug: "products-page",
    data: { banner: await media("/images/banner-san-pham.png", "Banner sản phẩm") },
  });

  await payload.updateGlobal({
    slug: "farmers-page",
    data: {
      banner: await media(farmers.banner, "Banner đồng hành cùng nhà nông"),
      tabs: farmers.tabs.map((t: any) => ({
        label: t.label,
        anchor: t.id,
        big: t.big ? newsId.get(t.big.slug) : undefined,
        items: t.items.map((n: any) => newsId.get(n.slug)).filter(Boolean),
      })),
    },
  });

  const BLOCKS: any[] = [
  {
    title: "Công ty Cổ phần Phân Bón Miền Nam",
    map: "https://maps.app.goo.gl/UJr4PC68GBZuQ2JH8",
    lines: [
      { kind: "addr", items: [{ label: "125B Cách Mạng Tháng Tám, Phường Bàn Cờ, TP. Hồ Chí Minh, Việt Nam", href: "https://maps.app.goo.gl/3SY8B9zsxdiWQHTS9" }] },
      { kind: "tel", items: [{ label: "(028) 3832 5889", href: "tel:02838325889" }, { label: "3839 3931", href: "tel:02838393931" }] },
      { kind: "fax", items: [{ label: "(028) 3832 2807", href: "tel:02838322807" }] },
      { kind: "text", items: [{ label: "Mã số thuế: 0300430500" }] },
      { kind: "tel", items: [{ label: "Hotline: 1900 5555 46", href: "tel:19005555 46" }] },
    ],
  },
  {
    title: "Nhà máy Phân bón Hiệp Phước",
    map: "https://maps.app.goo.gl/zJSBnmgd6KBhn1rD8",
    lines: [
      { kind: "addr", items: [{ label: "Lô B2, Khu B, KCN Hiệp Phước, Xã Hiệp Phước, Tp. Hồ Chí Minh, Việt Nam", href: "https://maps.app.goo.gl/5MsAGC23BS3HVLaw5" }] },
      { kind: "tel", items: [{ label: "(028) 3781 8964", href: "tel:02837818964" }] },
      { kind: "fax", items: [{ label: "(028) 3781 8965", href: "tel:02837818965" }] },
    ],
  },
  {
    title: "Nhà máy Super Phốt Phát Long Thành",
    map: "https://maps.app.goo.gl/UP9YJffiRRAfTc2e7",
    lines: [
      { kind: "addr", items: [{ label: "KCN Gò Dầu, Xã Phước Thái, Thành phố Đồng Nai, Việt Nam", href: "https://maps.app.goo.gl/muixe3NtiruHQ6mJA" }] },
      { kind: "tel", items: [{ label: "(0251) 3841 792", href: "tel:02513841792" }] },
      { kind: "fax", items: [{ label: "(0251) 3551 188", href: "tel:02513551188" }] },
    ],
  },
  {
    title: "Nhà máy Phân bón Cửu Long",
    map: "https://maps.app.goo.gl/dEDjivKrJ3qCEnmd7",
    lines: [
      { kind: "addr", items: [{ label: "405 Khóm Tân Thuận, Phường Tân Ngãi, Tỉnh Vĩnh Long, Việt Nam", href: "https://maps.app.goo.gl/gLnEQDf8NoLYdMhB8" }] },
      { kind: "tel", items: [{ label: "(0270) 3822 421", href: "tel:02703822421" }, { label: "3822 910", href: "tel:02703822910" }] },
      { kind: "fax", items: [{ label: "(0270) 3827 945", href: "tel:02703827945" }] },
    ],
  },
  {
    title: "Nhà máy Sản xuất Bao Bì",
    map: "https://maps.app.goo.gl/1UiNMNhhew5Wn4L26",
    lines: [
      { kind: "addr", items: [{ label: "1578 Lê Khả Phiêu, Ấp 44, Xã Tân Nhựt, TP. Hồ Chí Minh, Việt Nam", href: "https://maps.app.goo.gl/1UiNMNhhew5Wn4L26" }] },
      { kind: "tel", items: [{ label: "(028) 3875 0242", href: "tel:02838750242" }] },
    ],
  },
  {
    title: "Công ty TNHH Hoá chất Chất hóa dẻo VINA (Đơn vị liên doanh)",
    map: "https://maps.app.goo.gl/f32mgBGRdpnGSHrD9",
    lines: [
      { kind: "addr", items: [{ label: "KCN Gò Dầu, Xã Phước Thái, Thành phố Đồng Nai", href: "https://maps.app.goo.gl/f32mgBGRdpnGSHrD9" }] },
      { kind: "tel", items: [{ label: "(0251) 3384 1241", href: "tel:025133841241" }] },
      { kind: "fax", items: [{ label: "(0251) 3384 1230", href: "tel:025133841230" }] },
    ],
  },
];
  await payload.updateGlobal({
    slug: "contact-page",
    data: {
      addressBlocks: BLOCKS.map((b) => ({ title: b.title, mapHref: b.map, lines: b.lines })),
      socials: await Promise.all(contact.social.map(async (s: any) => ({ text: s.text, href: s.href, logo: await media(s.logo), qr: await media(s.qr) }))),
      decoration: await media("/images/contact-rice-bg.png", "Hình lúa"),
    },
  });

  /* ---------------- Tài khoản quản trị (tuỳ chọn) ---------------- */
  const email = process.env.SEED_ADMIN_EMAIL;
  const password = process.env.SEED_ADMIN_PASSWORD;
  if (email && password) {
    const u = await payload.find({ collection: "users", where: { email: { equals: email } }, limit: 1 });
    if (!u.docs[0]) {
      await payload.create({ collection: "users", data: { email, password } });
      log(`Đã tạo tài khoản quản trị ${email}`);
    }
  } else {
    log("Chưa đặt SEED_ADMIN_EMAIL/PASSWORD — hãy tạo tài khoản đầu tiên tại /admin.");
  }

  log("Seed hoàn tất ✔");
  process.exit(0);
}

try {
  await run();
  process.exit(0);
} catch (e) {
  console.error(e);
  process.exit(1);
}
