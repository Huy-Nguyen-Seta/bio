import type { CollectionConfig } from "payload";
import { isAdmin } from "../access/isAdmin";

export const ContactMessages: CollectionConfig = {
  slug: "contact-messages",
  labels: { singular: "Liên hệ", plural: "Tin nhắn liên hệ" },
  admin: { useAsTitle: "name", defaultColumns: ["name", "email", "tel", "createdAt", "handled"], group: "Khách hàng" },
  defaultSort: "-createdAt",
  // Form ngoài site ghi qua route /api/contact (local API) nên không mở quyền create công khai.
  access: { read: isAdmin, create: isAdmin, update: isAdmin, delete: isAdmin },
  fields: [
    { name: "name", type: "text", required: true, label: "Họ và tên" },
    { name: "email", type: "email", required: true, label: "Email" },
    { name: "tel", type: "text", required: true, label: "Số điện thoại" },
    { name: "subject", type: "text", label: "Tiêu đề" },
    { name: "message", type: "textarea", required: true, label: "Nội dung" },
    { name: "handled", type: "checkbox", defaultValue: false, label: "Đã xử lý" },
  ],
};
