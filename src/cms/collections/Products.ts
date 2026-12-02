import type { CollectionConfig } from "payload";
import { isAdmin } from "../access/isAdmin";
import { revalidateCollection, revalidateCollectionDelete } from "../hooks/revalidate";

export const Products: CollectionConfig = {
  slug: "products",
  labels: { singular: "Sản phẩm", plural: "Sản phẩm" },
  admin: { useAsTitle: "name", defaultColumns: ["name", "brand", "categories", "inMainList", "sortOrder"], group: "Sản phẩm", listSearchableFields: ["name", "slug"] },
  defaultSort: "sortOrder",
  access: { read: () => true, create: isAdmin, update: isAdmin, delete: isAdmin },
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (data) {
          data.name = [data.line1, data.line2].filter(Boolean).join(" ");
          if (/biomax/i.test(`${data.line1 ?? ""} ${data.slug ?? ""}`)) data.brand = "biomax";
        }
        return data;
      },
    ],
    afterChange: [revalidateCollection],
    afterDelete: [revalidateCollectionDelete],
  },
  fields: [
    { name: "name", type: "text", admin: { hidden: true } },
    { name: "line1", type: "text", required: true, label: "Dòng tên 1", admin: { description: "VD: Phân Bón Miền Nam" } },
    { name: "line2", type: "text", label: "Dòng tên 2", admin: { description: "VD: NPK 22-4-4+13S+TE" } },
    { name: "slug", type: "text", required: true, unique: true, label: "Đường dẫn (slug)" },
    { name: "image", type: "upload", relationTo: "media", label: "Ảnh bao bì" },
    { name: "alt", type: "text", label: "Mô tả ảnh (alt)" },
    { name: "categories", type: "relationship", relationTo: "product-categories", hasMany: true, label: "Danh mục", admin: { description: "Chọn danh mục con là đủ — danh mục cha tự bao gồm." } },
    {
      name: "brand",
      type: "select",
      label: "Nhãn hiệu",
      defaultValue: "phan-bon-mien-nam",
      options: [
        { label: "Biomax", value: "biomax" },
        { label: "Phân Bón Miền Nam", value: "phan-bon-mien-nam" },
        { label: "Phân Bón Con Én Đỏ", value: "phan-bon-con-en-do" },
        { label: "Supe Lân Long Thành", value: "supe-lan-long-thanh" },
        { label: "Khác", value: "khac" },
      ],
    },
    { name: "inMainList", type: "checkbox", defaultValue: true, label: "Hiện trong danh sách “Tất cả sản phẩm”" },
    { name: "sortOrder", type: "number", defaultValue: 0, label: "Thứ tự hiển thị (nhỏ → lớn)" },
    { name: "groupLabel", type: "text", label: "Nhóm hiển thị trên trang chi tiết", admin: { description: "VD: Phân bón NPK" } },
    {
      name: "info",
      type: "array",
      label: "Thông tin sản phẩm (Mã SP, Thương hiệu, Xuất xứ, HSD…)",
      labels: { singular: "Dòng", plural: "Dòng" },
      fields: [
        { name: "label", type: "text", required: true, label: "Tên thông tin" },
        { name: "value", type: "text", required: true, label: "Giá trị" },
      ],
    },
    {
      name: "gallery",
      type: "array",
      label: "Ảnh chi tiết (mặt trước, mặt sau…)",
      labels: { singular: "Ảnh", plural: "Ảnh" },
      fields: [{ name: "image", type: "upload", relationTo: "media", required: true, label: "Ảnh" }],
    },
    {
      name: "packs",
      type: "array",
      label: "Quy cách bao bì",
      labels: { singular: "Quy cách", plural: "Quy cách" },
      fields: [{ name: "size", type: "text", required: true, label: "VD: 50kg" }],
    },
    {
      name: "accordions",
      type: "array",
      label: "Các mục thông tin (Công dụng, Cảnh báo, Bảo quản…)",
      labels: { singular: "Mục", plural: "Mục" },
      fields: [
        { name: "title", type: "text", required: true, label: "Tiêu đề mục" },
        {
          name: "items",
          type: "array",
          label: "Các dòng",
          labels: { singular: "Dòng", plural: "Dòng" },
          fields: [{ name: "text", type: "text", required: true, label: "Nội dung (hỗ trợ <sub> <sup>)" }],
        },
      ],
    },
    { name: "usageTitle", type: "text", label: "Tiêu đề bảng hướng dẫn sử dụng", defaultValue: "Hướng dẫn sử dụng" },
    {
      name: "usageTable",
      type: "array",
      label: "Bảng hướng dẫn sử dụng",
      labels: { singular: "Hàng", plural: "Hàng" },
      admin: { description: "Hàng đầu tiên là tiêu đề các cột." },
      fields: [
        {
          name: "cells",
          type: "array",
          label: "Các ô",
          labels: { singular: "Ô", plural: "Ô" },
          fields: [{ name: "text", type: "text", label: "Nội dung ô" }],
        },
      ],
    },
    { name: "usageNote", type: "textarea", label: "Ghi chú dưới bảng" },
    {
      name: "rows",
      type: "array",
      label: "Bảng thành phần",
      labels: { singular: "Dòng", plural: "Dòng" },
      admin: { description: "Hỗ trợ chỉ số trên/dưới: dùng <sub>ts</sub> và <sup>3</sup>." },
      fields: [
        { name: "k", type: "text", required: true, label: "Chỉ tiêu" },
        { name: "v", type: "text", required: true, label: "Giá trị" },
      ],
    },
  ],
};
