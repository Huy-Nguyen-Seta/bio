# Trang chủ Biomax — giữ phong cách website gốc

## Giao diện

Trang chủ dùng lại các component và CSS gốc: HeroBanner toàn chiều ngang; About dạng ảnh ghép; Services dạng thẻ ảnh hover; Shareholders nền xanh với thẻ nhãn xanh/vàng/cam; Sustain nền ảnh toàn chiều ngang và bốn ô kính; Why dạng thẻ ảnh; Factories dạng banner liên hệ. Header và cụm liên hệ dùng lại hình thức gốc. Không dùng hệ thẻ tối giản/nền kem/pill của bản thiết kế thử trước.

Giữ các sửa lỗi cần thiết: chữ mô tả và liên hệ dễ đọc, logo đúng Biomax, không render section khi mảng dữ liệu trống, không hiển thị bộ điều khiển slider một ảnh, và không dẫn tới link Zalo trống hoặc giao diện QR rỗng. Thẻ thông tin đọc được khi focus bàn phím và hiện nội dung trên mobile.

## Flow

Banner → giới thiệu ảnh ghép → chọn nhu cầu → BL90 → Rầy Rệp → nhãn/bảng cây trồng → sứ mệnh/đồng hành → giải đáp → tư vấn miễn phí.

ClassicProductStories bổ sung hai khối sản phẩm cùng ngôn ngữ xanh/vàng và hệ chữ gốc. Nội dung, ảnh chai, bảng thành phần và đường dẫn lấy từ CMS; USP mặc định bám thông tin nhãn đã đối chiếu. Không có tuyên bố ổn định pH đất hoặc vượt trội chưa được chứng minh.

## Dữ liệu

- home-page.banner: banner; about: nội dung và ảnh ghép; services: hai nhu cầu.
- Sản phẩm phan-bon-bl90-biomax và vua-diet-ray-rep-biomax: ảnh, đường dẫn và bảng thành phần.
- fieldBig/fieldList: đoạn mô tả BL90/Rầy Rệp.
- shareholders: ảnh nhãn và bảng tham khảo; sustain: nền ảnh, sứ mệnh và bốn ô kính.
- why: thẻ giải đáp; factories: banner và thông tin tư vấn.
- site-settings/header/footer: nhận diện, menu và thông tin liên hệ.

Không đổi tên field hoặc seed lại CMS. Các tên tab cũ đã được sửa cho dễ nhận biết.

## Kiểm tra và triển khai

Kiểm tra ESLint, TypeScript, production build và trình duyệt ở 1440/768/390/360 px: ảnh tải đủ, không tràn ngang, H1 duy nhất, khối rỗng không xuất hiện, anchor và bảng thành phần hoạt động; menu mobile đóng bằng Escape, giữ focus và trả focus. Kiểm tra các trang sản phẩm trả 200 với bản sao dữ liệu công khai hiện tại.

Giữ database/media/env production, không chạy seed hoặc SEED_FORCE. Bản thay đổi này không thêm bảng/cột. Repository đã có migration 20261201_100758_product_article_details; cần áp dụng migration đó nếu production chưa có chức năng chi tiết sản phẩm/bài viết. Bản local dùng dữ liệu công khai sao chép, không ghi database production. Merge/deploy là bước riêng.
