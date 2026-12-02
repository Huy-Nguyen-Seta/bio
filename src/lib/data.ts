/** Đổi mọi địa chỉ tuyệt đối của site cũ (phanbonmiennam.com.vn) thành đường dẫn nội bộ. */
const OLD_SITE = /^https?:\/\/(?:www\.)?phanbonmiennam\.com\.vn(?=\/|$)/i;
const BIOMAX_SITE = /^https?:\/\/(?:www\.)?biomax\.vn(?=\/|$)/i;

export function link(href: string) {
  if (!href || href === "#") return "#";
  if (/^(tel:|mailto:|#)/i.test(href)) return href;
  if (/^https?:\/\//i.test(href)) {
    const rest = href.replace(OLD_SITE, "").replace(BIOMAX_SITE, "");
    return rest === href ? href : rest || "/";
  }
  return href.startsWith("/") ? href : `/${href}`;
}
