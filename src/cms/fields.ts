import type { Field } from "payload";

/** Trường chọn ảnh từ thư viện Media. */
export const img = (name: string, label: string, extra: Partial<Field> = {}): Field =>
  ({ name, type: "upload", relationTo: "media", label, ...extra }) as Field;

/** Danh sách các dòng thông tin (địa chỉ / điện thoại / fax / văn bản) — dùng cho footer & trang liên hệ. */
export const linesField = (name = "lines"): Field => ({
  name,
  type: "array",
  label: "Các dòng thông tin",
  labels: { singular: "Dòng", plural: "Dòng" },
  fields: [
    {
      name: "kind",
      type: "select",
      label: "Loại",
      defaultValue: "text",
      options: [
        { label: "Địa chỉ", value: "addr" },
        { label: "Điện thoại", value: "tel" },
        { label: "Fax", value: "fax" },
        { label: "Email", value: "mail" },
        { label: "Website", value: "web" },
        { label: "Văn bản", value: "text" },
      ],
    },
    {
      name: "items",
      type: "array",
      label: "Nội dung (nhiều mục sẽ nối bằng dấu “–”)",
      labels: { singular: "Mục", plural: "Mục" },
      fields: [
        { name: "label", type: "text", required: true, label: "Chữ hiển thị" },
        { name: "href", type: "text", label: "Link (tuỳ chọn — tel:..., https://..., mailto:...)" },
      ],
    },
  ],
});

/** Nhóm các khối địa chỉ (nhà máy, văn phòng…). */
export const addressBlocksField = (name: string, label: string, withMap = false): Field => ({
  name,
  type: "array",
  label,
  labels: { singular: "Khối địa chỉ", plural: "Khối địa chỉ" },
  fields: [
    { name: "title", type: "text", required: true, label: "Tiêu đề (tên đơn vị)" },
    ...(withMap ? [{ name: "mapHref", type: "text", label: "Link “Xem bản đồ”" } as Field] : []),
    linesField(),
  ],
});

export const linkItems = (name: string, label: string): Field => ({
  name,
  type: "array",
  label,
  labels: { singular: "Liên kết", plural: "Liên kết" },
  fields: [
    { name: "label", type: "text", required: true, label: "Chữ hiển thị" },
    { name: "href", type: "text", required: true, label: "Đường dẫn" },
  ],
});
