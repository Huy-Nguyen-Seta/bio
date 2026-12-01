/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * Đổi mọi địa chỉ tuyệt đối của site cũ (https://phanbonmiennam.com.vn/...) lưu trong CMS thành đường dẫn nội bộ.
 * Địa chỉ email (...@phanbonmiennam.com.vn) được giữ nguyên.
 *   npx payload run scripts/rewrite-links.ts
 */
import { getPayload } from "payload";
import config from "../payload.config";

const SITE = process.env.NEXT_PUBLIC_SERVER_URL || "https://biomax.vn";
const RE = /https?:\/\/(?:www\.)?phanbonmiennam\.com\.vn(\/[^\s"]*)?/gi;
const fix = (s: string) => s.replace(RE, (_m, path) => path || SITE);

let changed = 0;
function walk(v: any): any {
  if (typeof v === "string") {
    const n = fix(v);
    if (n !== v) changed++;
    return n;
  }
  if (Array.isArray(v)) return v.map(walk);
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)]));
  return v;
}

const payload = await getPayload({ config: await config });
const globals = ["site-settings", "header", "footer", "home-page", "products-page", "farmers-page", "contact-page"] as const;
for (const slug of globals) {
  const before = changed;
  const doc = await payload.findGlobal({ slug, depth: 0 });
  const next = walk(doc);
  if (changed !== before) await payload.updateGlobal({ slug, data: next });
  payload.logger.info(`${slug}: ${changed - before} chuỗi đã đổi`);
}
for (const collection of ["news", "products"] as const) {
  const before = changed;
  const { docs } = await payload.find({ collection, limit: 2000, depth: 0, pagination: false });
  for (const d of docs) {
    const b = changed;
    const next = walk(d);
    if (changed !== b) await payload.update({ collection, id: d.id, data: next });
  }
  payload.logger.info(`${collection}: ${changed - before} chuỗi đã đổi`);
}
payload.logger.info(`Xong — tổng ${changed} chuỗi đã đổi.`);
process.exit(0);
