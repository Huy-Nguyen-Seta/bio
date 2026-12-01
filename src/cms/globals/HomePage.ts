import type { GlobalConfig } from "payload";
import { isAdmin } from "../access/isAdmin";
import { img } from "../fields";
import { revalidateGlobal } from "../hooks/revalidate";

const text = (name: string, label: string, defaultValue?: string) => ({ name, type: "text" as const, label, ...(defaultValue ? { defaultValue } : {}) });

export const HomePage: GlobalConfig = {
  slug: "home-page",
  label: "Trang chủ",
  admin: { group: "Trang" },
  access: { read: () => true, update: isAdmin },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Banner",
          fields: [
            {
              name: "banner",
              type: "array",
              label: "Các slide banner",
              labels: { singular: "Slide", plural: "Slide" },
              minRows: 1,
              fields: [img("image", "Ảnh banner (tỉ lệ ~1920×860)", { required: true }), text("alt", "Mô tả ảnh (alt)")],
            },
          ],
        },
        {
          label: "Giới thiệu",
          fields: [
            {
              name: "about",
              type: "group",
              label: "Khối giới thiệu",
              fields: [
                text("eyebrow", "Dòng nhỏ phía trên", "Công ty Cổ phần Phân Bón Miền Nam"),
                text("title", "Tiêu đề lớn", "TỰ HÀO THƯƠNG HIỆU QUỐC GIA VIỆT NAM NĂM 2026"),
                { name: "desc", type: "textarea", label: "Đoạn mô tả" },
                text("buttonLabel", "Chữ trên nút", "Tìm hiểu thêm"),
                text("buttonHref", "Link nút"),
                img("bg", "Ảnh nền mờ phía sau (lá lúa)"),
                img("imgGreenhouse", "Ảnh 1 – nhà màng (hàng trên, giữa)"),
                img("imgSpray", "Ảnh 2 – phun thuốc (hàng trên, phải)"),
                img("imgMain", "Ảnh 3 – bắp ngô (hàng dưới, rộng)"),
                img("imgCard", "Ảnh nền thẻ số “50+”"),
                img("imgSoil", "Ảnh 5 – mầm cây N-P-K (hàng dưới, phải)"),
                text("yearsNumber", "Số trên thẻ", "50"),
                text("yearsLabel", "Chữ dưới số", "Năm hình thành và phát triển (19/4/1976-nay)"),
              ],
            },
            {
              name: "stats",
              type: "array",
              label: "Số liệu nổi bật",
              labels: { singular: "Số liệu", plural: "Số liệu" },
              fields: [
                img("icon", "Biểu tượng", { required: true }),
                { name: "number", type: "text", required: true, label: "Con số (VD: 800.000 hoặc 05)" },
                { name: "plus", type: "checkbox", defaultValue: true, label: "Có dấu “+”" },
                { name: "label", type: "text", required: true, label: "Mô tả" },
              ],
            },
          ],
        },
        {
          label: "Dịch vụ & nhãn hiệu",
          fields: [
            text("servicesTitle", "Tiêu đề khối dịch vụ", "Sản phẩm - Dịch vụ chính"),
            {
              name: "services",
              type: "array",
              label: "Thẻ sản phẩm / dịch vụ",
              labels: { singular: "Thẻ", plural: "Thẻ" },
              fields: [
                { name: "title", type: "text", required: true, label: "Tên" },
                { name: "href", type: "text", required: true, label: "Link" },
                img("image", "Ảnh", { required: true }),
                text("tag", "Chữ nhỏ dưới tên (để trống = “Chi tiết”)"),
              ],
            },
            text("brandsTitle", "Tiêu đề khối nhãn hiệu", "Nhãn hiệu của Phân Bón Miền Nam"),
            {
              name: "brands",
              type: "array",
              label: "Nhãn hiệu",
              labels: { singular: "Nhãn hiệu", plural: "Nhãn hiệu" },
              fields: [img("image", "Logo", { required: true }), { name: "href", type: "text", required: true, label: "Link" }],
            },
          ],
        },
        {
          label: "Sản phẩm nổi bật",
          fields: [
            text("productsEyebrow", "Dòng nhỏ", "Sản phẩm dịch vụ"),
            text("productsTitle", "Tiêu đề", "Sản phẩm nổi bật"),
            { name: "featuredProducts", type: "relationship", relationTo: "products", hasMany: true, label: "Sản phẩm nổi bật (kéo thả để đổi thứ tự)" },
          ],
        },
        {
          label: "Tin tức",
          fields: [
            text("fieldTitle", "Tiêu đề khối “Đồng hành cùng nhà Nông”", "Đồng hành cùng nhà Nông"),
            { name: "fieldBig", type: "relationship", relationTo: "news", label: "Bài lớn ở giữa" },
            { name: "fieldList", type: "relationship", relationTo: "news", hasMany: true, label: "Danh sách bài (4 bài đầu có ảnh bên trái, còn lại cuộn bên phải)" },
            {
              name: "newsColumns",
              type: "array",
              label: "Các cột tin (Tin mới / Tin khuyến mại)",
              labels: { singular: "Cột", plural: "Cột" },
              maxRows: 2,
              fields: [
                { name: "title", type: "text", required: true, label: "Tiêu đề cột" },
                { name: "items", type: "relationship", relationTo: "news", hasMany: true, label: "Bài viết (bài đầu to, 2 bài sau nhỏ)" },
              ],
            },
          ],
        },
        {
          label: "Quan hệ cổ đông",
          fields: [
            {
              name: "shareholders",
              type: "group",
              label: "Khối cổ đông",
              fields: [
                text("title", "Tiêu đề", "Quan hệ cổ đông"),
                { name: "desc", type: "textarea", label: "Mô tả" },
                text("detailLabel", "Chữ link “Chi tiết”", "Chi tiết"),
                text("detailHref", "Link “Chi tiết”", "/co-dong"),
                img("bg", "Ảnh nền phía trên"),
                {
                  name: "cards",
                  type: "array",
                  label: "3 thẻ (Báo cáo tài chính, Đại hội…)",
                  labels: { singular: "Thẻ", plural: "Thẻ" },
                  fields: [
                    { name: "title", type: "text", required: true, label: "Tiêu đề" },
                    { name: "href", type: "text", required: true, label: "Link" },
                    img("image", "Ảnh", { required: true }),
                    {
                      name: "color",
                      type: "select",
                      defaultValue: "green",
                      label: "Màu thanh tiêu đề",
                      options: [
                        { label: "Xanh lá", value: "green" },
                        { label: "Vàng", value: "yellow" },
                        { label: "Cam", value: "orange" },
                      ],
                    },
                  ],
                },
                {
                  name: "docs",
                  type: "array",
                  label: "Tài liệu mới nhất",
                  labels: { singular: "Tài liệu", plural: "Tài liệu" },
                  fields: [
                    { name: "year", type: "text", label: "Năm (VD: Năm 2026)" },
                    { name: "title", type: "text", required: true, label: "Tên tài liệu" },
                    { name: "href", type: "text", required: true, label: "Link" },
                    { name: "date", type: "text", label: "Ngày (VD: 21/10/2026)" },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: "Phát triển bền vững",
          fields: [
            {
              name: "sustain",
              type: "group",
              label: "Khối phát triển bền vững",
              fields: [
                img("bg", "Ảnh nền"),
                text("title", "Tiêu đề", "Phát triển bền vững"),
                { name: "desc", type: "textarea", label: "Mô tả" },
                text("buttonLabel", "Chữ trên nút", "Tìm hiểu thêm"),
                text("buttonHref", "Link nút", "/phat-trien-ben-vung"),
                {
                  name: "items",
                  type: "array",
                  label: "4 ô kính mờ",
                  labels: { singular: "Ô", plural: "Ô" },
                  fields: [{ name: "title", type: "text", required: true, label: "Tiêu đề" }, text("href", "Link", "/phat-trien-ben-vung")],
                },
              ],
            },
          ],
        },
        {
          label: "Vì sao chọn & Nhà máy",
          fields: [
            {
              name: "why",
              type: "group",
              label: "Vì sao chọn chúng tôi",
              fields: [
                text("title", "Tiêu đề", "Vì sao chọn chúng tôi"),
                { name: "desc", type: "textarea", label: "Mô tả" },
                text("buttonLabel", "Chữ trên nút", "Tìm hiểu thêm"),
                {
                  name: "items",
                  type: "array",
                  label: "Các thẻ",
                  labels: { singular: "Thẻ", plural: "Thẻ" },
                  fields: [
                    { name: "title", type: "text", required: true, label: "Tiêu đề" },
                    { name: "desc", type: "textarea", label: "Mô tả (hiện khi rê chuột)" },
                    img("image", "Ảnh", { required: true }),
                    text("href", "Link nút", "#"),
                  ],
                },
              ],
            },
            text("factoriesTitle", "Tiêu đề khối nhà máy", "Nhà máy"),
            text("mapLabel", "Chữ “Xem trên Googlemap”", "Xem trên Googlemap"),
            {
              name: "factories",
              type: "array",
              label: "Các nhà máy",
              labels: { singular: "Nhà máy", plural: "Nhà máy" },
              fields: [
                { name: "title", type: "text", required: true, label: "Tên nhà máy" },
                img("image", "Ảnh (tỉ lệ 2:1)", { required: true }),
                text("mapHref", "Link Google Maps"),
                { name: "address", type: "text", label: "Địa chỉ" },
                {
                  name: "phones",
                  type: "array",
                  label: "Điện thoại / Fax",
                  labels: { singular: "Số", plural: "Số" },
                  fields: [{ name: "label", type: "text", required: true, label: "Số" }, { name: "fax", type: "checkbox", defaultValue: false, label: "Là số Fax" }],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};
