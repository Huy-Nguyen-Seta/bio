import type { CollectionConfig } from "payload";
import { isAdmin } from "../access/isAdmin";

export const Subscribers: CollectionConfig = {
  slug: "subscribers",
  labels: { singular: "Email đăng ký", plural: "Email đăng ký nhận tin" },
  admin: { useAsTitle: "email", defaultColumns: ["email", "createdAt"], group: "Khách hàng" },
  defaultSort: "-createdAt",
  access: { read: isAdmin, create: isAdmin, update: isAdmin, delete: isAdmin },
  fields: [{ name: "email", type: "email", required: true, unique: true, label: "Email" }],
};
