"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronUp, Mail, Phone } from "./Icons";
import s from "./FloatingCta.module.css";

type Cta = {
  email: string;
  phone: string;
  zalo: string;
  chatHref: string;
  scanTitle: string;
};
const facebook = "https://www.facebook.com/biomax14";

export default function FloatingCta({ data }: { data: Cta }) {
  const [top, setTop] = useState(false);
  const phone = data.phone.replace(/[^\d+]/g, "");
  useEffect(() => {
    const onScroll = () => {
      const inView = (id: string) => {
        const element = document.getElementById(id);
        if (!element) return false;
        const rect = element.getBoundingClientRect();
        return rect.top < window.innerHeight && rect.bottom > 0;
      };
      setTop(
        window.scrollY > 600 && !inView("biomax-intro") && !inView("tu-van"),
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <>
      {top && (
        <aside className={s.dock} aria-label="Liên hệ nhanh Biomax">
          <a className={s.call} href={`tel:${phone}`} aria-label="Gọi Biomax">
            <span className={s.callIcon}>
              <Phone width={20} height={20} />
            </span>
            <span>
              Gọi Biomax
              <small>
                {phone === "0365164301" ? "0365 164 301" : data.phone}
              </small>
            </span>
          </a>
          <div className={s.links}>
            <a
              href={facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Nhắn Facebook Biomax"
            >
              Nhắn Facebook
              <ArrowUpRight width={16} height={16} />
            </a>
            {data.email && (
              <a
                className={s.email}
                href={`mailto:${data.email}`}
                aria-label="Gửi email Biomax"
              >
                <Mail width={19} height={19} />
              </a>
            )}
          </div>
        </aside>
      )}
      {top && (
        <button
          type="button"
          className={s.toTop}
          aria-label="Lên đầu trang"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                .matches
                ? "auto"
                : "smooth",
            })
          }
        >
          <ChevronUp width={19} height={19} />
        </button>
      )}
      <div className={s.mobile} aria-label="Liên hệ nhanh trên điện thoại">
        <a href={`tel:${phone}`}>
          <Phone width={18} height={18} />
          Gọi Biomax
        </a>
        <a href={facebook} target="_blank" rel="noreferrer">
          Nhắn Facebook
          <ArrowUpRight width={17} height={17} />
        </a>
      </div>
    </>
  );
}
