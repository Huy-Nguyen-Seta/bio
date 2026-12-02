# SEO trang chủ Biomax — 02/12/2026

## Kiểm tra trước sửa

Trang chủ có một H1 và các phần sản phẩm/liên hệ; title và description đã tồn tại. Kiểm tra browser cho thấy chưa có canonical/JSON-LD và 5 ảnh giới thiệu chưa có alt. robots.txt và sitemap.xml trả 404; https://www.biomax.vn trả 200 độc lập với https://biomax.vn.

## Thay đổi

- CMS: title “Biomax | Phân bón BL90 & Vua Diệt Rầy Rệp”, description mô tả hai sản phẩm, Bacillus spp., cách tra cứu và số tư vấn; H1 nêu thương hiệu cùng hai sản phẩm. Ảnh/số 02 và các nội dung đã thống nhất giữ nguyên.
- Homepage metadata: canonical https://biomax.vn/, OG URL/site name/locale/type và Twitter large-image card; metadataBase dùng domain production đã xác định.
- JSON-LD Organization, WebSite, WebPage chỉ dùng pháp nhân, MST, logo, điện thoại, email và Facebook đã công bố. Không thêm nhà máy, địa chỉ chưa có, đánh giá, giá 0, chứng nhận hay cam kết kết quả tìm kiếm.
- About lấy alt từ media CMS, có mô tả dự phòng cho từng vị trí. Ảnh dựng được mô tả là minh họa.
- robots.txt cho phép trang công khai/ảnh /api/media/file/, chặn /admin và phần API khác; thêm X-Robots-Tag noindex/nofollow ở trang quản trị.
- Sitemap từ dữ liệu CMS, có trang chủ, danh mục chính, liên hệ, hai sản phẩm đang hiển thị và các bài nội dung không chuyển tới URL ngoài. lastModified dựa updatedAt thật; cache 1 giờ và hook CMS hiện có làm mới layout.
- Redirect vĩnh viễn www → https://biomax.vn giữ nguyên path; canonical trang chủ chỉ đặt trên trang chủ, không ép các trang con về URL gốc.
- Bỏ liên kết EN trỏ tới /en/ đang 404, giữ hiển thị ngôn ngữ Tiếng Việt.
- Không thêm SearchAction hoặc FAQ để hứa hiển thị tính năng Google đã ngừng. Không dùng Product Offer khi chưa có giá cụ thể.

## Nguồn tham khảo kỹ thuật

- https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- https://developers.google.com/search/docs/appearance/site-names
- https://developers.google.com/search/docs/appearance/structured-data/organization
- Hướng dẫn Next.js metadata/robots/sitemap/JSON-LD trong node_modules/next/dist/docs của phiên bản dự án.

## Giới hạn và bước sau

Chưa có kết nối Search Console để xem index, truy vấn, CTR hoặc dữ liệu Core Web Vitals thực tế. Cần chủ property gửi sitemap.xml và theo dõi sau khi Google thu thập lại; không khẳng định thứ hạng hoặc thời gian lên top. Điểm tốc độ/SEO trên công cụ riêng, nếu chưa đo, không được coi là đã đạt 100. Các bài blog trùng chủ đề/nội dung có sẵn cần đợt rà nội dung riêng; đợt này tập trung trang chủ và hạ tầng crawl.

## Hoàn tác

cms-before/cms-after lưu riêng các trường SEO và about. Khôi phục title/description/ogImage của site-settings và title của about nếu cần; không ghi đè cả about nếu ảnh/nội dung đã thay sau đó. Hoàn tác code bằng bản service trước triển khai theo README gốc, không chạy seed hoặc restore database toàn phần.
