"use client";

import { useEffect, useState } from "react";
import { Mail, Phone, ChevronUp, Zalo } from "./Icons";

type Cta = {
  email: string;
  phone: string;
  zalo: string;
  chatHref: string;
  scanTitle: string;
};

export default function FloatingCta({ data }: { data: Cta }) {
  const [top, setTop] = useState(false);

  useEffect(() => {
    const on = () => setTop(window.scrollY > 600);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <>
      <a
        className="chat-bubble"
        href={data.chatHref}
        target="_blank"
        rel="noreferrer"
        aria-label="Liên hệ Biomax"
        title="Liên hệ Biomax"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-8l-5 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" />
          <path d="M8.5 11h.01M12 11h.01M15.5 11h.01" strokeWidth="2.4" />
        </svg>
      </a>
      <div className="cta-fixed">
        <div className="cta-list">
          <a
            href={`mailto:${data.email}`}
            style={{ ["--bg-color" as string]: "#ffcb04" }}
            aria-label="Email"
          >
            <Mail />
          </a>
          <a
            href={`tel:${data.phone}`}
            style={{ ["--bg-color" as string]: "#f5821f" }}
            aria-label="Gọi điện"
          >
            <Phone />
          </a>
          {data.zalo && (
            <a
              href={data.zalo}
              target="_blank"
              rel="noreferrer"
              style={{ ["--bg-color" as string]: "#0068ff" }}
              aria-label="Zalo Biomax"
              title={`Zalo Biomax: ${data.phone}`}
            >
              <Zalo />
            </a>
          )}
          <a
            href="https://www.facebook.com/biomax14"
            target="_blank"
            rel="noreferrer"
            style={{ ["--bg-color" as string]: "#1877f2" }}
            aria-label="Facebook Biomax"
          >
            <span className="facebook-letter" aria-hidden="true">
              f
            </span>
          </a>
        </div>
        <button
          type="button"
          className={`back-to-top${top ? " active" : ""}`}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Lên đầu trang"
        >
          <span className="ic">
            <ChevronUp />
          </span>
        </button>
      </div>

      <div className={`biomax-mobile-contact${data.zalo ? " has-zalo" : ""}`} aria-label="Liên hệ nhanh Biomax">
        <a href={`tel:${data.phone}`}>
          <Phone width={18} height={18} />
          Gọi Biomax
        </a>
        {data.zalo && (
          <a href={data.zalo} target="_blank" rel="noreferrer" aria-label="Zalo Biomax">
            <Zalo width={20} height={20} /> Zalo
          </a>
        )}
        <a
          href="https://www.facebook.com/biomax14"
          target="_blank"
          rel="noreferrer"
        >
          {data.zalo ? "Facebook ↗" : "Nhắn Facebook ↗"}
        </a>
      </div>
    </>
  );
}
