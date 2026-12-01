import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook } from "payload";
import { revalidatePath } from "next/cache";

/** Mọi thay đổi trong CMS → làm mới toàn bộ trang để nội dung lên web ngay, không cần build lại. */
function refresh() {
  try {
    revalidatePath("/", "layout");
  } catch {
    // Ngoài request của Next (vd. chạy `payload run scripts/seed.ts`) không có store để revalidate — bỏ qua.
  }
}

export const revalidateCollection: CollectionAfterChangeHook = ({ doc }) => {
  refresh();
  return doc;
};
export const revalidateCollectionDelete: CollectionAfterDeleteHook = ({ doc }) => {
  refresh();
  return doc;
};
export const revalidateGlobal: GlobalAfterChangeHook = ({ doc }) => {
  refresh();
  return doc;
};
