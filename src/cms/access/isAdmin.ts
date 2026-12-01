import type { Access, FieldAccess } from "payload";

/** Chỉ người đã đăng nhập vào /admin mới được ghi / đọc dữ liệu nhạy cảm. */
export const isAdmin: Access = ({ req: { user } }) => Boolean(user);
export const isAdminFieldLevel: FieldAccess = ({ req: { user } }) => Boolean(user);
