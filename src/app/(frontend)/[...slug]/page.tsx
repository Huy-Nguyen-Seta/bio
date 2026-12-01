import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticlePage from "@/components/ArticlePage";
import Shell from "@/components/Shell";
import { getArticle } from "@/lib/content";

type Props = PageProps<"/[...slug]">;

/** /<slug>/ → bài tin mới / khuyến mại trong CMS; không có thì hiện trang "đang cập nhật". */
export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug } = await props.params;
  const a = slug.length === 1 ? await getArticle(slug[0]) : null;
  return a ? { title: `${a.title} | Phân Bón Miền Nam`, description: a.excerpt || undefined } : {};
}

export default async function CatchAll(props: Props) {
  const { slug } = await props.params;
  const a = slug.length === 1 ? await getArticle(slug[0]) : null;
  if (!a || a.group === "nha-nong") notFound();
  return (
    <Shell>
      <ArticlePage a={a} siteUrl={process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:3000"} />
    </Shell>
  );
}
