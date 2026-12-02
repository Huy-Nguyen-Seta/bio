import type { getHome } from "@/lib/content";
import { link } from "@/lib/data";
import { ArrowUpRight } from "./Icons";

type Home = Awaited<ReturnType<typeof getHome>>;

export default function Sustain({ home }: { home: Home }) {
  const s = home.sustain;
  return (
    <section
      id="ve-biomax"
      className="home-9-section rel"
      style={s.bg ? { backgroundImage: `url(${s.bg})` } : undefined}
    >
      <div className="container lg">
        <div className="home-9-row">
          <div data-reveal="left" style={{ maxWidth: "29.6rem" }}>
            <h2 className="site-title">{s.title}</h2>
            <p className="site-desc" style={{ marginTop: "0.8rem" }}>
              {s.desc}
            </p>
            <div style={{ marginTop: "2rem" }}>
              <a className="btn-solid" href={link(s.buttonHref)}>
                {s.buttonLabel}
              </a>
            </div>
          </div>
          <div className="home-9-list">
            {s.items.map((it, i) => (
              <a
                key={it.title}
                className="home-9-item"
                href={link(it.href)}
                title={it.title}
                data-reveal="zoom"
                style={{ ["--d" as string]: `${i * 120}ms` }}
              >
                <h3 className="title">{it.title}</h3>
                <span className="home-9-icon">
                  <ArrowUpRight />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
