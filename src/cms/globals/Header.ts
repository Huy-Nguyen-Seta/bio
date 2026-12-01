import type { GlobalConfig } from "payload";
import { isAdmin } from "../access/isAdmin";
import { revalidateGlobal } from "../hooks/revalidate";

export const Header: GlobalConfig = {
  slug: "header",
  label: "Menu điều hướng (Header)",
  admin: { group: "Cài đặt website" },
  access: { read: () => true, update: isAdmin },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      name: "navItems",
      type: "array",
      label: "Menu",
      labels: { singular: "Mục menu", plural: "Mục menu" },
      fields: [
        { name: "label", type: "text", required: true, label: "Tên mục" },
        { name: "href", type: "text", required: true, label: "Đường dẫn" },
        {
          name: "children",
          type: "array",
          label: "Menu con (dropdown)",
          labels: { singular: "Mục con", plural: "Mục con" },
          fields: [
            { name: "label", type: "text", required: true, label: "Tên mục" },
            { name: "href", type: "text", required: true, label: "Đường dẫn" },
          ],
        },
      ],
    },
    { name: "searchPlaceholder", type: "text", label: "Chữ gợi ý ô tìm kiếm", defaultValue: "Tìm kiếm" },
  ],
};
