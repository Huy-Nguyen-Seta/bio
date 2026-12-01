import Image from "next/image";
import Link from "next/link";

export function Breadcrumb({ label, trail = [] }: { label: string; trail?: { label: string; href: string }[] }) {
  return (
    <div className="global-breadcrumb">
      <div className="container">
        <nav aria-label="breadcrumbs">
          <p>
            <Link href="/" aria-label="Trang chủ">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 11.5 12 4l9 7.5M5.5 10v10h13V10M10 20v-5h4v5" />
              </svg>
            </Link>
            {trail.map((t) => (
              <span key={t.href} className="crumb">
                <svg className="sep" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                              <path d="m9 5 7 7-7 7" />
                            </svg>
                <Link href={t.href}>{t.label}</Link>
              </span>
            ))}
            <svg className="sep" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 5 7 7-7 7" />
            </svg>
            <span className="last">{label}</span>
          </p>
        </nav>
      </div>
    </div>
  );
}

export default function PageHead({ banner, label, aspect }: { banner?: string | null; label: string; aspect?: string }) {
  return (
    <>
      {banner && (
        <section className="page-banner-main">
          <div className="image" style={{ aspectRatio: aspect ?? "1920 / 730" }}>
            <Image src={banner} alt="" fill priority sizes="100vw" />
          </div>
        </section>
      )}
      <Breadcrumb label={label} />
    </>
  );
}
