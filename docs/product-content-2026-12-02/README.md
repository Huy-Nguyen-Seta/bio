# Nội dung hai trang sản phẩm Biomax — 02/12/2026

Flow: câu chuyện → điểm khác biệt → công dụng → thành phần → hướng dẫn → giá và liên hệ.

Các file `*-before.json` là bản sao tài liệu sản phẩm công khai trước thay đổi. Các file `*-after.json` chứa đúng các trường nội dung sẽ cập nhật trong CMS; không thay slug, ảnh, danh mục hay bảng thành phần gốc.

Nguồn đối chiếu do doanh nghiệp cung cấp:
- BL90: https://www.figma.com/design/DpuHmUE6uRqwHQa4rEg3hY/BIOMAX-BL90
- Rầy Rệp: https://www.figma.com/design/TZWHM4ss2dVy05PbHSH5wE/VUA-RAY-REP

Không đưa các thông tin demo về nhà sản xuất, tiêu chuẩn châu Âu hoặc tuyên bố ổn định pH đất vào nội dung. Nhãn Rầy Rệp ghi liều pha bình và liều theo diện tích chưa tương ứng hoàn toàn; trang dùng liều theo diện tích 0,3 lít/ha với 320–500 lít nước/ha cho rầy nâu trên lúa, không đăng công thức pha bình mâu thuẫn hoặc tự mở rộng phạm vi sử dụng.

Câu chuyện diễn giải nhu cầu người trồng và định hướng Biomax đưa sản phẩm đến nhà nông; không khẳng định Biomax tự nghiên cứu, có nhà máy hoặc đã có thử nghiệm thực địa.

Giá hiển thị “Liên hệ tư vấn”. Liên hệ: 0365 164 301, biomaxvn1@gmail.com, facebook.com/biomax14. Thay hai thẻ doanh nghiệp/nhà máy nguồn trong giao diện bằng thông tin Biomax và tư vấn báo giá.

Muốn hoàn tác nội dung: đăng nhập CMS, mở sản phẩm có id 120 (Rầy Rệp) hoặc 121 (BL90), khôi phục các trường `groupLabel`, `info`, `packs`, `accordions`, `usageTitle`, `usageTable`, `usageNote`, `line1`, `line2`, `brand` từ bản before tương ứng. Không gửi lại các trường hệ thống `id`, `createdAt`, `updatedAt` khi dùng API. Quay lại commit giao diện không tự hoàn tác dữ liệu CMS.
