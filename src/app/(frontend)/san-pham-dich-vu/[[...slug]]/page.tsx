import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHead from "@/components/PageHead";
import ProductList from "@/components/ProductList";
import Shell from "@/components/Shell";
import { BRANDS, getCatalog, getCategories, getProductsPage } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const p = await getProductsPage();
  return { title: `${p.heading} | Phân Bón Miền Nam` };
}

export async function generateStaticParams() {
  const { flat } = await getCategories();
  return [{}, ...flat.map((c) => ({ slug: c.path.split("/") }))];
}

export default async function Page(props: PageProps<"/san-pham-dich-vu/[[...slug]]">) {
  const { slug } = await props.params;
  const [cats, page, products] = await Promise.all([getCategories(), getProductsPage(), getCatalog()]);
  const cat = slug?.length ? cats.flat.find((c) => c.path === slug.join("/")) ?? null : null;
  if (slug?.length && !cat) notFound();
  return (
    <Shell>
      <PageHead banner={page.banner} label={cat ? `${page.breadcrumb} - ${cat.label}` : page.breadcrumb} aspect="1920 / 734" />
      <ProductList products={products} tree={cats.tree} brands={BRANDS} texts={page} initialCat={cat?.id ?? null} />
    </Shell>
  );
}
