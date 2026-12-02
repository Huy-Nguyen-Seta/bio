# Biomax — lịch sử thay đổi và cách quay lại phiên bản trước

Cập nhật ngày 02/12/2026. Repository: https://github.com/Huy-Nguyen-Seta/bio

Nhánh chỉnh sửa: `codex/biomax-homepage-flow`. PR: https://github.com/Huy-Nguyen-Seta/bio/pull/1

Bản thiết kế tại commit `6ac4b55` đã được triển khai lên https://biomax.vn và https://www.biomax.vn ngày 02/12/2026. Mã nguồn vẫn nằm trên nhánh PR, chưa merge vào main. Sau đó đã cập nhật bản sửa chữ `e2cbb99`. Thông tin triển khai và cách quay lui thực tế được ghi bên dưới.

## Bản hiện tại — SEO trang chủ, banner và Zalo, 02/12/2026

- Mã nguồn production: commit `b5d2b10` (gồm banner/Zalo `562b686`, SEO `5cf47b5` và sửa liên kết EN). Thư mục chạy `/opt/phanbon-web-release-5cf47b5`; tên thư mục giữ từ bước build SEO, file DEPLOYED_COMMIT bên trong ghi đúng b5d2b10.
- Trang chủ có 5 banner: ảnh gốc → BL90 → Rầy Rệp → nhóm cây → tư vấn miễn phí. Tự chuyển 6 giây, lặp vòng, có trước/sau và chấm bấm trên desktop/mobile; dừng khi rê chuột.
- Zalo hotline `https://zalo.me/0365164301` có ở thanh dọc phải và thanh liên hệ điện thoại. Giữ gọi điện và Facebook.
- SEO: title/description/H1 rõ Biomax và hai sản phẩm; canonical HTTPS non-www; OG/Twitter card; JSON-LD Organization/WebSite/WebPage; alt cho 5 ảnh About; bỏ link EN 404. Giữ số 02 và ba ảnh đã thay.
- robots.txt và sitemap.xml hiện trả 200. Sitemap có 116 URL công khai từ CMS; giữ ảnh media được crawl; trang quản trị có noindex. www chuyển 308 về biomax.vn và giữ path/query.
- Báo cáo trước/sau, trường CMS và kiểm tra: [docs/homepage-seo-2026-12-02](docs/homepage-seo-2026-12-02/README.md), [docs/banner-carousel-zalo-2026-12-02](docs/banner-carousel-zalo-2026-12-02/README.md).
- Rollback code: sửa `/etc/systemd/system/phanbon-web.service.d/biomax-release.conf` về `WorkingDirectory=/opt/phanbon-web-release-dec90df`, rồi daemon-reload/restart service phanbon-web. Drop-in trước đổi được lưu với hậu tố `.before-b5d2b10`. Giữ `/opt/phanbon-web/.env.production` vì service tiếp tục đọc môi trường ở đó.
- Hoàn tác code không hoàn tác CMS: khôi phục riêng banner/ctaZalo và các trường SEO/title About theo bản before trong hai thư mục tài liệu, xem xét cập nhật phát sinh sau thời điểm sao lưu. Không seed hoặc restore toàn bộ database.
- Chưa có quyền Search Console để xác nhận index, truy vấn, CTR và dữ liệu CWV thực tế; sitemap cần được gửi/kiểm tra trong property của chủ website.

## Cập nhật trước — ba ảnh trang chủ, giữ 02, 02/12/2026

- Theo lựa chọn của người dùng, giữ ảnh trồng cây bên trái (media 249), ảnh hai tay nâng đất bên phải (251), số `02`, phần chữ và bố cục hiện có.
- Chỉ thay about.imgGreenhouse=607 (đọt non), about.imgSpray=608 (minh họa rầy trên lúa), about.imgCard=609 (minh họa trao đổi tại vườn, tiếp tục phủ số 02 và mô tả bằng giao diện).
- Ba ảnh dựng riêng bằng built-in image_gen theo bản xem trước, không có chai sản phẩm, chữ hoặc logo trong ảnh. File ảnh nguồn nằm trong public/images/biomax/about-20261202.
- Quan hệ ảnh trước/sau, prompt set, metadata upload và cách hoàn tác: [docs/homepage-about-images-2026-12-02](docs/homepage-about-images-2026-12-02/README.md).
- Đây là thay đổi CMS, không thay code đang chạy. Khi hoàn tác chỉ đổi lại ba trường ảnh theo before.json, không thay các mục homepage khác hoặc restore database.

## Cập nhật trước — BL90 hỗ trợ từng cây, 02/12/2026

- Viết lại đúng 72 bài của đợt sửa thông tin thương hiệu: 38 bài theo cây/giai đoạn, 34 bài theo chủ đề, dùng 22 hồ sơ cây và 12 hồ sơ chủ đề.
- Đưa công dụng BL90 lên đầu: nhu cầu cụ thể → vai trò humic, Bacillus spp., NPK và trung vi lượng → giai đoạn → cách dùng theo nhóm → theo dõi → tư vấn. Bỏ đoạn giới thiệu chung lặp của bản trước; giữ kiến thức tham khảo phù hợp ở sau.
- Bài Bo/Fe phân biệt rõ thành phần BL90 chưa công bố định lượng hai nguyên tố này; không nhận là sản phẩm xử lý thiếu Bo/Fe. Mía và cao su không tự đặt liều riêng khi nhãn không tách hướng dẫn cụ thể.
- Cập nhật tiêu đề, mô tả, body và ngày 02/12/2026; giữ ID, slug, nhóm, ảnh đại diện và liên kết sản phẩm. Bổ sung ảnh cây đã kiểm tra trong thân bài và ảnh BL90; ảnh minh họa không phải chứng cứ thử nghiệm.
- Bản trước/sau, đối chiếu từng bài và hồ sơ nội dung: [docs/bl90-crop-articles-2026-12-02](docs/bl90-crop-articles-2026-12-02/README.md).
- Backup trước sửa: `/var/backups/biomax/bl90-crop-articles-20261202-150421/payload-before.db`. Khôi phục title/excerpt/body/date theo từng ID từ before.json nếu cần, không restore toàn bộ database hoặc chạy seed.
- Đây là cập nhật CMS; ứng dụng production vẫn ở phiên bản `dec90df`. Đã đối chiếu nội dung 72 tài liệu sau lưu và kiểm tra 72 URL trả HTTP 200.

## Cập nhật trước — blog và ảnh, 02/12/2026

- Đã sửa liên kết Rầy Rệp/BL90 trong chuyên mục nhà nông để dẫn đến hai trang chi tiết sản phẩm.
- Rà 114 bài; cập nhật 81 tài liệu: sửa nội dung thương hiệu trong 72 bài, xử lý ảnh trong 7 bài khác và đổi link 2 thẻ sản phẩm. Thay 56 ảnh đại diện, gỡ ảnh thương hiệu/bao bì/sự kiện nguồn trong bài, bổ sung hình Biomax phù hợp; cập nhật alt 4 ảnh cây và banner chuyên mục.
- Giữ kiến thức chung và ảnh khoa học/cây trồng phù hợp. Viết lại bài sự kiện/khuyến mại của bên cũ thành nội dung giới thiệu/tư vấn có cơ sở; không gán nhà máy, lịch sử hay thành tích của họ cho Biomax.
- Đây là cập nhật CMS, không đổi phiên bản ứng dụng đang chạy (`dec90df`) hoặc cấu hình server.
- Bản trước/sau, danh sách ảnh và từng ID: [docs/blog-content-2026-12-02](docs/blog-content-2026-12-02/README.md).
- Backup trước sửa: `/var/backups/biomax/blog-content-20261202-144153/payload-before.db`. Hoàn tác theo từng trường bài viết/media/global trong tài liệu, không checkout Git hoặc restore toàn bộ database để đổi riêng nội dung.
- Kiểm tra 114 tài liệu không còn tên thương hiệu/ảnh nguồn đã đánh dấu trong trường nội dung hiển thị; 79 trang bài sửa trả HTTP 200. URL cũ giữ nguyên để không đứt liên kết.

## Phiên bản ứng dụng đang chạy — nội dung hai sản phẩm, 02/12/2026

- Commit giao diện: `dec90df`, thư mục production `/opt/phanbon-web-release-dec90df`.
- Cập nhật CMS sản phẩm 120 (Rầy Rệp), 121 (BL90): câu chuyện, điểm khác biệt, công dụng, thành phần, đối tượng, hướng dẫn, bảo quản, giá “Liên hệ tư vấn” và kênh liên hệ.
- Giao diện chi tiết thay thông tin doanh nghiệp/nhà máy nguồn bằng Công ty TNHH Phân bón Biomax và tư vấn báo giá; chỉnh chữ mô tả/bảng hướng dẫn dễ đọc theo tỷ lệ gốc.
- Bản nội dung trước/sau và cách khôi phục từng trường: [docs/product-content-2026-12-02](docs/product-content-2026-12-02/README.md).
- Backup database trước cập nhật CMS: `/var/backups/biomax/product-content-20261202/payload-before.db`. Không khôi phục toàn bộ database chỉ để hoàn tác hai trang vì sẽ ảnh hưởng nội dung/khách hàng phát sinh sau đó.
- Quay lui giao diện: đặt `WorkingDirectory=/opt/phanbon-web-release-480b2ae` trong `/etc/systemd/system/phanbon-web.service.d/biomax-release.conf`, sau đó `systemctl daemon-reload` và `systemctl restart phanbon-web`. Cấu hình trước sửa nằm ở file cùng đường dẫn thêm hậu tố `.before-dec90df`.
- Quay lui giao diện không hoàn tác dữ liệu CMS; cần khôi phục các trường sản phẩm riêng từ bản before nếu muốn trả lại cả nội dung.

## Bản trước — chữ trả lời trong thẻ giải đáp, 02/12/2026

- Commit giao diện: `480b2ae`, thư mục production `/opt/phanbon-web-release-480b2ae`.
- Tăng chữ trả lời trong bốn thẻ giải đáp: 20 px tại màn hình 1920 px, tối thiểu 18 px trên desktop/tablet và 17 px trên điện thoại; desktop co giãn theo cùng đơn vị rem của giao diện gốc.
- Tăng chiều cao thẻ và điều chỉnh khoảng đệm để phần trả lời lớn hơn không che/cắt tiêu đề hoặc nút khi hover/focus.
- Build sạch trên server; giữ nguyên CMS, media và cấu hình môi trường.
- Quay về bản trước lần sửa này: đặt `WorkingDirectory=/opt/phanbon-web-release-e2cbb99-fresh` trong `/etc/systemd/system/phanbon-web.service.d/biomax-release.conf`, sau đó `systemctl daemon-reload` và `systemctl restart phanbon-web`.
- Drop-in trước thay đổi được lưu tại `/etc/systemd/system/phanbon-web.service.d/biomax-release.conf.before-480b2ae`.

## Bản trước — sửa cỡ chữ sản phẩm 02/12/2026

- Commit: `e2cbb99` (kèm sửa bố cục `770a576`). Thư mục: `/opt/phanbon-web-release-e2cbb99-fresh`.
- Chữ và kích thước khối mới dùng cùng tỷ lệ `rem`/viewport với giao diện gốc trên desktop; chữ mô tả có ngưỡng tối thiểu để vẫn dễ đọc trên laptop. Tăng cỡ chữ tiêu đề, mô tả, điểm nổi bật và nút; đồng bộ kích thước ảnh chai và thẻ nhu cầu khi trình duyệt thu nhỏ trang.
- Build sạch trên server (không sao chép `.next` cũ) đạt; cấu hình service chỉ chuyển `WorkingDirectory`, giữ nguyên database/media/env production.
- Muốn quay về giao diện ngay trước lần sửa chữ: đặt `WorkingDirectory=/opt/phanbon-web-staging-6ac4b55` trong `/etc/systemd/system/phanbon-web.service.d/biomax-release.conf`, sau đó `systemctl daemon-reload` và `systemctl restart phanbon-web`.
- Bản cấu hình trước sửa chữ được lưu tại `/etc/systemd/system/phanbon-web.service.d/biomax-release.conf.before-e2cbb99`.

## Lần triển khai đầu tiên — 02/12/2026

- Commit triển khai: `6ac4b55` (giao diện `812a25f` cùng README hướng dẫn).
- Service: `phanbon-web`, cổng nội bộ `127.0.0.1:3010`.
- Thư mục bản mới: `/opt/phanbon-web-staging-6ac4b55`. Đây là bản trước khi sửa cỡ chữ, được giữ để quay lui.
- Bản ứng dụng trước khi triển khai vẫn nằm ở `/opt/phanbon-web`.
- Cấu hình chuyển phiên bản: `/etc/systemd/system/phanbon-web.service.d/biomax-release.conf`, chỉ ghi đè `WorkingDirectory`.
- Cấu hình môi trường service vẫn dùng `/opt/phanbon-web/.env.production`; database và media tiếp tục dùng đường dẫn production hiện có. Không xóa thư mục ứng dụng cũ vì service còn dùng file môi trường ở đó.
- Backup trước triển khai: `/var/backups/biomax/20261202-113029/`, gồm `payload.db`, `media.tar.gz` và thư mục `app`. Database được sao lưu bằng SQLite backup API.
- File SSH `.env` chỉ lưu trên máy làm việc và đã được loại khỏi Git; không đưa mật khẩu vào repository.

### Quay nhanh website về bản chạy trước khi triển khai

Trên server, với quyền quản trị, sửa file drop-in ở trên thành nội dung sau:

```ini
[Service]
WorkingDirectory=/opt/phanbon-web
```

Sau đó chạy:

```bash
systemctl daemon-reload
systemctl restart phanbon-web
systemctl is-active phanbon-web
```

Kiểm tra trang chủ, sản phẩm và `/admin` qua HTTPS sau khi chuyển. Cách này dùng lại mã nguồn/build trước triển khai và giữ dữ liệu CMS hiện tại; không tự khôi phục dữ liệu CMS về thời điểm backup. Muốn dùng lại bản mới, đổi `WorkingDirectory` về `/opt/phanbon-web-staging-6ac4b55` rồi reload/restart tương tự. Bản cũ phải được giữ nguyên để cách quay nhanh này còn hoạt động.

Không chạy seed hoặc khôi phục database chỉ để đổi giao diện. Backup database/media chỉ dùng khi thực sự cần khôi phục dữ liệu và đã xem xét những cập nhật CMS phát sinh sau thời điểm sao lưu.

## Các mốc phiên bản

| Commit | Phiên bản | Khi nào chọn |
|---|---|---|
| `0b608fe5d52ba642a5aabbd0fbbffc37f705b3e5` | Mã nguồn ban đầu trước đợt chỉnh trang chủ | Muốn quay về mã nguồn gốc của đợt làm việc này |
| `96d3e3f086a33207061eea9059da4ffd662e7ca4` | Sắp xếp lại flow trang chủ, sửa nhận diện và thông tin liên hệ | Muốn xem bản chỉnh đầu tiên |
| `531d3c08e43b0d59fe37578c6115e9156e775166` | Bản thiết kế thử theo hướng tối giản | Phiên bản ngay trước lần khôi phục phong cách gốc; không phải giao diện gốc |
| `812a25fdde9cfacf29883f873cca1121686c100c` | Giữ phong cách gốc, bổ sung flow và thông tin hai sản phẩm | Bản giao diện hiện tại được bàn giao |

## Những gì đã thay đổi

### Trang chủ và phong cách giao diện

- Flow: banner → giới thiệu ảnh ghép → chọn nhu cầu → BL90 → Rầy Rệp → nhãn/bảng cây trồng → Biomax đồng hành → giải đáp → tư vấn miễn phí.
- Dùng lại phong cách gốc: menu trải ngang, màu xanh–vàng, ảnh ghép, nền ảnh toàn chiều ngang, bốn ô kính và thẻ ảnh tương tác.
- Bổ sung hai khối sản phẩm với ảnh chai, mô tả, điểm nổi bật, bảng thành phần có thể mở xem, nút tới trang chi tiết và tư vấn.
- Bỏ dấu “+” sau số lượng sản phẩm; ẩn khối dữ liệu trống và nút điều khiển slider chỉ có một ảnh.
- Tăng khả năng đọc của mô tả và thông tin liên hệ; chỉnh khoảng cách, ảnh và bố cục trên điện thoại, tránh tràn ngang.
- Loại bỏ các component/CSS của bản thiết kế tối giản trong lần sửa cuối.

### Nhận diện, điều hướng và liên hệ

- Đồng bộ tên Biomax trong SEO, tiêu đề CMS, mô tả logo và nhận diện nhãn hiệu sản phẩm.
- Chuẩn hóa liên kết nội bộ; ẩn bộ lọc nhãn hiệu không có sản phẩm.
- Giữ cụm liên hệ nổi theo giao diện gốc, bổ sung Facebook; tránh liên kết Zalo và mã QR rỗng.
- Có thanh gọi điện/Facebook trên điện thoại; menu di động hỗ trợ Escape, giữ và trả focus bàn phím.
- Chỉnh cấu hình xử lý CSS để không áp dụng Tailwind loader cho CSS Module.

### Nội dung sản phẩm và dữ liệu

- Chỉ tập trung BL90 và Rầy Rệp; bảng thành phần, quy cách và ảnh lấy từ dữ liệu CMS.
- Nội dung BL90 đề cập NPK 9–9–9, axit humic 3%, Bacillus spp. và công dụng theo nhãn. Không thêm khẳng định ổn định pH đất hoặc so sánh vượt trội khi chưa có căn cứ.
- Không tạo thêm bảng/cột cơ sở dữ liệu trong đợt sửa này, không seed hoặc ghi dữ liệu production.
- Trang chi tiết sản phẩm/bài viết và migration tương ứng đã có trong mã nguồn ban đầu.

Các file chính: `src/app/(frontend)/page.tsx`, `src/app/(frontend)/globals.css`, `src/components/ClassicProductStories.tsx`, `Header.tsx`, `FloatingCta.tsx`, `About.tsx`, `Services.tsx`, `Sustain.tsx`, `Why.tsx`, `Factories.tsx`, `HeroBanner.tsx`. Chi tiết ánh xạ CMS: [docs/biomax-homepage.md](docs/biomax-homepage.md).

## Cách xem lại một phiên bản mà không thay đổi nhánh đang dùng

Chạy trong thư mục repository. Cách dưới đây tạo một thư mục mã nguồn riêng, giữ nguyên nhánh hiện tại:

```powershell
git fetch origin
git worktree add --detach ../biomax-original-preview 0b608fe5d52ba642a5aabbd0fbbffc37f705b3e5
```

Đổi hash thành một mốc trong bảng nếu muốn xem phiên bản khác. Thư mục mới không tự có `.env.local`, database hoặc media; phải cấu hình bản sao dữ liệu để chạy thử. Không trỏ bản thử vào database production.

## Cách hoàn tác trên nhánh hiện tại và lưu lại lịch sử

Trước khi làm: kiểm tra `git status`, lưu hoặc commit công việc còn dang dở, sao lưu database/media và xác định đúng nhánh. Những lệnh này dành cho người cần hoàn tác sau này, chưa được chạy trong lần bàn giao này.

Chỉ bỏ lần sửa cuối, quay giao diện về bản `531d3c0`:

```powershell
git revert 812a25fdde9cfacf29883f873cca1121686c100c
```

Bỏ cả ba lần sửa giao diện trong đợt này, quay phần mã thay đổi về mốc ban đầu `0b608fe` (README này vẫn được giữ lại):

```powershell
git revert 812a25fdde9cfacf29883f873cca1121686c100c
git revert 531d3c08e43b0d59fe37578c6115e9156e775166
git revert 96d3e3f086a33207061eea9059da4ffd662e7ca4
```

Hai lựa chọn trên là phương án thay thế nhau, không chạy liên tiếp cả hai. Nếu có xung đột, giải quyết và chạy `git revert --continue`; để hủy lượt revert đang dở, dùng `git revert --abort`. Các commit mới phát sinh sau ngày bàn giao có thể cần được xem xét riêng.

Sau khi hoàn tác: chạy kiểm tra/build, xem lại giao diện và CMS rồi mới push, review và triển khai theo quy trình hosting. Git revert không tự cập nhật website đang chạy. Không dùng force push hoặc reset nhánh chia sẻ để thực hiện hướng dẫn này.

## Phần Git không khôi phục được

Git lưu mã nguồn, không lưu trạng thái database CMS, ảnh upload, tài khoản quản trị hoặc biến môi trường. Vì vậy quay lại commit cũ không tự khôi phục banner, bài viết, sản phẩm hay ngày xuất bản từng sửa trong CMS. Muốn quay về toàn bộ website tại một thời điểm phải có backup database và media tương ứng, cùng cấu hình môi trường phù hợp.

Giữ nguyên database/media production khi chỉ triển khai lại giao diện. Không chạy `npm run seed` hoặc `SEED_FORCE` để quay lui vì có thể thay dữ liệu CMS bằng dữ liệu mẫu của website nguồn. Không tự rollback migration nếu chưa kiểm tra tương thích và backup.

## Kiểm tra bản giao diện 812a25f

- ESLint, TypeScript và production build đạt.
- Kiểm tra trình duyệt ở 1440, 768, 390, 360 px: không tràn ngang, ảnh tải đầy đủ, không lỗi JavaScript.
- Kiểm tra mở bảng thành phần, điều hướng nội trang, menu di động và thao tác bàn phím.
- Hai trang chi tiết sản phẩm trả về HTTP 200 với bản sao dữ liệu công khai dùng chạy thử.

---

## Tài liệu kỹ thuật ban đầu

Phần bên dưới được giữ để tham khảo mã nguồn ban đầu. Các tên thương hiệu, số lượng sản phẩm và hướng dẫn seed trong phần cũ không mô tả trạng thái Biomax hiện tại; không dùng seed để khôi phục website.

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
