import path from "path";
import type { CollectionConfig } from "payload";
import { isAdmin } from "../access/isAdmin";
import { revalidateCollection, revalidateCollectionDelete } from "../hooks/revalidate";

export const Media: CollectionConfig = {
  slug: "media",
  labels: { singular: "Ảnh", plural: "Thư viện ảnh" },
  admin: { useAsTitle: "alt", defaultColumns: ["filename", "alt", "updatedAt"], group: "Nội dung" },
  access: { read: () => true, create: isAdmin, update: isAdmin, delete: isAdmin },
  hooks: { afterChange: [revalidateCollection], afterDelete: [revalidateCollectionDelete] },
  fields: [{ name: "alt", type: "text", label: "Mô tả ảnh (alt)" }],
  upload: {
    staticDir: process.env.MEDIA_DIR || path.resolve(process.cwd(), ".payload-media"),
    mimeTypes: ["image/*"],
    adminThumbnail: "thumbnail",
    imageSizes: [{ name: "thumbnail", width: 400 }],
  },
};
