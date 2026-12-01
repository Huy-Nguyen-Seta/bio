import Image from "next/image";
import type { getArticle } from "@/lib/content";
import { link } from "@/lib/data";
import { Breadcrumb } from "./PageHead";
import RichBody from "./RichBody";

type Article = NonNullable<Awaited<ReturnType<typeof getArticle>>>;

const GROUPS: Record<string, { label: string; href: string }> = {
  "nha-nong": { label: "Đồng hành cùng nông dân", href: "/dong-hanh-cung-nha-nong/" },
  "tin-moi": { label: "Tin tức", href: "/#tin-tuc" },
  "khuyen-mai": { label: "Tin khuyến mại", href: "/#tin-tuc" },
};

export default function ArticlePage({ a, siteUrl }: { a: Article; siteUrl: string }) {
  const g = GROUPS[a.group] ?? GROUPS["tin-moi"];
  const path = a.group === "nha-nong" ? `/nha-nong/${a.slug}/` : `/${a.slug}/`;
  const share = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(siteUrl + path)}`;
  return (
    <>
      <Breadcrumb trail={[{ label: g.label, href: g.href }]} label={a.title} />
      <section className="article-section section-large rel">
        <div className="container">
          <div className="article-grid">
            <article className="article-main">
              <h1 className="heading-4">{a.title}</h1>
              <div className="article-meta">
                {a.date && <span className="date">{a.date}</span>}
                <a className="share" href={share} target="_blank" rel="noopener noreferrer" aria-label="Chia sẻ Facebook">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                    <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H8V13.5h2.5V21h3Z" />
                  </svg>
                  Chia sẻ
                </a>
              </div>
              {a.body ? <RichBody data={a.body} /> : <p className="site-desc">{a.excerpt}</p>}
            </article>

            {a.related.length > 0 && (
              <aside className="article-side">
                <h2 className="side-title">Bài viết khác</h2>
                <div className="side-list">
                  {a.related.map((n) => (
                    <a key={n.href} href={link(n.href)} className="side-item item-hover">
                      <span className="image">{n.image && <Image src={n.image} alt={n.title} fill sizes="120px" />}</span>
                      <span className="txt">
                        <span className="date">{n.date}</span>
                        <span className="ttl">{n.title}</span>
                      </span>
                    </a>
                  ))}
                </div>
              </aside>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
