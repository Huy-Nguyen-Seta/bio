# Phân Bón Miền Nam – Next.js + Payload CMS

Bản dựng lại https://phanbonmiennam.com.vn bằng **Next.js 16 (App Router) + Tailwind v4 + Swiper**, quản lý nội dung bằng **Payload CMS 3** (nhúng sẵn trong Next, SQLite) — cùng mô hình với repo `webdearpulse`.

## Chạy

```bash
npm install
npm run seed            # lần đầu: nhập toàn bộ nội dung + ảnh hiện có vào CMS
ADMIN_EMAIL=ban@congty.vn ADMIN_PASSWORD='mat-khau-manh' npm run create-admin
npm run dev             # site: http://localhost:3000   |   CMS: http://localhost:3000/admin
```

Production: `npm run build && npm run start`. **Sửa nội dung trong /admin là lên web ngay** (hook `revalidate`), không cần build lại.

Biến môi trường (`.env.local`, xem `.env.example`): `PAYLOAD_SECRET` (bắt buộc, giữ cố định), `DATABASE_URI` (mặc định `file:./payload.db`), `MEDIA_DIR` (thư mục ảnh upload, mặc định `.payload-media`).
Khi deploy, đặt `payload.db` và thư mục ảnh ra ngoài thư mục code để không mất khi cập nhật, và backup 2 thứ này định kỳ.

## Quản lý nội dung ở /admin

| Nhóm | Mục | Sửa được gì |
|---|---|---|
| Trang | **Trang chủ** (8 tab) | banner, giới thiệu + 5 ảnh, số liệu, thẻ dịch vụ, nhãn hiệu, sản phẩm nổi bật, tin tức, cổ đông, phát triển bền vững, vì sao chọn, nhà máy |
| Trang | Sản phẩm - Dịch vụ / Đồng hành cùng nhà Nông / Liên hệ | banner, tiêu đề, các tab, địa chỉ, form, mã QR, hotline |
| Cài đặt website | Thông tin chung & SEO | tiêu đề/mô tả SEO, ảnh chia sẻ, favicon, logo, logo nhãn hiệu, nút nổi (email, điện thoại, Zalo, chat) |
| Cài đặt website | Menu điều hướng, Chân trang | menu + menu con, địa chỉ nhà máy/đơn vị, liên kết, mạng xã hội, ứng dụng, bản quyền |
| Sản phẩm | Sản phẩm, Danh mục sản phẩm | thêm/sửa/xoá 119 sản phẩm, ảnh, bảng thành phần, danh mục, nhãn hiệu, thứ tự |
| Nội dung | Tin tức & Đồng hành nhà nông, Thư viện ảnh | bài viết (ngày, ảnh, mô tả), upload ảnh |
| Khách hàng | Tin nhắn liên hệ, Email đăng ký | dữ liệu khách gửi từ form trên web |

Mẹo: ảnh upload một lần ở **Thư viện ảnh**, các nơi khác chỉ việc chọn lại. Đổi ảnh = chọn ảnh khác trong ô ảnh tương ứng.

## Cấu trúc

| Đường dẫn | Nội dung |
|---|---|
| `payload.config.ts` | cấu hình CMS |
| `src/cms/collections`, `src/cms/globals` | định nghĩa dữ liệu (sản phẩm, bài viết, trang…) |
| `src/cms/hooks/revalidate.ts` | làm mới trang khi nội dung đổi |
| `src/lib/content.ts` | lớp đọc dữ liệu CMS cho giao diện |
| `src/app/(frontend)` | các trang của site (`/`, `/san-pham-dich-vu`, `/dong-hanh-cung-nha-nong`, `/lien-he`, API form) |
| `src/app/(payload)` | giao diện quản trị `/admin` (do Payload sinh) |
| `src/components` | các section giao diện |
| `seed/data`, `public/images` | dữ liệu & ảnh gốc dùng cho `npm run seed` |
| `scripts/seed.ts`, `scripts/create-admin.ts` | nhập dữ liệu / tạo tài khoản |

Lệnh khác: `npm run generate:types` (sinh lại kiểu sau khi sửa schema), `SEED_FORCE=1 npm run seed` (ghi đè lại toàn bộ globals bằng dữ liệu gốc — sẽ mất chỉnh sửa trong CMS).
