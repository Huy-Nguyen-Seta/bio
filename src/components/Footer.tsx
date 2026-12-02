import Image from "next/image";
import type { getSite } from "@/lib/content";
import { link } from "@/lib/data";
import { LineIcon, LineItems } from "./Lines";
import NewsletterForm from "./NewsletterForm";

type Site = Awaited<ReturnType<typeof getSite>>;

export default function Footer({ data: f, header }: { data: Site["footer"]; header: Site["header"] }) {
  const logo = f.logo ?? header.logo;
  return (
    <footer className="site-footer">
      <div className="container-fluid">
        <div className="footer-top">
          <div className="footer-logo" data-reveal>
            {f.badges.map((b) => (
              <div key={b}>
                <Image src={b} alt="" fill sizes="100px" />
              </div>
            ))}
          </div>
          <div className="footer-address" data-reveal>
            {logo && (
              <div className="image">
                <Image src={logo} alt={f.companyName} fill sizes="180px" />
              </div>
            )}
            <div className="caption">
              <strong>{f.companyName}</strong>
              <ul>
                {f.companyLines.map((l, i) => (
                  <li key={i}>
                    <LineIcon kind={l.kind} className="line-ic" />
                    <LineItems line={l} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-mid">
          {f.columns.map((blocks, ci) => (
            <div key={ci} data-reveal style={{ ["--d" as string]: `${ci * 100}ms` }}>
              {blocks.map((b) => (
                <div key={b.title} className="footer-address">
                  <strong>{b.title}</strong>
                  <ul style={{ marginTop: "0.4rem" }}>
                    {b.lines.map((l, i) => (
                      <li key={i}>
                        <LineItems line={l} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
          <div data-reveal style={{ ["--d" as string]: "200ms" }}>
            <h4 className="footer-title">{f.quickLinksTitle}</h4>
            <nav className="footer-menu">
              <ul>
                {f.quickLinks.map((l) => (
                  <li key={l.label}>
                    <a href={link(l.href)}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <div className="footer-block-4" data-reveal style={{ ["--d" as string]: "300ms" }}>
            <div>
              <h4 className="footer-title">{f.newsletterTitle}</h4>
              <NewsletterForm button={f.newsletterButton} />
            </div>
            <div className="footer-social-bct">
              <div className="footer-social">
                {f.social.map(
                  (s) =>
                    s.image && (
                      <a key={s.href} href={s.href} target="_blank" rel="noreferrer" aria-label="Mạng xã hội">
                        <Image src={s.image} alt="" fill sizes="40px" />
                      </a>
                    ),
                )}
              </div>
              {f.moit.image && (
                <a className="footer-bct" href={f.moit.href} target="_blank" rel="noreferrer" aria-label="Đã thông báo Bộ Công Thương">
                  <Image src={f.moit.image} alt="Đã thông báo Bộ Công Thương" fill sizes="140px" />
                </a>
              )}
            </div>
            <div className="footer-app">
              {f.apps.map(
                (a) =>
                  a.image && (
                    <a key={a.href} href={a.href} target="_blank" rel="noreferrer">
                      <Image src={a.image} alt="Tải ứng dụng" fill sizes="140px" />
                    </a>
                  ),
              )}
            </div>
          </div>
        </div>

        <div className="footer-bot">
          <div className="footer-copyright">{f.copyright}</div>
          <div className="footer-policy">
            {f.policyLinks.map((l) => (
              <a key={l.label} href={link(l.href)}>
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
