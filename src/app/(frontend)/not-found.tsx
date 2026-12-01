import Link from "next/link";
import Shell from "@/components/Shell";

export default function NotFound() {
  return (
    <Shell>
      <section className="empty-page">
        <div className="container">
          <p className="eyebrow">Phân Bón Miền Nam</p>
          <h1 className="site-title">Trang đang được cập nhật</h1>
          <p className="site-desc">Nội dung này chưa có hoặc đường dẫn không đúng. Bạn có thể quay lại trang chủ hoặc xem danh sách sản phẩm.</p>
          <div className="actions">
            <Link className="btn-solid" href="/">
              Về trang chủ
            </Link>
            <Link className="btn-solid is-yellow" href="/san-pham-dich-vu/">
              Xem sản phẩm
            </Link>
          </div>
        </div>
      </section>
    </Shell>
  );
}
