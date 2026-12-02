# Giải thích BL90 hỗ trợ cây như thế nào — 02/12/2026

Viết lại 72 bài của đợt rebrand trước để làm rõ lợi ích BL90 thay vì chỉ thêm đoạn giới thiệu thương hiệu.

- 38 bài gắn với cây/giai đoạn, dùng 22 hồ sơ: cà phê mùa mưa/mùa khô, cà phê chung, hồ tiêu, sầu riêng, xoài, nho, chuối, điều, chanh dây, thanh long, dưa hấu, mía, sắn, khoai lang, cà chua, cà rốt, cải bắp, cải thảo, cao su, cây ăn quả, lúa.
- 34 bài theo 12 chủ đề: humic, Bacillus spp., chất hữu cơ, Mg, Bo, Fe, lân, đọc nhãn, kế hoạch sử dụng/báo giá, mùa khô, phân biệt phân bón/thuốc trừ sâu, định hướng Biomax.
- Đưa vai trò của BL90 lên đầu bài: nhu cầu cây → thành phần/công dụng → giai đoạn → cách dùng/đối chiếu nhãn → theo dõi → liên hệ. Giữ phần kiến thức phù hợp sau phần giải thích sản phẩm; bỏ đoạn giới thiệu chung lặp lại của đợt trước.
- Với bài cây trồng, bổ sung ảnh cây đã kiểm tra và ảnh BL90 để hỗ trợ nội dung; không dùng ảnh minh họa làm bằng chứng thử nghiệm hay lời chứng thực.
- Tiêu đề, mô tả, nội dung và ngày đăng được cập nhật; giữ slug, ID, chuyên mục, ảnh đại diện và liên kết thẻ sản phẩm đã sửa trước đó. Các bài hiện ghi ngày 02/12/2026 để không gán nội dung BL90 mới vào mốc tin thị trường cũ.

## Căn cứ nội dung

Nhãn BL90 do doanh nghiệp cung cấp là căn cứ cho NPK 9–9–9, humic 3%, S, Mg, Mn, Cu, Zn, Bacillus spp.; công dụng hỗ trợ rễ, dinh dưỡng, đọt/lá và môi trường đất; bốn nhóm hướng dẫn sử dụng. Việc liên hệ công dụng chung trên nhãn với từng cây là diễn giải nội dung, không phải bằng chứng thử nghiệm riêng từng loại cây.

Bài Bo và Fe nêu rõ nhãn hiện không công bố định lượng hai thành phần này; không nhận là sản phẩm xử lý thiếu Bo/Fe. Bài mía và cao su không tự đặt liều riêng; yêu cầu đối chiếu nhóm cây trước áp dụng. Không thêm cam kết năng suất, tăng độ ngọt, trị bệnh hoặc ổn định pH đất chưa có căn cứ.

Tài liệu nền đối chiếu nguyên tắc dinh dưỡng (không phải chứng minh BL90):
- https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/quick-guide-to-fertilizing-plants
- https://blog-crop-news.extension.umn.edu/2018/12/biostimulants-what-are-they-and-do-they.html

## Tệp và hoàn tác

`before.json`: bản trước sửa của đúng 72 tài liệu. `after-patches.json`: các trường cập nhật, kèm slug và updatedAt đã kiểm tra trước ghi. Hai file lưu một tài liệu mỗi dòng để tránh diff JSON dài. `manifest.json`: đối chiếu tiêu đề và hồ sơ từng bài. Hai file profiles lưu nội dung theo cây và chủ đề.

Backup SQLite trước sửa: `/var/backups/biomax/bl90-crop-articles-20261202-150421/payload-before.db`.

Muốn hoàn tác riêng đợt này, khôi phục trường title, excerpt, body, date theo từng ID từ before.json qua CMS/API; không gửi id/createdAt/updatedAt làm trường chỉnh sửa. Kiểm tra thay đổi mới hơn trước khi ghi đè. Không restore toàn bộ database, không chạy seed, không xóa media. Quay lại commit Git không tự khôi phục CMS.

## Kiểm tra xuất bản

Đối chiếu đúng nội dung sau lưu của 72 tài liệu và kiểm tra 72 URL trả HTTP 200. Chuyển các bảng kiến thức cũ trong 9 bài thành đoạn theo từng hàng, có nhãn riêng với liều BL90, để tránh tràn ngang trên điện thoại.

Hai ảnh cây cao su độ phân giải thấp trong thân bài được thay bằng ảnh vườn cao su rõ hơn (media 483); ảnh đại diện không đổi.

Kiểm tra trình duyệt thực tế: 13 lượt xem mẫu ở 1440/390 px, gồm các trang có bảng cũ và bài Bo/Fe; không tràn ngang, ảnh tải đủ, liên kết BL90 hoạt động, không lỗi JavaScript. Chi tiết trong browser-checks.json.
