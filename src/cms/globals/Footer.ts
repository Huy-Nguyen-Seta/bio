import type { GlobalConfig } from "payload";
import { isAdmin } from "../access/isAdmin";
import { addressBlocksField, img, linesField, linkItems } from "../fields";
import { revalidateGlobal } from "../hooks/revalidate";

export const Footer: GlobalConfig = {
  slug: "footer",
  label: "Chân trang (Footer)",
  admin: { group: "Cài đặt website" },
  access: { read: () => true, update: isAdmin },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Công ty",
          fields: [
            { name: "companyName", type: "text", required: true, label: "Tên công ty", defaultValue: "Công ty Cổ phần Phân Bón Miền Nam" },
            img("companyLogo", "Logo trong footer (hiển thị màu trắng)"),
            linesField("companyLines"),
            {
              name: "badges",
              type: "array",
              label: "Chứng nhận / huy hiệu",
              labels: { singular: "Huy hiệu", plural: "Huy hiệu" },
              fields: [img("image", "Ảnh", { required: true })],
            },
          ],
        },
        {
          label: "Nhà máy & đơn vị",
          fields: [
            {
              name: "columns",
              type: "array",
              label: "Cột địa chỉ",
              labels: { singular: "Cột", plural: "Cột" },
              maxRows: 2,
              fields: [addressBlocksField("blocks", "Các khối địa chỉ")],
            },
          ],
        },
        {
          label: "Liên kết",
          fields: [
            { name: "quickLinksTitle", type: "text", label: "Tiêu đề cột liên kết", defaultValue: "Liên kết nhanh" },
            linkItems("quickLinks", "Liên kết nhanh"),
            linkItems("policyLinks", "Liên kết chân trang (Điều khoản, Sitemap…)"),
            { name: "copyright", type: "text", label: "Dòng bản quyền", defaultValue: "© 2025 Công ty Cổ phần Phân Bón Miền Nam. All Rights Reserved." },
          ],
        },
        {
          label: "Đăng ký, mạng xã hội, ứng dụng",
          fields: [
            { name: "newsletterTitle", type: "text", label: "Tiêu đề form nhận tin", defaultValue: "Đăng ký để nhận hướng dẫn, kỹ thuật, thông tin khuyến mãi, sản phẩm mới sớm nhất!" },
            { name: "newsletterButton", type: "text", label: "Nút gửi", defaultValue: "Gửi ngay" },
            {
              name: "social",
              type: "array",
              label: "Mạng xã hội",
              labels: { singular: "Kênh", plural: "Kênh" },
              fields: [img("image", "Biểu tượng", { required: true }), { name: "href", type: "text", required: true, label: "Link" }],
            },
            img("moitImage", "Huy hiệu “Đã thông báo Bộ Công Thương”"),
            { name: "moitHref", type: "text", label: "Link huy hiệu Bộ Công Thương", defaultValue: "http://online.gov.vn" },
            {
              name: "apps",
              type: "array",
              label: "Nút tải ứng dụng",
              labels: { singular: "Ứng dụng", plural: "Ứng dụng" },
              fields: [img("image", "Ảnh nút (Google Play / App Store)", { required: true }), { name: "href", type: "text", required: true, label: "Link" }],
            },
          ],
        },
      ],
    },
  ],
};
