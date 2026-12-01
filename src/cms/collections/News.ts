import type { CollectionConfig } from "payload";
import { isAdmin } from "../access/isAdmin";
import { revalidateCollection, revalidateCollectionDelete } from "../hooks/revalidate";

export const News: CollectionConfig = {
  slug: "news",
  labels: { singular: "Bài viết", plural: "Tin tức & Đồng hành nhà nông" },
  admin: { useAsTitle: "title", defaultColumns: ["title", "group", "date"], group: "Nội dung", listSearchableFields: ["title", "slug"] },
  defaultSort: "-date",
  access: { read: () => true, create: isAdmin, update: isAdmin, delete: isAdmin },
  hooks: { afterChange: [revalidateCollection], afterDelete: [revalidateCollectionDelete] },
  fields: [
    { name: "title", type: "text", required: true, label: "Tiêu đề" },
    { name: "slug", type: "text", required: true, unique: true, label: "Đường dẫn (slug)" },
    {
      name: "group",
      type: "select",
      required: true,
      label: "Chuyên mục",
      defaultValue: "nha-nong",
      options: [
        { label: "Đồng hành cùng nhà nông", value: "nha-nong" },
        { label: "Tin mới", value: "tin-moi" },
        { label: "Tin khuyến mại", value: "khuyen-mai" },
      ],
      admin: { description: "“Đồng hành cùng nhà nông” sẽ hiện trong lưới tin ở trang /dong-hanh-cung-nha-nong/." },
    },
    { name: "date", type: "date", label: "Ngày đăng", admin: { date: { pickerAppearance: "dayOnly", displayFormat: "dd-MM-yyyy" } } },
    { name: "image", type: "upload", relationTo: "media", label: "Ảnh đại diện" },
    { name: "excerpt", type: "textarea", label: "Mô tả ngắn" },
    { name: "body", type: "richText", label: "Nội dung bài viết", admin: { description: "Soạn trực quan: tiêu đề, in đậm, danh sách, bảng, chèn ảnh từ thư viện…" } },
    { name: "externalHref", type: "text", label: "Link bài viết (tuỳ chọn)", admin: { description: "Để trống: tự tạo theo chuyên mục. Dán link đầy đủ nếu bài viết nằm ở nơi khác." } },
  ],
};
