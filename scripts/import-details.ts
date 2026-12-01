/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * Nhập nội dung chi tiết bài viết + sản phẩm (seed/data/articles.json, product-details.json) vào CMS.
 * An toàn chạy lại: chỉ ghi vào bài/sản phẩm CHƯA có nội dung chi tiết, không đè phần bạn đã sửa.
 *   npx payload run scripts/import-details.ts          (FORCE=1 để ghi đè tất cả)
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { JSDOM } from "jsdom";
import { getPayload } from "payload";
import { convertHTMLToLexical, editorConfigFactory } from "@payloadcms/richtext-lexical";
import config from "../payload.config";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const readJson = (f: string) => JSON.parse(fs.readFileSync(path.join(root, "seed/data", f), "utf8"));
const articles = readJson("articles.json");
const details = readJson("product-details.json");
const FORCE = Boolean(process.env.FORCE);

const payload = await getPayload({ config: await config });
const log = (m: string) => payload.logger.info(m);
const editorConfig = await editorConfigFactory.default({ config: payload.config });

const mediaCache = new Map<string, number>();
async function media(src?: string | null): Promise<number | undefined> {
  if (!src) return undefined;
  if (mediaCache.has(src)) return mediaCache.get(src);
  const filename = decodeURIComponent(path.basename(src));
  const file = path.join(root, "public", src.replace(/^\//, ""));
  if (!fs.existsSync(file)) return undefined;
  try {
    const found = await payload.find({ collection: "media", where: { filename: { equals: filename } }, limit: 1, depth: 0 });
    const id = found.docs[0]
      ? (found.docs[0].id as number)
      : ((await payload.create({ collection: "media", data: { alt: filename.replace(/\.[^.]+$/, "") }, filePath: file })).id as number);
    mediaCache.set(src, id);
    return id;
  } catch {
    log(`  ! bỏ qua ảnh lỗi: ${filename}`);
    return undefined;
  }
}

/** Thay node upload "pending" bằng tham chiếu Media thật; bỏ đoạn rỗng bọc quanh ảnh. */
async function fixUploads(node: any): Promise<any> {
  if (Array.isArray(node.children)) {
    const out: any[] = [];
    for (const c of node.children) {
      const f = await fixUploads(c);
      if (f) out.push(f);
    }
    node.children = out;
    if (node.type === "paragraph" && out.length === 1 && out[0].type === "upload") return out[0];
    if (node.type === "paragraph" && out.length === 0) return null;
  }
  if (node.type === "upload" && node.pending) {
    const id = await media(node.pending.src);
    if (!id) return null;
    return { type: "upload", version: 3, format: "", relationTo: "media", value: id, fields: null, id: node.id };
  }
  return node;
}

const hasBody = (b: any) => Boolean(b?.root?.children?.length);
const hasTableNode = (n: any): boolean => n?.type === "table" || (Array.isArray(n?.children) && n.children.some(hasTableNode));

const htmlToNodes = (html: string): any[] => (convertHTMLToLexical({ editorConfig, html, JSDOM }) as any).root.children;

/** Chuyển <table> HTML thành node bảng của Lexical (converter mặc định bỏ qua bảng). */
function buildTable(tableHtml: string): any {
  const dom = new JSDOM(`<body>${tableHtml}</body>`);
  const rows = [...dom.window.document.querySelectorAll("tr")];
  return {
    type: "table",
    version: 1,
    direction: null,
    format: "",
    indent: 0,
    children: rows.map((tr, ri) => ({
      type: "tablerow",
      version: 1,
      direction: null,
      format: "",
      indent: 0,
      children: [...tr.children].map((td) => {
        const inner = (td as HTMLElement).innerHTML.trim();
        let kids = inner ? htmlToNodes(inner.startsWith("<") ? inner : `<p>${inner}</p>`) : [];
        if (!kids.length) kids = htmlToNodes("<p> </p>");
        return {
          type: "tablecell",
          version: 1,
          direction: null,
          format: "",
          indent: 0,
          headerState: ri === 0 || td.tagName === "TH" ? 1 : 0,
          colSpan: Number(td.getAttribute("colspan") || 1),
          rowSpan: Number(td.getAttribute("rowspan") || 1),
          backgroundColor: null,
          children: kids,
        };
      }),
    })),
  };
}

/** HTML → Lexical, giữ bảng: thay mỗi <table> bằng đoạn giữ chỗ rồi thế bằng node bảng thật. */
function convertWithTables(html: string): any {
  const tables: string[] = [];
  const stripped = html.replace(/<table[\s\S]*?<\/table>/gi, (m) => {
    tables.push(m);
    return `<p>[[TABLE_${tables.length - 1}]]</p>`;
  });
  const lex: any = convertHTMLToLexical({ editorConfig, html: stripped, JSDOM });
  const textOf = (n: any): string => (n.children ?? []).map((c: any) => c.text ?? textOf(c)).join("");
  lex.root.children = lex.root.children.map((n: any) => {
    const m = n.type === "paragraph" ? textOf(n).match(/^\[\[TABLE_(\d+)\]\]$/) : null;
    return m ? buildTable(tables[Number(m[1])]) : n;
  });
  return lex;
}

/* ---------------- Bài viết ---------------- */
let na = 0;
for (const [slug, a] of Object.entries<any>(articles)) {
  const found = await payload.find({ collection: "news", where: { slug: { equals: slug } }, limit: 1, depth: 0 });
  const doc: any = found.docs[0];
  if (!doc) continue;
  const needsTable = a.hasTable && !hasTableNode(doc.body?.root);
  if (hasBody(doc.body) && !FORCE && !needsTable) continue;
  const lex: any = convertWithTables(a.html);
  lex.root = (await fixUploads(lex.root)) ?? lex.root;
  await payload.update({ collection: "news", id: doc.id, data: { body: lex } });
  na++;
}
log(`Bài viết: đã nhập nội dung cho ${na} bài.`);

/* ---------------- Chuẩn hoá slug sản phẩm lạ ---------------- */
const all = await payload.find({ collection: "products", limit: 2000, depth: 0, pagination: false });
for (const p of all.docs as any[]) {
  if (!/\//.test(p.slug) && p.slug !== "__trashed") continue;
  const clean = String(p.slug).split("/").filter(Boolean).pop()!.replace(/^__/, "");
  const taken = all.docs.some((x: any) => x.slug === clean && x.id !== p.id);
  const next = taken ? `${clean}-${p.id}` : clean;
  await payload.update({ collection: "products", id: p.id, data: { slug: next } });
  p.slug = next;
}

/* ---------------- Sản phẩm ---------------- */
let np = 0;
for (const p of all.docs as any[]) {
  const d = details[p.slug];
  if (!d) continue;
  if (p.info?.length && !FORCE) continue;
  const gallery = [];
  for (const g of d.gallery as string[]) {
    const id = await media(g);
    if (id) gallery.push({ image: id });
  }
  try {
  await payload.update({
    collection: "products",
    id: p.id,
    data: {
      groupLabel: d.group,
      info: Object.entries<string>(d.info).map(([label, value]) => ({ label, value })),
      gallery,
      packs: (d.packs as string[]).map((size) => ({ size })),
      accordions: (d.accordions as any[]).map((a) => ({ title: a.title, items: a.items.map((text: string) => ({ text })) })),
      usageTitle: d.usageTitle || "Hướng dẫn sử dụng",
      usageTable: (d.usageRows as string[][]).map((cells) => ({ cells: cells.map((text) => ({ text })) })),
      usageNote: d.usageNote,
    },
  });
  np++;
  } catch (e: any) {
    console.error("SP lỗi", p.slug, JSON.stringify(e?.data?.errors ?? e?.message));
  }
}
log(`Sản phẩm: đã nhập chi tiết cho ${np} sản phẩm.`);
process.exit(0);
