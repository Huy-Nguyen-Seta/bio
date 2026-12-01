import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticlePage from "@/components/ArticlePage";
import Shell from "@/components/Shell";
import { getAllNews, getArticle } from "@/lib/content";

type Props = PageProps<"/nha-nong/[slug]">;

export async function generateStaticParams() {
  return (await getAllNews()).filter((n) => n.group === "nha-nong").map((n) => ({ slug: n.slug as string }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const a = await getArticle((await props.params).slug);
  return a ? { title: `${a.title} | Phân Bón Miền Nam`, description: a.excerpt || undefined, openGraph: a.image ? { images: [a.image] } : undefined } : {};
}

export default async function Page(props: Props) {
  const a = await getArticle((await props.params).slug);
  if (!a || a.group !== "nha-nong") notFound();
  return (
    <Shell>
      <ArticlePage a={a} siteUrl={process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:3000"} />
    </Shell>
  );
}
