"use client";

import Image from "next/image";
import { useState } from "react";
import type { getProduct } from "@/lib/content";
import { link } from "@/lib/data";
import { ChevronLeft, ChevronRight, Close, Phone } from "./Icons";
import ProductCard from "./ProductCard";

type Product = NonNullable<Awaited<ReturnType<typeof getProduct>>>;
type Contact = { hotline: string };

export default function ProductDetail({ p, contact }: { p: Product; contact: Contact }) {
  const imgs = p.gallery.length ? p.gallery : p.image ? [p.image] : [];
  const [cur, setCur] = useState(0);
  const [open, setOpen] = useState<number | null>(0);
  const [modal, setModal] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [err, setErr] = useState<Record<string, string>>({});
  const [pack, setPack] = useState(0);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const g = (k: string) => String(f.get(k) ?? "").trim();
    const er: Record<string, string> = {};
    if (!g("name")) er.name = "Vui lòng nhập họ và tên.";
    if (!/^\S+@\S+\.\S+$/.test(g("email"))) er.email = "Email chưa hợp lệ.";
    if (g("tel") && !/^[0-9 +().-]{8,}$/.test(g("tel"))) er.tel = "Số điện thoại chưa hợp lệ.";
    setErr(er);
    if (Object.keys(er).length) return;
    setState("sending");
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: g("name"), email: g("email"), tel: g("tel") || "0000000000", title: `Đặt hàng: ${p.title}`, message: g("message") || `Quan tâm sản phẩm ${p.title}` }),
      });
      if (!r.ok) throw new Error();
      form.reset();
      setState("done");
      setTimeout(() => {
        setState("idle");
        setModal(false);
      }, 2200);
    } catch {
      setState("error");
    }
  };

  return (
    <>
      <section className="product-dt-1 rel">
        <div className="container">
          <h1 className="heading-1" data-reveal>
            {p.title}
          </h1>
          <div className="pdt-grid">
            <div className="pdt-gallery" data-reveal="left">
              <div className="pdt-stage">
                {imgs.map((src, i) => (
                  <Image key={src} src={src} alt={p.title} fill sizes="(min-width:1200px) 34vw, 90vw" priority={i === 0} className={i === cur ? "on" : ""} />
                ))}
                {imgs.length > 1 && (
                  <>
                    <button className="pdt-nav prev" aria-label="Ảnh trước" onClick={() => setCur((cur - 1 + imgs.length) % imgs.length)}>
                      <ChevronLeft />
                    </button>
                    <button className="pdt-nav next" aria-label="Ảnh sau" onClick={() => setCur((cur + 1) % imgs.length)}>
                      <ChevronRight />
                    </button>
                  </>
                )}
              </div>
              {imgs.length > 1 && (
                <div className="pdt-thumbs">
                  {imgs.map((src, i) => (
                    <button key={src} className={i === cur ? "on" : ""} onClick={() => setCur(i)} aria-label={`Ảnh ${i + 1}`}>
                      <Image src={src} alt="" fill sizes="90px" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="pdt-info" data-reveal="right">
              {p.groupLabel && <h2 className="pdt-group">{p.groupLabel}</h2>}
              {p.info.length > 0 && (
                <dl className="pdt-facts">
                  {p.info.map((i) => (
                    <div key={i.label}>
                      <dt>{i.label}</dt>
                      <dd>{i.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {p.packs.length > 0 && (
                <div className="pdt-packs">
                  <h3>Quy cách bao bì</h3>
                  <div>
                    {p.packs.map((s, i) => (
                      <button key={s} className={i === pack ? "active" : ""} onClick={() => setPack(i)}>
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {p.accordions.length > 0 ? (
                <div className="pdt-acc">
                  {p.accordions.map((a, i) => (
                    <div key={a.title} className={`acc-item${open === i ? " open" : ""}`}>
                      <button className="acc-head" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
                        {a.title}
                        <span aria-hidden className="acc-ic" />
                      </button>
                      <div className="acc-body">
                        <ul>
                          {a.items.map((t, j) => (
                            <li key={j} dangerouslySetInnerHTML={{ __html: t }} />
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                p.rows.length > 0 && (
                  <div className="pdt-acc">
                    <div className="acc-item open">
                      <div className="acc-head static">Thành phần định lượng</div>
                      <div className="acc-body">
                        <ul>
                          {p.rows.map((r, j) => (
                            <li key={j} dangerouslySetInnerHTML={{ __html: `${r.k}: ${r.v}` }} />
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )
              )}

              <div className="pdt-actions">
                <button className="btn-solid" onClick={() => setModal(true)}>
                  Tư vấn & báo giá
                </button>
                <a className="btn-solid is-yellow" href={`tel:${contact.hotline.replace(/\s/g, "")}`}>
                  <Phone width={16} height={16} /> {contact.hotline}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {p.usageTable.length > 1 && (
        <section className="product-dt-2 section-large rel">
          <div className="container">
            <h2 className="site-title" data-reveal style={{ textAlign: "center", color: "var(--c-ink)" }}>
              {p.usageTitle}
            </h2>
            <div className="usage-wrap" data-reveal>
              <table className="usage-table">
                <thead>
                  <tr>
                    {p.usageTable[0].map((c, i) => (
                      <th key={i} dangerouslySetInnerHTML={{ __html: c }} />
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {p.usageTable.slice(1).map((r, i) => (
                    <tr key={i}>
                      {r.length === 1 && p.usageTable[0].length > 1 ? (
                        <td colSpan={p.usageTable[0].length} className="span-note" dangerouslySetInnerHTML={{ __html: r[0] }} />
                      ) : (
                        r.map((c, j) => <td key={j} dangerouslySetInnerHTML={{ __html: c }} />)
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {p.usageNote && <p className="usage-note">{p.usageNote}</p>}
          </div>
        </section>
      )}

      <section className="product-dt-3 rel">
        <div className="container">
          <div className="pdt-cards">
            <div className="pdt-card green" data-reveal>
              <p>Biomax đưa sản phẩm đến nhà nông</p>
              <h3>CÔNG TY TNHH PHÂN BÓN BIOMAX</h3>
              <ul>
                <li>Mã số thuế: 0111716127</li>
                <li><a href="tel:0365164301"><Phone width={16} height={16} /> 0365 164 301</a></li>
                <li><a href="mailto:biomaxvn1@gmail.com">biomaxvn1@gmail.com</a></li>
              </ul>
              <a href="https://www.facebook.com/biomax14" target="_blank" rel="noreferrer" className="map-link">NHẮN FACEBOOK BIOMAX →</a>
            </div>
            <div className="pdt-card orange" data-reveal style={{ ["--d" as string]: "120ms" }}>
              <p>Giá bán sản phẩm</p>
              <h3>LIÊN HỆ TƯ VẤN</h3>
              <ul>
                <li>Gửi tên sản phẩm, số lượng và nơi nhận hàng để được báo giá.</li>
                <li>Tư vấn miễn phí về thành phần, công dụng và cách dùng theo nhãn.</li>
                <li>Chuẩn bị loại cây, giai đoạn sinh trưởng và ảnh tình trạng vườn khi trao đổi.</li>
              </ul>
              <a href="tel:0365164301" className="map-link">GỌI BIOMAX: 0365 164 301 →</a>
            </div>
          </div>

          {p.others.length > 0 && (
            <>
              <h2 className="site-title" data-reveal style={{ textAlign: "center", color: "var(--c-ink)", marginTop: "3.4rem" }}>
                Sản phẩm khác
              </h2>
              <div className="pdt-others">
                {p.others.slice(0, 8).map((o, i) => (
                  <ProductCard key={o.href} p={o} delay={(i % 4) * 80} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <div className={`qr-modal${modal ? " open" : ""}`} onClick={(e) => e.target === e.currentTarget && setModal(false)} role="dialog" aria-modal="true" aria-hidden={!modal}>
        <div className="inner order-modal">
          <button className="close" onClick={() => setModal(false)} aria-label="Đóng">
            <Close width={22} height={22} />
          </button>
          <h3>Tư vấn & báo giá</h3>
          <p className="ordering">{p.title}</p>
          <form className="contact-form" onSubmit={submit} noValidate>
            {(
              [
                ["name", "Nhập họ và tên *", "text"],
                ["email", "Nhập email *", "email"],
                ["tel", "Nhập số điện thoại", "tel"],
              ] as const
            ).map(([n, ph, t]) => (
              <div key={n} className={`form-group${err[n] ? " error" : ""}`}>
                <input name={n} type={t} placeholder={ph} aria-label={ph} />
                {err[n] && <small>{err[n]}</small>}
              </div>
            ))}
            <div className="form-group">
              <textarea name="message" placeholder="Nhập nội dung" aria-label="Nội dung" />
            </div>
            <div className="form-actions">
              <button className="btn-solid" type="submit" disabled={state === "sending"}>
                {state === "sending" ? "Đang gửi…" : "Gửi"}
              </button>
              {state === "done" && <span className="ok">Đã gửi, chúng tôi sẽ liên hệ sớm!</span>}
              {state === "error" && <span className="ok" style={{ color: "#e5484d" }}>Không gửi được, thử lại.</span>}
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
