import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetail from "@/components/ProductDetail";
import { Breadcrumb } from "@/components/PageHead";
import Shell from "@/components/Shell";
import { getAllProductSlugs, getContactPage, getProduct } from "@/lib/content";

type Props = PageProps<"/san-pham/[slug]">;

export async function generateStaticParams() {
  return (await getAllProductSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const p = await getProduct((await props.params).slug);
  return p ? { title: `${p.title} | Biomax`, openGraph: p.image ? { images: [p.image] } : undefined } : {};
}

export default async function Page(props: Props) {
  const { slug } = await props.params;
  const [p, c] = await Promise.all([getProduct(slug), getContactPage()]);
  if (!p) notFound();
  const contact = { hotline: c.hotline || "0365 164 301" };
  return (
    <Shell>
      <Breadcrumb trail={[{ label: "Sản phẩm - Dịch vụ", href: "/san-pham-dich-vu/" }, ...p.crumbs]} label={p.title} />
      <ProductDetail p={p} contact={contact} />
    </Shell>
  );
}
