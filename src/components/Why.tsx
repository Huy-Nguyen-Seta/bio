import Image from "next/image";
import type { getHome } from "@/lib/content";
import { link } from "@/lib/data";

type Home = Awaited<ReturnType<typeof getHome>>;

export default function Why({ home }: { home: Home }) {
  const w = home.why;
  return (
    <section className="home-10-section section-large rel">
      <div className="container-fluid">
        <div className="head" data-reveal>
          <h2 className="site-title" style={{ color: "var(--c-ink)" }}>
            {w.title}
          </h2>
          <p className="site-desc">{w.desc}</p>
        </div>
        <div className="home-10-list">
          {w.items.map((it, i) => (
            <div
              key={it.title}
              className="home-10-item item-hover"
              tabIndex={0}
              data-reveal
              style={{ ["--d" as string]: `${i * 120}ms` }}
            >
              <div className="image">
                {it.image && (
                  <Image
                    src={it.image}
                    alt={it.title}
                    fill
                    sizes="(min-width:1200px) 24vw, 50vw"
                  />
                )}
              </div>
              <div className="caption">
                <h3 className="title">{it.title}</h3>
                <div className="toggle">
                  <div>
                    <p className="desc">{it.desc}</p>
                    <a href={link(it.href)} className="btn-solid">
                      {w.buttonLabel}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
