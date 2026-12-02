> Cập nhật 02/12/2026: bản production hiện chạy tại `/opt/phanbon-web-release-5cf47b5` (mã nguồn b5d2b10, xem DEPLOYED_COMMIT) qua systemd drop-in. `/opt/phanbon-web` được giữ làm bản cũ và chứa file môi trường service. Xem mục “Bản đang chạy trên server” trong [README.md](README.md) trước khi cập nhật; các lệnh triển khai bên dưới là quy trình ban đầu.

# Deploy lên server (Ubuntu 24.04)

Server: `221.132.21.45` — site: **https://biomax.vn** · CMS: **https://biomax.vn/admin**
DNS (TenTen): bản ghi A `@` và `www` → `221.132.21.45`. HTTPS: Let's Encrypt (certbot, tự gia hạn bằng `certbot.timer`).
(server dùng chung với DearPulse V4: chỉ thêm site + service riêng, không đụng nginx của `dong.dearpulse.net`)

| | |
|---|---|
| Code | `/opt/phanbon-web` (chạy bằng user `www-data`) |
| Dữ liệu CMS | `/var/lib/phanbon-web/payload.db` + `/var/lib/phanbon-web/media/` (**backup 2 thứ này**) |
| Node | `/opt/node22` (không cài vào hệ thống) |
| Env | `/opt/phanbon-web/.env.production` (chmod 600: `PAYLOAD_SECRET`, `DATABASE_URI`, `MEDIA_DIR`, `NEXT_PUBLIC_SERVER_URL`) |
| Service | `systemctl status|restart phanbon-web` — `next start` ở `127.0.0.1:3010` |
| Nginx | `/etc/nginx/sites-available/phanbon-web` (server_name `biomax.vn www.biomax.vn`, proxy → 3010; certbot đã thêm phần SSL + chuyển hướng HTTP→HTTPS; bản gốc trước khi cấp SSL: `/root/phanbon-web.nginx.bak`) |

## Cập nhật code (không động tới nội dung CMS)

```bash
# máy local
tar --exclude=node_modules --exclude=.next --exclude='payload.db*' --exclude=.payload-media \
    --exclude='.env.local' --exclude='.admin-credentials*' --exclude=.git -czf /tmp/web.tgz .
scp /tmp/web.tgz root@221.132.21.45:/tmp/

# trên server
export PATH=/opt/node22/bin:$PATH NODE_ENV=production NODE_OPTIONS=--max-old-space-size=2560
cd /opt/phanbon-web && tar -xzf /tmp/web.tgz        # ghi đè code, giữ nguyên .env.production
npm ci --no-audit --no-fund
npx payload migrate                                  # chỉ khi có migration mới
npm run build && chown -R www-data:www-data /opt/phanbon-web && systemctl restart phanbon-web
```

Sửa schema CMS (thêm/đổi field) → chạy local `npx payload migrate:create ten_thay_doi`, commit thư mục `src/migrations`, rồi `payload migrate` trên server.
**Không chạy `SEED_FORCE=1 npm run seed` trên server** — sẽ ghi đè nội dung đã sửa trong CMS.

## Việc nên làm tiếp
- Đổi mật khẩu root SSH (đã lộ trong chat), nên chuyển sang đăng nhập bằng SSH key.
- Backup định kỳ: `sqlite3 /var/lib/phanbon-web/payload.db ".backup /backup/payload-$(date +%F).db"` và `tar` thư mục media.
- Kiểm tra gia hạn chứng chỉ: `certbot renew --dry-run`.
