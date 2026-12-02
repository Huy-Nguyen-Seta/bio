# Banner tự chạy và Zalo — 02/12/2026

CMS: giữ banner 271 đầu tiên, bổ sung 272 (BL90), 273 (Rầy Rệp), 274 (nhóm cây/nhu cầu), 276 (tư vấn miễn phí). Tổng 5 ảnh theo flow đã thống nhất. Thêm site-settings.ctaZalo=https://zalo.me/0365164301, cùng hotline.

Giao diện: Swiper tự chuyển sau 6 giây, lặp vòng, tạm dừng khi rê chuột và tiếp tục sau thao tác chuyển. Nút trước/sau tương phản và hiện trên cả điện thoại; chấm chuyển dùng button có nhãn hỗ trợ bàn phím. Thêm Zalo vào thanh liên hệ dưới điện thoại; giữ Facebook và gọi điện.

Không đổi ảnh khối giới thiệu, số 02, nội dung bài hoặc sản phẩm. Không thêm schema/migration hoặc chạy seed.

before.json/after.json lưu danh sách banner và liên kết Zalo trước/sau. Hoàn tác CMS bằng cách khôi phục home-page.banner và site-settings.ctaZalo riêng, không thay các trường khác. Muốn hoàn tác giao diện cần chuyển lại service về bản ứng dụng trước triển khai; hướng dẫn và thư mục production ghi trong README gốc.

Triển khai gộp cùng SEO: mã nguồn b5d2b10 chạy tại /opt/phanbon-web-release-5cf47b5. Bản trước /opt/phanbon-web-release-dec90df vẫn giữ để quay lui. Cấu hình service đã sao lưu với hậu tố .before-b5d2b10.
