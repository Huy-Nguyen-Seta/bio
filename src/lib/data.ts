/** Đổi mọi địa chỉ tuyệt đối của site cũ (phanbonmiennam.com.vn) thành đường dẫn nội bộ. */
const OLD_SITE = /^https?:\/\/(?:www\.)?phanbonmiennam\.com\.vn(?=\/|$)/i;

export function link(href: string) {
  if (!href || href === "#") return "#";
  if (/^(tel:|mailto:|#)/i.test(href)) return href;
  if (/^https?:\/\//i.test(href)) {
    const rest = href.replace(OLD_SITE, "");
    return rest === href ? href : rest || "/";
  }
  return href.startsWith("/") ? href : `/${href}`;
}
