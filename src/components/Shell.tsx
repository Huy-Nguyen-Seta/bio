import { getSite } from "@/lib/content";
import FloatingCta from "./FloatingCta";
import Footer from "./Footer";
import Header from "./Header";
import ScrollEffects from "./ScrollEffects";

/** Khung chung cho mọi trang: header, nội dung, footer, nút nổi — dữ liệu lấy từ CMS. */
export default async function Shell({ children }: { children: React.ReactNode }) {
  const site = await getSite();
  return (
    <>
      <Header data={site.header} />
      <main>{children}</main>
      <Footer data={site.footer} header={site.header} />
      <FloatingCta data={site.cta} />
      <ScrollEffects />
    </>
  );
}
