/**
 * Tạo (hoặc đặt lại mật khẩu) tài khoản quản trị:
 *   ADMIN_EMAIL=ban@congty.vn ADMIN_PASSWORD='mat-khau-manh' npm run create-admin
 */
import { getPayload } from "payload";
import config from "../payload.config";

const email = process.env.ADMIN_EMAIL;
const password = process.env.ADMIN_PASSWORD;
if (!email || !password) {
  console.error("Thiếu ADMIN_EMAIL hoặc ADMIN_PASSWORD");
  process.exit(1);
}
const payload = await getPayload({ config: await config });
const found = await payload.find({ collection: "users", where: { email: { equals: email } }, limit: 1 });
if (found.docs[0]) {
  await payload.update({ collection: "users", id: found.docs[0].id, data: { password } });
  payload.logger.info(`Đã đặt lại mật khẩu cho ${email}`);
} else {
  await payload.create({ collection: "users", data: { email, password } });
  payload.logger.info(`Đã tạo tài khoản ${email}`);
}
process.exit(0);
