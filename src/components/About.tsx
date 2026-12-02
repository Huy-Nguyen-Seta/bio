import Image from "next/image";
import type { getHome } from "@/lib/content";
import { link } from "@/lib/data";
import CountUp from "./CountUp";

type About = Awaited<ReturnType<typeof getHome>>["about"];

export default function About({ a }: { a: About }) {
  const cell = (src: string | null, extra = "", i = 0, alt = "") => (
    <div
      className={`home-1-item item-hover ${extra}`}
      data-reveal
      style={{ ["--d" as string]: `${i * 120}ms` }}
    >
      <div className="image">
        {src && (
          <Image
            src={src}
            alt={alt}
            fill
            sizes={
              extra.includes("wide")
                ? "(min-width:1200px) 60vw, 100vw"
                : "(min-width:1200px) 19vw, 50vw"
            }
          />
        )}
      </div>
      {extra.includes("has-caption") && (
        <div className="caption">
          <div className="number">
            <CountUp value={a.yearsNumber} duration={1800} />
          </div>
          <div className="title">{a.yearsLabel}</div>
        </div>
      )}
    </div>
  );

  return (
    <section
      id="about"
      className="home-1-section rel"
      style={a.bg ? { backgroundImage: `url(${a.bg})` } : undefined}
    >
      <div className="container-fluid">
        <p className="eyebrow" data-reveal>
          {a.eyebrow}
        </p>
        <div className="home-1-grid">
          <div className="home-1-text" data-reveal>
            <h1 className="site-title">{a.title}</h1>
            <p className="site-desc">{a.desc}</p>
            <a className="btn-solid" href={link(a.buttonHref)}>
              <span>{a.buttonLabel}</span>
            </a>
          </div>
          {cell(a.imgGreenhouse, "", 1, a.imageAlts.imgGreenhouse)}
          {cell(a.imgSpray, "", 2, a.imageAlts.imgSpray)}
          {cell(a.imgMain, "wide", 0, a.imageAlts.imgMain)}
          {cell(a.imgCard, "has-caption", 3, a.imageAlts.imgCard)}
          {cell(a.imgSoil, "", 4, a.imageAlts.imgSoil)}
        </div>
      </div>
    </section>
  );
}
