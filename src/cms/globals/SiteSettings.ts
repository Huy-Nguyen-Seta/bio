import type { GlobalConfig } from "payload";
import { isAdmin } from "../access/isAdmin";
import { img } from "../fields";
import { revalidateGlobal } from "../hooks/revalidate";

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  label: "Thông tin chung & SEO",
  admin: { group: "Cài đặt website" },
  access: { read: () => true, update: isAdmin },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "SEO",
          fields: [
            { name: "title", type: "text", required: true, label: "Tiêu đề trang (SEO)", defaultValue: "Công ty Cổ phần Phân Bón Miền Nam – Nâng tầm nông sản Việt" },
            { name: "description", type: "textarea", required: true, label: "Mô tả (SEO)" },
            img("ogImage", "Ảnh chia sẻ mạng xã hội (OG)"),
            img("favicon", "Biểu tượng tab trình duyệt (favicon)"),
          ],
        },
        {
          label: "Logo",
          fields: [
            img("logo", "Logo chính (header)", { required: true }),
            img("vinachemStrip", "Thanh “Thành viên Tập đoàn Hóa chất Việt Nam” (trên cùng header)"),
            {
              name: "groupLogos",
              type: "array",
              label: "Logo nhãn hiệu cạnh header",
              labels: { singular: "Logo", plural: "Logo" },
              fields: [img("image", "Ảnh logo", { required: true })],
            },
          ],
        },
        {
          label: "Nút nổi bên phải",
          fields: [
            { name: "ctaEmail", type: "text", label: "Email (mailto)", defaultValue: "lienhe@phanbonmiennam.com.vn" },
            { name: "ctaPhone", type: "text", label: "Số điện thoại (số liền, không dấu cách)", defaultValue: "02838325889" },
            { name: "ctaZalo", type: "text", label: "Link Zalo", defaultValue: "https://zalo.me/3442510790715232821" },
            { name: "chatHref", type: "text", label: "Link bong bóng “Hỏi đáp cùng AI”", defaultValue: "/ho-tro" },
            { name: "scanTitle", type: "text", label: "Tiêu đề cửa sổ quét QR", defaultValue: "Đưa camera vào mã QR trên bao bì sản phẩm" },
          ],
        },
      ],
    },
  ],
};
