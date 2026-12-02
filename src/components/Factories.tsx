"use client";

import Image from "next/image";
import { useState } from "react";
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import type { getHome } from "@/lib/content";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Phone,
  Pin,
  Printer,
} from "./Icons";

type Home = Awaited<ReturnType<typeof getHome>>;

export default function Factories({ home }: { home: Home }) {
  const items = home.factories;
  const [idx, setIdx] = useState(0);
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section id="tu-van" className="home-11-section section-large rel">
      <div className="container-fluid">
        <h2
          className="site-title"
          style={{ color: "var(--c-ink)" }}
          data-reveal
        >
          {home.factoriesTitle}
        </h2>
        <div className="home-11-slider" data-reveal>
          <Swiper
            modules={[Autoplay, Navigation]}
            centeredSlides
            speed={1000}
            spaceBetween={16}
            slidesPerView={1}
            autoplay={
              items.length > 1
                ? { delay: 6500, disableOnInteraction: false }
                : false
            }
            navigation={{
              nextEl: ".home-11-nav .next",
              prevEl: ".home-11-nav .prev",
            }}
            breakpoints={{
              1200: { slidesPerView: 1.089, spaceBetween: 32 },
              1400: { slidesPerView: 1.089, spaceBetween: 60 },
            }}
            onSlideChange={(s) => setIdx(s.realIndex ?? s.activeIndex)}
          >
            {items.map((f) => (
              <SwiperSlide key={f.title}>
                <div className="home-11-item item-hover">
                  <div className="image-wrap">
                    <div className="image">
                      {f.image && (
                        <Image
                          src={f.image}
                          alt={f.title}
                          fill
                          sizes="(min-width:1200px) 80vw, 100vw"
                        />
                      )}
                    </div>
                  </div>
                  <div className="caption">
                    <div className="left">
                      <h3 className="title">
                        <a href={f.mapHref || "#"}>{f.title}</a>
                      </h3>
                      <div className="address">
                        <span className="i">
                          <Pin />
                          {f.address}
                        </span>
                        {f.phones.map((p) => (
                          <span key={p.label} className="i">
                            {p.fax ? <Printer /> : <Phone />}
                            {p.label}
                          </span>
                        ))}
                      </div>
                      <a
                        className="view-maps"
                        href={f.mapHref}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {home.mapLabel}
                      </a>
                    </div>
                    <a
                      className="link-arrow"
                      href={f.mapHref || "#"}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Chi tiết
                      <span className="arrow-circle" aria-hidden>
                        <span>
                          <ArrowRight />
                        </span>
                        <span>
                          <ArrowRight />
                        </span>
                      </span>
                    </a>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          {items.length > 1 && (
            <div className="home-11-nav">
              <button className="nav-btn prev" aria-label="Trước">
                <ChevronLeft />
              </button>
              <button className="nav-btn next" aria-label="Sau">
                <ChevronRight />
              </button>
            </div>
          )}
        </div>
        {items.length > 1 && (
          <div className="home-11-pagination">
            <span>{pad(idx + 1)}</span>
            <span className="home-11-progress">
              <i style={{ width: `${((idx + 1) / items.length) * 100}%` }} />
            </span>
            <span className="total">{pad(items.length)}</span>
          </div>
        )}
      </div>
    </section>
  );
}
