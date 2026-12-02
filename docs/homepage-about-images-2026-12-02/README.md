# Thay ba ảnh khối giới thiệu trang chủ — 02/12/2026

Dùng built-in image_gen để dựng riêng ba ảnh vuông theo bản xem trước đã trao đổi. Ảnh minh họa, không phải ảnh đội ngũ thực tế, kết quả thử nghiệm hoặc tài liệu nhận dạng côn trùng có xác nhận chuyên môn.

Giữ nguyên imgMain=249 (trồng cây), imgSoil=251 (hai tay nâng đất), yearsNumber=02, yearsLabel và phần chữ/nút/bố cục hiện có. Chỉ thay imgGreenhouse (đọt non), imgSpray (minh họa rầy trên lúa), imgCard (trao đổi tại vườn; tiếp tục phủ số 02 và phần chữ cũ bằng giao diện).

Ảnh gốc được lưu trong public/images/biomax/about-20261202/: about-new-shoot.png, about-rice-planthopper.png, about-orchard-consultation.png. Các file before/after ghi đúng quan hệ ảnh trong CMS để khôi phục. Muốn hoàn tác, chỉ sửa lại ba trường ảnh của group about trong global home-page theo before.json; không chạy seed hay khôi phục toàn bộ database.

## Prompt set (built-in image_gen)

Reference for all three: approved homepage preview showing retained planting and soil photos. Each call recreates only one square photo, never the whole webpage.

1. Extract and recreate only the top-left photograph of the right grid as one square high-resolution website image: tender young coffee shoot, two light-green unfolding leaves, natural veins, mature darker leaves and soft dark-green bokeh. Match approved composition and daylight. Center shoot with breathing room for responsive cropping. Documentary macro photography, no text, logos, packaging, bottles, inset circles, icons or borders.
2. Extract and recreate only the top-right photograph as a standalone square: small brown rice planthopper on a green rice stem near the leaf sheath, folded veined wings and slender legs, soft rice-field background. Rice stem slightly left of center, insect near center-right, natural small scale and daylight. No coffee leaves, warning symbols, bottles, text, logos, spraying or invented damage.
3. Recreate only the orchard consultation photo: older Vietnamese farmer in olive shirt and younger adviser in beige examining a leaf, both faces visible, realistic hands, plain notebook, sunlit coffee orchard. Keep faces and leaf in upper 60%, calmer dark foliage in lower 40% for the existing 02 overlay. Illustrative people, not actual company staff. No hats hiding faces, text, logos, uniforms, bottles, borders or UI.
