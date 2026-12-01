import type { GlobalConfig } from "payload";
import { isAdmin } from "../access/isAdmin";
import { addressBlocksField, img } from "../fields";
import { revalidateGlobal } from "../hooks/revalidate";

export const ContactPage: GlobalConfig = {
  slug: "contact-page",
  label: "Trang Liên hệ",
  admin: { group: "Trang" },
  access: { read: () => true, update: isAdmin },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    { name: "breadcrumb", type: "text", label: "Tên trên breadcrumb", defaultValue: "Liên hệ" },
    { name: "heading", type: "text", label: "Tiêu đề", defaultValue: "Liên hệ" },
    addressBlocksField("addressBlocks", "Danh sách địa chỉ (cột trái)", true),
    { name: "formHeading", type: "text", label: "Tiêu đề form", defaultValue: "Gửi thông tin đến Công ty Cổ phần Phân Bón Miền Nam" },
    { name: "formIntro", type: "text", label: "Lời dẫn", defaultValue: "Mọi sự hợp tác tốt đẹp đều bắt đầu từ một cuộc trò chuyện. Hãy liên hệ với chúng tôi, mọi mong muốn của bạn" },
    { name: "formIntroHighlight", type: "text", label: "Cụm từ nhấn màu xanh", defaultValue: "sẽ được lắng nghe" },
    { name: "submitLabel", type: "text", label: "Nút gửi", defaultValue: "Gửi ngay" },
    { name: "successMessage", type: "text", label: "Thông báo gửi thành công", defaultValue: "Cảm ơn bạn! Chúng tôi sẽ liên hệ sớm nhất." },
    { name: "socialTitle", type: "text", label: "Tiêu đề khối kết nối", defaultValue: "Kết nối với chúng tôi" },
    {
      name: "socials",
      type: "array",
      label: "Thẻ kết nối / mua hàng (kèm mã QR)",
      labels: { singular: "Thẻ", plural: "Thẻ" },
      fields: [
        { name: "text", type: "text", required: true, label: "Chữ mô tả" },
        { name: "href", type: "text", required: true, label: "Link" },
        img("logo", "Logo / biểu tượng"),
        img("qr", "Mã QR"),
      ],
    },
    { name: "hotline", type: "text", label: "Số hotline", defaultValue: "1900 5555 46" },
    img("decoration", "Hình lúa trang trí bên trái"),
  ],
};
