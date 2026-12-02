# Đổi nội dung và ảnh blog sang Biomax — 02/12/2026

- Rà soát 114 bài trong CMS. Có 72 bài mang thông tin thương hiệu/sản phẩm nguồn, 7 bài khác cần xử lý ảnh, và 2 thẻ giới thiệu sản phẩm cần đổi liên kết: tổng 81 tài liệu cập nhật.
- Rầy Rệp (news 112) dẫn tới `/san-pham/vua-diet-ray-rep-biomax`; BL90 (news 113) dẫn tới `/san-pham/phan-bon-bl90-biomax`.
- Sửa 72 tiêu đề, mô tả và nội dung liên quan thương hiệu nguồn. Giữ phần kiến thức chung phù hợp; bỏ quảng bá công thức, nhà máy, thành tích hoặc thông tin liên hệ nguồn. Các đoạn khuyến cáo sản phẩm nguồn trong nhóm bài cây trồng được thay bằng thông tin BL90/Biomax và hướng dẫn tra cứu đúng nhãn.
- Những bài khuyến mại, kỷ niệm, hội thảo và sự kiện riêng được viết lại thành giới thiệu doanh nghiệp, hướng dẫn liên hệ/báo giá hoặc nội dung tư vấn. Không đổi tên lịch sử hay hoạt động của bên cũ thành của Biomax. Những bài viết lại toàn bộ ghi ngày 02/12/2026; bài kiến thức giữ ngày gốc.
- Thay 56 ảnh đại diện bằng ảnh cây trồng sạch thương hiệu hoặc ảnh Biomax đã có. Rà ảnh qua các bảng contact sheet, giữ sơ đồ khoa học và ảnh cây không có thương hiệu cũ, loại ảnh bao phân, banner, nhà máy và sự kiện nguồn khỏi nội dung. Bổ sung ảnh minh họa Biomax trong bài đã sửa.
- Cập nhật 4 mô tả alt của ảnh cây dùng lại; thay banner chuyên mục bằng ảnh Biomax (media 271).
- Giữ nguyên slug và ID để các URL đã dùng không bị đứt. Không xóa bài, sản phẩm hoặc media trong thư viện; chỉ đổi nội dung và quan hệ ảnh/link.

## Bản sao và hoàn tác

`news-before.json` chứa tài liệu trước sửa; `news-after-patches.json` là các trường được cập nhật; `change-manifest.json` liệt kê thay đổi theo ID. `media-after-patches.json` có alt trước/sau. Global trước/sau nằm trong `farmers-before.json`, `farmers-after.json`.

Backup SQLite trước cập nhật: `/var/backups/biomax/blog-content-20261202-144153/payload-before.db`.

Để khôi phục riêng đợt này, đăng nhập CMS hoặc dùng REST API với tài khoản được phép. Theo từng ID trong danh sách patch, lấy đúng những trường đã sửa từ bản before và PATCH lại `/api/news/{id}`. Không gửi các trường hệ thống `id`, `createdAt`, `updatedAt`. Khôi phục alt từ trường `before`; khôi phục banner của global farmers-page từ bản before. Kiểm tra cập nhật phát sinh sau đợt này trước khi ghi đè.

Không khôi phục toàn bộ database chỉ để trả lại nội dung blog vì sẽ ảnh hưởng các chỉnh sửa/khách hàng phát sinh sau đó. Không chạy seed. Git checkout/revert không tự hoàn tác dữ liệu CMS.
