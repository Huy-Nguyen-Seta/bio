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

## Triển khai thực tế

Ngày 02/12/2026: mã b5d2b10 chạy tại /opt/phanbon-web-release-5cf47b5, service phanbon-web. Clean build và build hoàn thiện đạt; bản trước là /opt/phanbon-web-release-dec90df. robots/sitemap và hai sản phẩm, CMS đạt HTTP 200; sitemap có 116 URL. Redirect www trả 308, giữ query/path; admin có X-Robots-Tag noindex. Chi tiết ở http-checks.json.

## Đối chiếu sau triển khai

| Hạng mục | Trước | Sau |
|---|---|---|
| Canonical trang chủ | Chưa có | https://biomax.vn/ |
| www | HTTP 200 riêng | 308 sang domain chính, giữ path/query |
| robots.txt / sitemap.xml | 404 | 200; sitemap 116 URL |
| Dữ liệu có cấu trúc | Không có trong DOM | Organization, WebSite, WebPage; JSON phân tích được và khớp thông tin công bố |
| Alt 5 ảnh giới thiệu | Rỗng | Có mô tả từ CMS |
| Liên kết EN | /en/ trả 404 | Đã bỏ, giữ Tiếng Việt |
| Banner | 1 ảnh | 5 ảnh tự chạy, trước/sau, chấm chọn; kiểm tra desktop/mobile đạt |
| Zalo | Chưa có | Hotline 0365164301 trên thanh phải và thanh điện thoại |

Kiểm tra browser 1440/390 px: chuyển ảnh thủ công, chọn ảnh 5, vòng lặp và tự chuyển đều đạt; Zalo hiển thị đúng liên kết; title/canonical/OG/Twitter/H1/schema/alt đúng; không tràn ngang hoặc lỗi JavaScript. Kết quả trong browser-checks.json. Đây không phải điểm Lighthouse hay dữ liệu người dùng thực tế trong Search Console.
