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
  return p ? { title: `${p.title} | Phân Bón Miền Nam`, openGraph: p.image ? { images: [p.image] } : undefined } : {};
}

const pick = (lines: { kind: string; items: { label: string; href?: string }[] }[], kind: string) => lines.filter((l) => l.kind === kind).flatMap((l) => l.items.map((i) => i.label));

export default async function Page(props: Props) {
  const { slug } = await props.params;
  const [p, c] = await Promise.all([getProduct(slug), getContactPage()]);
  if (!p) notFound();
  const main = c.blocks[0];
  const fac = c.blocks.find((b) => /hiệp phước/i.test(b.title)) ?? c.blocks[1] ?? c.blocks[0];
  const contact = {
    hotline: c.hotline,
    phone: pick(main?.lines ?? [], "tel").join(" – "),
    address: pick(main?.lines ?? [], "addr")[0] ?? "",
    addressHref: main?.mapHref || "#",
    factory: (fac?.title ?? "").toUpperCase(),
    factoryAddress: pick(fac?.lines ?? [], "addr")[0] ?? "",
    factoryHref: fac?.mapHref || "#",
    factoryPhones: [...pick(fac?.lines ?? [], "tel"), ...pick(fac?.lines ?? [], "fax")],
  };
  return (
    <Shell>
      <Breadcrumb trail={[{ label: "Sản phẩm - Dịch vụ", href: "/san-pham-dich-vu/" }, ...p.crumbs]} label={p.title} />
      <ProductDetail p={p} contact={contact} />
    </Shell>
  );
}
