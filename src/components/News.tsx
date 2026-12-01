import Image from "next/image";
import type { getHome } from "@/lib/content";
import { link } from "@/lib/data";
import FieldColumns from "./FieldColumns";
import { ArrowRight } from "./Icons";

type Home = Awaited<ReturnType<typeof getHome>>;

function Arrow() {
  return (
    <span className="arrow-circle" aria-hidden>
      <span>
        <ArrowRight />
      </span>
      <span>
        <ArrowRight />
      </span>
    </span>
  );
}

/** Home 6 – Đồng hành cùng nhà nông */
export function FieldNews({ home }: { home: Home }) {
  return (
    <section className="home-6-section section-large rel">
      <div className="container-fluid">
        <h2 className="site-title" data-reveal style={{ color: "var(--c-ink)" }}>
          {home.fieldTitle}
        </h2>
        <div data-reveal style={{ marginTop: "2.5rem" }}>
          <FieldColumns big={home.field.big} items={home.field.list} />
        </div>
      </div>
    </section>
  );
}

/** Home 7 – Tin mới + Tin khuyến mại */
export function LatestNews({ home }: { home: Home }) {
  return (
    <section className="home-7-section section-large rel">
      <div className="container-fluid">
        <div className="home-7-grid">
          {home.newsColumns.map((col, c) => (
            <div key={col.title}>
              <h2 className="site-title" style={{ color: "var(--c-ink)" }} data-reveal>
                {col.title}
              </h2>
              <div className="home-7-list">
                {col.items.map((n, i) => (
                  <article key={n.href} className="news-item item-hover" data-reveal style={{ ["--d" as string]: `${(i + c) * 110}ms` }}>
                    <a href={link(n.href)} className="image" style={i === 0 ? { aspectRatio: "648 / 365" } : { aspectRatio: "320 / 213" }}>
                      {n.image && <Image src={n.image} alt={n.title} fill sizes="(min-width:1200px) 40vw, 100vw" />}
                    </a>
                    <div className="caption">
                      <h3 className="title">
                        <a href={link(n.href)}>{n.title}</a>
                      </h3>
                      <a href={link(n.href)} aria-label="Xem chi tiết" style={{ color: "var(--c-green)" }}>
                        <Arrow />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
