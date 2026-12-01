import Image from "next/image";
import type { getFarmersGrid, getFarmersPage } from "@/lib/content";
import { link } from "@/lib/data";
import FarmersTabs from "./FarmersTabs";
import { ChevronLeft, ChevronRight } from "./Icons";
import PageHead from "./PageHead";

type Page = Awaited<ReturnType<typeof getFarmersPage>>;
type Grid = Awaited<ReturnType<typeof getFarmersGrid>>;

export default function FarmersPage({ cfg, grid, page = 1, initialTab = 0 }: { cfg: Page; grid: Grid; page?: number; initialTab?: number }) {
  const href = (n: number) => (n === 1 ? "/dong-hanh-cung-nha-nong/" : `/dong-hanh-cung-nha-nong/trang/${n}/`);
  return (
    <>
      <PageHead banner={cfg.banner} label={cfg.breadcrumb} aspect="1920 / 940" />
      <section className="farmers-1-section section-large rel">
        <div className="container">
          <h1 className="site-title" style={{ textAlign: "center", color: "var(--c-ink)" }} data-reveal>
            {cfg.heading}
          </h1>
          <div style={{ marginTop: "2.5rem" }} data-reveal>
            <FarmersTabs tabs={cfg.tabs} initial={initialTab} />
          </div>
        </div>
      </section>

      <section className="farmers-2-section section-large rel" id="tin-nong">
        <div className="container">
          <div className="farmers-2-list">
            {grid.items.map((n, i) => (
              <article key={n.href} className="news-item item-hover" data-reveal style={{ ["--d" as string]: `${(i % 3) * 90}ms` }}>
                <a href={link(n.href)} className="image">
                  {n.image && <Image src={n.image} alt={n.title} fill sizes="(min-width:1200px) 30vw, 100vw" />}
                </a>
                <div className="caption">
                  <h3 className="title">
                    <a href={link(n.href)}>{n.title}</a>
                  </h3>
                  <p className="desc">{n.desc}</p>
                </div>
              </article>
            ))}
          </div>
          {grid.totalPages > 1 && (
            <nav className="pagination" aria-label="Phân trang">
              {page > 1 && (
                <a href={href(page - 1)} aria-label="Trang trước">
                  <ChevronLeft width={16} height={16} />
                </a>
              )}
              {Array.from({ length: grid.totalPages }, (_, i) => i + 1).map((n) => (
                <a key={n} href={href(n)} className={n === page ? "active" : ""} aria-current={n === page ? "page" : undefined}>
                  {n}
                </a>
              ))}
              {page < grid.totalPages && (
                <a href={href(page + 1)} aria-label="Trang sau">
                  <ChevronRight width={16} height={16} />
                </a>
              )}
            </nav>
          )}
        </div>
      </section>
    </>
  );
}
