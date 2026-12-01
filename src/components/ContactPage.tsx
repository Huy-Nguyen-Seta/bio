import Image from "next/image";
import type { getContactPage } from "@/lib/content";
import ContactForm from "./ContactForm";
import { Phone } from "./Icons";
import { LineIcon, LineItems } from "./Lines";
import { Breadcrumb } from "./PageHead";

type Contact = Awaited<ReturnType<typeof getContactPage>>;

export default function ContactPage({ c }: { c: Contact }) {
  return (
    <>
      <Breadcrumb label={c.breadcrumb} />
      <section className="contact-section rel">
        {c.decoration && (
          <div className="contact-rice-bg" aria-hidden>
            <Image src={c.decoration} alt="" fill sizes="180px" />
          </div>
        )}
        <div className="container">
          <h1 className="site-title" style={{ color: "var(--c-ink)" }} data-reveal>
            {c.heading}
          </h1>
          <div className="contact-row">
            <div className="block-contact-list" data-reveal="left">
              <div className="custom-scrollbar">
                {c.blocks.map((b) => (
                  <div key={b.title} className="contact-item">
                    <h2 className="title">{b.title}</h2>
                    <ul className="address">
                      {b.lines.map((l, i) => (
                        <li key={i}>
                          {l.kind === "text" ? <span style={{ width: 16, flex: "none" }} /> : <LineIcon kind={l.kind} size={16} />}
                          <span>
                            <LineItems line={l} />
                          </span>
                        </li>
                      ))}
                    </ul>
                    {b.mapHref && (
                      <a className="map-link" href={b.mapHref} target="_blank" rel="noreferrer">
                        XEM BẢN ĐỒ
                        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
                          <path d="M9 4 3 6.5v13L9 17l6 2.5 6-2.5v-13L15 7 9 4ZM9 4v13M15 7v12.5" />
                        </svg>
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div className="block-contact-form" data-reveal="right">
              <h2 className="heading-5">{c.formHeading}</h2>
              <p className="form-intro">
                {c.formIntro} <span>{c.formIntroHighlight}</span>.
              </p>
              <ContactForm submitLabel={c.submitLabel} successMessage={c.successMessage} />
            </div>
          </div>

          <h2 className="site-title" style={{ color: "var(--c-ink)", marginTop: "4.2rem" }} data-reveal>
            {c.socialTitle}
          </h2>
          <div className="qr-grid">
            {c.socials.map((s, i) => (
              <a key={s.href} href={s.href} target="_blank" rel="noreferrer" className="qr-item" data-reveal style={{ ["--d" as string]: `${(i % 3) * 100}ms` }}>
                <div className="left">
                  <div className="logo">{s.logo && <Image src={s.logo} alt="" fill sizes="160px" />}</div>
                  <p className="item">{s.text}</p>
                </div>
                {s.qr && (
                  <div className="right">
                    <Image src={s.qr} alt="Mã QR" fill sizes="90px" />
                  </div>
                )}
              </a>
            ))}
            {c.hotline && (
              <div className="qr-item hotline" data-reveal style={{ ["--d" as string]: "200ms" }}>
                <p className="item">
                  <strong>Hotline:</strong> <a href={`tel:${c.hotline}`}>{c.hotline}</a>
                </p>
                <a href={`tel:${c.hotline}`} className="hot-ic" aria-label="Gọi hotline">
                  <Phone width={28} height={28} />
                </a>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
