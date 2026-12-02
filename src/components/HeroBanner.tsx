"use client";

import Image from "next/image";
import { A11y, Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import type { getHome } from "@/lib/content";
import { ChevronLeft, ChevronRight } from "./Icons";

type Slide = Awaited<ReturnType<typeof getHome>>["banner"][number];

export default function HeroBanner({ slides }: { slides: Slide[] }) {
  const multi = slides.length > 1;
  return (
    <section className="home-banner">
      <Swiper
        modules={[A11y, Autoplay, EffectFade, Navigation, Pagination]}
        effect="fade"
        speed={1000}
        loop={multi}
        autoplay={multi ? { delay: 6000, disableOnInteraction: false, pauseOnMouseEnter: true } : false}
        navigation={{
          nextEl: ".banner-nav .next",
          prevEl: ".banner-nav .prev",
        }}
        pagination={{
          el: ".banner-pagination",
          clickable: true,
          renderBullet: (index, className) =>
            `<button type="button" class="${className}" aria-label="Đến banner ${index + 1}"></button>`,
        }}
        a11y={{
          prevSlideMessage: "Banner trước",
          nextSlideMessage: "Banner tiếp",
          paginationBulletMessage: "Đến banner {{index}}",
        }}
      >
        {slides.map((s, i) => (
          <SwiperSlide key={i}>
            <div className="image">
              {s.image && (
                <Image
                  src={s.image}
                  alt={s.alt}
                  fill
                  priority={i === 0}
                  sizes="100vw"
                />
              )}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      {multi && (
        <div className="banner-nav">
          <button className="nav-btn is-white prev" aria-label="Banner trước">
            <ChevronLeft />
          </button>
          <button className="nav-btn is-white next" aria-label="Banner tiếp">
            <ChevronRight />
          </button>
        </div>
      )}
      {multi && <div className="banner-pagination" />}
      <a className="next-section" href="#about" aria-label="Cuộn xuống">
        {[0, 1, 2].map((i) => (
          <span key={i}>
            <svg width="34" height="14" viewBox="0 0 34 14" fill="none">
              <path
                d="M1 1.00006L16.625 11.9376L32.25 1.00006"
                stroke="white"
                strokeWidth={1 + i * 0.5}
                strokeLinecap="round"
              />
            </svg>
          </span>
        ))}
      </a>
    </section>
  );
}
