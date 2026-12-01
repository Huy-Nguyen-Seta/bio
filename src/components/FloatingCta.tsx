"use client";

import { useEffect, useState } from "react";
import { Close, Mail, Phone, ChevronUp, Zalo } from "./Icons";

type Cta = { email: string; phone: string; zalo: string; chatHref: string; scanTitle: string };

export default function FloatingCta({ data }: { data: Cta }) {
  const [top, setTop] = useState(false);
  const [scan, setScan] = useState(false);

  useEffect(() => {
    const on = () => setTop(window.scrollY > 600);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setScan(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <a className="chat-bubble" href={data.chatHref} target="_blank" rel="noreferrer" aria-label="Hỏi đáp cùng AI" title="Hỏi đáp cùng AI">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-8l-5 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" />
          <path d="M8.5 11h.01M12 11h.01M15.5 11h.01" strokeWidth="2.4" />
        </svg>
      </a>
      <div className="cta-fixed">
        <div className="cta-list">
          <a href={`mailto:${data.email}`} style={{ ["--bg-color" as string]: "#ffcb04" }} aria-label="Email">
            <Mail />
          </a>
          <a href={`tel:${data.phone}`} style={{ ["--bg-color" as string]: "#f5821f" }} aria-label="Gọi điện">
            <Phone />
          </a>
          <a href={data.zalo} target="_blank" rel="noreferrer" style={{ ["--bg-color" as string]: "#00a650" }} aria-label="Zalo">
            <Zalo />
          </a>
          <button type="button" className="scan" onClick={() => setScan(true)} style={{ ["--bg-color" as string]: "#007445" }} aria-label="Truy xuất sản phẩm" title="Truy xuất sản phẩm">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h3.5v3.5H13zM17.5 17.5H21V21h-3.5zM17.5 13H21v3h-3.5zM13 17.5h3V21h-3z" /></svg>
            <span>Truy xuất<br />sản phẩm</span>
          </button>
        </div>
        <button type="button" className={`back-to-top${top ? " active" : ""}`} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Lên đầu trang">
          <span className="ic">
            <ChevronUp />
          </span>
        </button>
      </div>

      <div className={`qr-modal${scan ? " open" : ""}`} onClick={(e) => e.target === e.currentTarget && setScan(false)} role="dialog" aria-modal="true" aria-hidden={!scan}>
        <div className="inner">
          <button className="close" onClick={() => setScan(false)} aria-label="Đóng">
            <Close width={22} height={22} />
          </button>
          <h3>{data.scanTitle}</h3>
          <div className="view" />
        </div>
      </div>
    </>
  );
}
