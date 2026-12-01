import type { CollectionConfig } from "payload";
import { isAdmin } from "../access/isAdmin";

export const Users: CollectionConfig = {
  slug: "users",
  labels: { singular: "Quản trị viên", plural: "Quản trị viên" },
  admin: { useAsTitle: "email", defaultColumns: ["email"], group: "Hệ thống" },
  access: { read: isAdmin, create: isAdmin, update: isAdmin, delete: isAdmin },
  auth: true,
  fields: [],
};
