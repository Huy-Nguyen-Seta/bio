import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FarmersPage from "@/components/FarmersPage";
import Shell from "@/components/Shell";
import { getFarmersGrid, getFarmersPage } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const c = await getFarmersPage();
  return { title: `${c.heading} | Phân Bón Miền Nam` };
}

export async function generateStaticParams() {
  const cfg = await getFarmersPage();
  const { totalPages } = await getFarmersGrid(1, cfg.perPage);
  return [{}, ...Array.from({ length: Math.max(0, totalPages - 1) }, (_, i) => ({ slug: ["trang", String(i + 2)] }))];
}

export default async function Page(props: PageProps<"/dong-hanh-cung-nha-nong/[[...slug]]">) {
  const { slug = [] } = await props.params;
  let page = 1;
  if (slug.length) {
    if (slug[0] !== "trang" || slug.length !== 2) notFound();
    page = parseInt(slug[1], 10);
    if (!(page >= 1)) notFound();
  }
  const cfg = await getFarmersPage();
  const grid = await getFarmersGrid(page, cfg.perPage);
  if (page > grid.totalPages) notFound();
  return (
    <Shell>
      <FarmersPage cfg={cfg} grid={grid} page={page} />
    </Shell>
  );
}
