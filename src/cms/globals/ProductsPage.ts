import type { GlobalConfig } from "payload";
import { isAdmin } from "../access/isAdmin";
import { img } from "../fields";
import { revalidateGlobal } from "../hooks/revalidate";

export const ProductsPage: GlobalConfig = {
  slug: "products-page",
  label: "Trang Sản phẩm - Dịch vụ",
  admin: { group: "Trang" },
  access: { read: () => true, update: isAdmin },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    img("banner", "Ảnh banner đầu trang"),
    { name: "breadcrumb", type: "text", label: "Tên trên breadcrumb", defaultValue: "Sản phẩm - Dịch vụ" },
    { name: "heading", type: "text", label: "Tiêu đề", defaultValue: "Sản phẩm - Dịch vụ" },
    { name: "searchPlaceholder", type: "text", label: "Chữ gợi ý ô tìm kiếm", defaultValue: "Nhập từ khóa" },
    { name: "categoriesTitle", type: "text", label: "Tiêu đề cột danh mục", defaultValue: "Sản phẩm - Dịch vụ" },
    { name: "brandsTitle", type: "text", label: "Tiêu đề cột nhãn hiệu", defaultValue: "Nhãn hiệu" },
  ],
};
