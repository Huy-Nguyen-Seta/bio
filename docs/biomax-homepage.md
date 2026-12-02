# Trang chủ Biomax

## Hành trình nội dung

Một ảnh mở đầu giữ bố cục gốc → chọn nhu cầu → BL90 → Rầy Rệp → nhóm cây → xem nhãn → Biomax đồng hành → câu hỏi thường gặp → tư vấn miễn phí.

`BiomaxHome` thay bộ section của giao diện clone. Không render các khối số đếm, logo riêng hoặc cột tin rỗng. Không dùng ảnh banner chứa chữ để thay cho nội dung HTML. Các bảng thành phần và câu hỏi dùng `details/summary`, sử dụng được bằng bàn phím và trên điện thoại.

Ảnh banner đầu tiên, nhãn, ảnh doanh nghiệp, câu hỏi và đoạn mô tả sản phẩm tiếp tục đọc từ CMS. Hai sản phẩm được lấy từ danh mục thực tế, không phụ thuộc danh sách `featuredProducts` đang trống. Các USP mặc định trong component dựa trên nội dung nhãn đã đối chiếu; không có tuyên bố ổn định pH đất hoặc hiệu quả vượt trội chưa được chứng minh.

## Dữ liệu đang dùng

- `home-page.banner[0]`: ảnh mở đầu.
- Sản phẩm `phan-bon-bl90-biomax` và `vua-diet-ray-rep-biomax`: ảnh chai, đường dẫn, bảng thành phần.
- `home-page.fieldBig`: đoạn giới thiệu BL90; `fieldList`: đoạn giới thiệu Rầy Rệp.
- `home-page.shareholders.cards`: ảnh nhãn và bảng tham khảo; mở ảnh đầy đủ trong tab mới.
- `home-page.about.imgMain`, `sustain`: ảnh minh họa và nội dung về doanh nghiệp.
- `home-page.why.items`: câu hỏi và câu trả lời.
- `site-settings`: số điện thoại, email, logo. Facebook dùng kênh đã xác nhận `facebook.com/biomax14`.

Các tên field cũ được giữ để không làm mất nội dung đã nhập. Không cần seed lại CMS.

## Kiểm tra

- ESLint, TypeScript và `npm run build`.
- Trình duyệt ở 1440, 768, 390 và 360 px: không tràn ngang; ảnh tải được; một H1; các anchor cuộn đến đúng khối.
- Mở bảng thành phần BL90 và câu hỏi thường gặp bằng thao tác click/chạm.
- Kiểm tra trang chi tiết hai sản phẩm và danh sách sản phẩm trả 200 với bản sao dữ liệu công khai hiện tại.
- Bộ lọc chỉ hiện nhãn có sản phẩm; dữ liệu Biomax cũ mang brand `khac` được nhận diện đúng mà không sửa hàng loạt dữ liệu.
- Điện thoại dùng thanh gọi/Facebook cuối màn hình, không có nút nổi che nội dung. Bỏ giao diện truy xuất QR rỗng và liên kết Zalo trống của bản clone.

## Triển khai

Giữ nguyên cơ sở dữ liệu, thư mục media và cấu hình môi trường hiện có. Không chạy `seed` hoặc `SEED_FORCE`. Bản thay đổi này không thêm bảng hay cột; repository đã có migration `20261201_100758_product_article_details` cho chức năng bài viết/chi tiết sản phẩm. Nếu môi trường production chưa áp dụng migration đó, cần áp dụng trước khi khởi động bản mã nguồn mới.

Bản thử local sử dụng bản sao dữ liệu công khai, không truy cập database production. Việc merge/deploy là bước riêng sau khi duyệt nhánh.


## Hoàn thiện diện mạo

Menu đầu trang dùng module riêng: logo đúng tỷ lệ, điều hướng nền sáng, trạng thái trang hiện tại dạng pill và CTA tư vấn. Bỏ thanh ngôn ngữ/biểu tượng của mẫu clone. Menu mobile có Escape, giữ focus trong hộp thoại và trả focus về nút mở khi đóng; ô tìm kiếm dẫn tới kết quả sản phẩm.

Diện mạo dùng xanh rừng, nền kem và điểm nhấn vàng nhẹ. Banner mở đầu giữ nguyên ảnh nhưng đặt trong khung bo góc; các khối sản phẩm/nhãn có kích thước và khoảng cách thống nhất. Phần doanh nghiệp tách ảnh đất lớn và nội dung nền xanh đậm, không dùng nhiều ô kính đè lên ảnh.

Cụm gọi/Facebook/email trên desktop được thu gọn và tự ẩn khi hero hoặc khu vực tư vấn chính ở trong màn hình. Điện thoại dùng hai nút liên hệ dưới cùng. Đã kiểm tra tìm kiếm BL90, điều hướng, focus của menu mobile và vị trí cụm liên hệ bên cạnh bộ kiểm tra giao diện 1440/768/390/360 px.
