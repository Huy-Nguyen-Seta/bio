import Image from "next/image";
import type { getHome } from "@/lib/content";
import { link } from "@/lib/data";
import { ArrowRight } from "./Icons";

type Home = Awaited<ReturnType<typeof getHome>>;

const COLORS: Record<string, { bg: string; fg: string }> = {
  green: { bg: "#00a650", fg: "#fff" },
  yellow: { bg: "#ffcb04", fg: "#292929" },
  orange: { bg: "#f5821f", fg: "#fff" },
};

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

export default function Shareholders({ home }: { home: Home }) {
  const s = home.shareholders;
  return (
    <section className="home-8-section section-large rel">
      {s.bg && (
        <div className="image-bg">
          <Image src={s.bg} alt="" fill sizes="100vw" />
        </div>
      )}
      <div className="container-fluid">
        <div className="home-8-head" data-reveal>
          <h2 className="site-title">{s.title}</h2>
          <p className="site-desc">{s.desc}</p>
          <a href={link(s.detailHref)} className="link-arrow">
            {s.detailLabel}
            <Arrow />
          </a>
        </div>
        <div className="home-8-list">
          {s.cards.map((c, i) => (
            <div key={c.href + c.title} className="home-8-item item-hover" data-reveal style={{ ["--d" as string]: `${i * 130}ms` }}>
              <a href={link(c.href)} className="image">
                {c.image && <Image src={c.image} alt={c.title} fill sizes="(min-width:1200px) 30vw, 100vw" />}
              </a>
              <h3 className="title" style={{ background: (COLORS[c.color] ?? COLORS.green).bg, color: (COLORS[c.color] ?? COLORS.green).fg }}>
                <a href={link(c.href)} className="u-link">
                  {c.title}
                </a>
              </h3>
            </div>
          ))}
        </div>
        {s.docs.length > 0 && (
          <div className="home-8-docs" data-reveal>
            {s.docs.map((d) => (
              <div key={d.href} className="shareholder-item">
                <span className="year">{d.year}</span>
                <h3 className="title">
                  <a href={link(d.href)} className="u-link">
                    {d.title}
                  </a>
                </h3>
                <span className="date">{d.date}</span>
                <a href={link(d.href)} className="link-arrow">
                  {s.detailLabel}
                  <Arrow />
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
