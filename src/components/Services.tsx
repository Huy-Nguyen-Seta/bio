import Image from "next/image";
import type { getHome } from "@/lib/content";
import { link } from "@/lib/data";
import { ArrowRight } from "./Icons";

type Home = Awaited<ReturnType<typeof getHome>>;

export default function Services({ home }: { home: Home }) {
  return (
    <>
      {home.services.length > 0 && (
        <section id="nhu-cau" className="home-3-section section-t-large rel">
          <div className="container-fluid">
            <h2
              className="site-title"
              style={{ textAlign: "center", color: "var(--c-ink)" }}
              data-reveal
            >
              {home.servicesTitle}
            </h2>
            <div className="home-3-list">
              {home.services.map((s, i) => (
                <a
                  key={s.title}
                  href={link(s.href)}
                  className="home-3-item item-hover"
                  data-reveal="zoom"
                  style={{ ["--d" as string]: `${(i % 6) * 90}ms` }}
                >
                  <div className="image">
                    {s.image && (
                      <Image
                        src={s.image}
                        alt={s.title}
                        fill
                        sizes="(min-width:1200px) 29vw, (min-width:768px) 45vw, 95vw"
                      />
                    )}
                  </div>
                  <div className="caption">
                    <h3 className="title">{s.title}</h3>
                    <span className="link">
                      {s.tag || "Chi tiết"}
                      <ArrowRight />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {home.brands.length > 0 && (
        <section className="home-4-section rel">
          <div className="container">
            <h2 data-reveal>{home.brandsTitle}</h2>
            <div className="home-4-list">
              {home.brands.map((b, i) => (
                <a
                  key={b.href}
                  href={link(b.href)}
                  className="home-4-item"
                  data-reveal
                  style={{ ["--d" as string]: `${i * 120}ms` }}
                >
                  {b.image && <Image src={b.image} alt="" fill sizes="260px" />}
                </a>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
