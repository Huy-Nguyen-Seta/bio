import type { GlobalConfig } from "payload";
import { isAdmin } from "../access/isAdmin";
import { img } from "../fields";
import { revalidateGlobal } from "../hooks/revalidate";

export const FarmersPage: GlobalConfig = {
  slug: "farmers-page",
  label: "Trang Đồng hành cùng nhà Nông",
  admin: { group: "Trang" },
  access: { read: () => true, update: isAdmin },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    img("banner", "Ảnh banner đầu trang"),
    { name: "breadcrumb", type: "text", label: "Tên trên breadcrumb", defaultValue: "Đồng hành cùng nông dân" },
    { name: "heading", type: "text", label: "Tiêu đề", defaultValue: "Đồng hành cùng nhà Nông" },
    { name: "perPage", type: "number", label: "Số bài mỗi trang (lưới tin)", defaultValue: 15, min: 3 },
    {
      name: "tabs",
      type: "array",
      label: "Các tab",
      labels: { singular: "Tab", plural: "Tab" },
      fields: [
        { name: "label", type: "text", required: true, label: "Tên tab" },
        { name: "anchor", type: "text", required: true, label: "Mã tab (không dấu, VD: ky-thuat-canh-tac)" },
        { name: "big", type: "relationship", relationTo: "news", label: "Bài nổi bật (ảnh lớn ở giữa)" },
        { name: "items", type: "relationship", relationTo: "news", hasMany: true, label: "Danh sách bài (4 bài đầu có ảnh bên trái, còn lại cuộn bên phải)" },
      ],
    },
  ],
};
