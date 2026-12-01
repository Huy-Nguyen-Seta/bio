import type { CollectionConfig } from "payload";
import { isAdmin } from "../access/isAdmin";
import { revalidateCollection, revalidateCollectionDelete } from "../hooks/revalidate";

export const ProductCategories: CollectionConfig = {
  slug: "product-categories",
  labels: { singular: "Danh mục sản phẩm", plural: "Danh mục sản phẩm" },
  admin: { useAsTitle: "label", defaultColumns: ["label", "slug", "parent", "order"], group: "Sản phẩm" },
  defaultSort: "order",
  access: { read: () => true, create: isAdmin, update: isAdmin, delete: isAdmin },
  hooks: { afterChange: [revalidateCollection], afterDelete: [revalidateCollectionDelete] },
  fields: [
    { name: "label", type: "text", required: true, label: "Tên danh mục" },
    { name: "slug", type: "text", required: true, unique: true, label: "Đường dẫn (slug)", admin: { description: "VD: phan-bon-npk → /san-pham-dich-vu/phan-bon/phan-bon-npk/" } },
    { name: "parent", type: "relationship", relationTo: "product-categories", label: "Danh mục cha", admin: { description: "Để trống nếu là danh mục gốc." } },
    { name: "order", type: "number", label: "Thứ tự", defaultValue: 0 },
  ],
};
