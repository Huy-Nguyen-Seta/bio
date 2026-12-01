import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FarmersPage from "@/components/FarmersPage";
import Shell from "@/components/Shell";
import { getFarmersGrid, getFarmersPage } from "@/lib/content";

const TABS = ["ky-thuat-canh-tac", "mo-hinh-phan-bon-mien-nam", "chuong-trinh-dong-hanh", "truy-xuat-nguon-goc-san-pham"];

export async function generateMetadata(): Promise<Metadata> {
  const c = await getFarmersPage();
  return { title: `${c.heading} | Phân Bón Miền Nam` };
}

export function generateStaticParams() {
  return TABS.map((slug) => ({ slug }));
}

export default async function Page(props: PageProps<"/danh-muc-nha-nong/[slug]">) {
  const { slug } = await props.params;
  const i = TABS.indexOf(slug);
  if (i < 0) notFound();
  const cfg = await getFarmersPage();
  const grid = await getFarmersGrid(1, cfg.perPage);
  return (
    <Shell>
      <FarmersPage cfg={cfg} grid={grid} initialTab={i} />
    </Shell>
  );
}
