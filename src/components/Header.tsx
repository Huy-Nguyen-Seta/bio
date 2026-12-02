"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { link } from "@/lib/data";
import type { getSite } from "@/lib/content";
import { ChevronDown, Close, Search } from "./Icons";

type HeaderData = Awaited<ReturnType<typeof getSite>>["header"];

export default function Header({ data }: { data: HeaderData }) {
  const menu = data.menu;
  const [active, setActive] = useState(false);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState(false);
  const [sub, setSub] = useState<number | null>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const pathname = usePathname();
  const isActive = (href: string) => {
    const h = link(href).replace(/\/$/, "") || "/";
    return h === "/"
      ? pathname === "/"
      : h !== "#" && (pathname === h || pathname.startsWith(h + "/"));
  };

  useEffect(() => {
    const onScroll = () => setActive(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    drawerRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
    const keydown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key !== "Tab") return;
      const items = Array.from(
        drawerRef.current?.querySelectorAll<HTMLElement>("a[href],button") ??
          [],
      ).filter((el) => el.getClientRects().length);
      const first = items[0],
        last = items.at(-1);
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      }
      if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", keydown);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", keydown);
      menuButtonRef.current?.focus();
    };
  }, [open]);

  useEffect(() => {
    if (search) searchInputRef.current?.focus();
  }, [search]);

  const h = data;

  return (
    <>
      <header className={`site-header${active ? " active" : ""}`}>
        <div className="header-logo-top">
          {h.vinachem && (
            <Image
              src={h.vinachem}
              alt="Thành viên của Tập đoàn Hóa chất Việt Nam"
              width={2501}
              height={400}
              priority
              style={{ height: "100%", width: "auto" }}
            />
          )}
        </div>
        <div className="header-wrap container-fluid">
          <div className="header-logo">
            <Link href="/" aria-label="Biomax — Trang chủ">
              {h.logo && (
                <Image
                  src={h.logo}
                  alt="Biomax"
                  width={432}
                  height={144}
                  sizes="(min-width: 1200px) 240px, 160px"
                  priority
                />
              )}
            </Link>
          </div>
          <div className="header-group-logo is-left">
            {h.groupLogos.map((src) => (
              <Image key={src} src={src} alt="" width={190} height={190} />
            ))}
          </div>

          <div className="header-right">
            <div className="header-top">
              <div className="header-group-logo">
                {h.groupLogos.map((src) => (
                  <Image key={src} src={src} alt="" width={190} height={190} />
                ))}
              </div>
              <div className="header-pill">
                <button
                  className="header-search"
                  aria-label="Tìm kiếm"
                  onClick={() => setSearch((v) => !v)}
                >
                  {search ? <Close /> : <Search />}
                </button>
                <div className="lang-switch">
                  <button aria-label="Ngôn ngữ">
                    <span
                      className="flag"
                      style={{
                        background: "linear-gradient(#da251d,#da251d)",
                        position: "relative",
                      }}
                    >
                      <span
                        style={{
                          position: "absolute",
                          inset: 0,
                          display: "grid",
                          placeItems: "center",
                          color: "#ffeb3b",
                          fontSize: 8,
                          lineHeight: 1,
                        }}
                      >
                        ★
                      </span>
                    </span>
                    VI <ChevronDown width={12} height={12} />
                  </button>
                  <div className="menu">
                    <a href={link("/en/")} className="u-link">
                      EN
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <nav aria-label="Menu chính">
              <ul className="main-menu">
                {menu.map((m) => (
                  <li
                    key={m.label}
                    className={`${m.children.length ? "has-sub" : ""}${isActive(m.href) ? " current" : ""}`}
                  >
                    <a href={link(m.href)}>
                      {m.label}
                      {m.children.length > 0 && (
                        <ChevronDown className="caret" />
                      )}
                    </a>
                    {m.children.length > 0 && (
                      <ul className="sub-menu">
                        {m.children.map((c) => (
                          <li key={c.label}>
                            <a href={link(c.href)}>{c.label}</a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div
            style={{ display: "flex", alignItems: "center", gap: 4 }}
            className="xl-hide"
          >
            <button
              className="header-search"
              style={{ width: 28, height: 28 }}
              aria-label="Tìm kiếm"
              onClick={() => setSearch((v) => !v)}
            >
              <Search />
            </button>
            <button
              ref={menuButtonRef}
              className={`burger${open ? " open" : ""}`}
              aria-label="Mở menu"
              aria-expanded={open}
              aria-controls="biomax-mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>

        <div className={`search-panel${search ? " open" : ""}`}>
          <div className="container-fluid">
            <form action="/san-pham-dich-vu/" method="get" role="search">
              <input
                ref={searchInputRef}
                name="q"
                type="text"
                aria-label="Tìm sản phẩm"
                placeholder={h.searchPlaceholder}
                autoComplete="off"
                onKeyDown={(e) => {
                  if (e.key === "Escape") setSearch(false);
                }}
              />
              <button type="submit" className="header-search" aria-label="Tìm">
                <Search />
              </button>
            </form>
          </div>
        </div>
      </header>

      {/* mobile drawer */}
      <div
        className={`mobile-nav-backdrop${open ? " open" : ""}`}
        onClick={() => setOpen(false)}
      />
      <aside
        ref={drawerRef}
        id="biomax-mobile-menu"
        className={`mobile-nav${open ? " open" : ""}`}
        role={open ? "dialog" : undefined}
        aria-label="Menu Biomax"
        aria-modal={open || undefined}
        aria-hidden={!open}
      >
        <button
          className="classic-menu-close"
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Đóng menu"
        >
          <Close width={22} height={22} />
        </button>
        <ul>
          {menu.map((m, i) => (
            <li key={m.label}>
              <div className="row">
                <a href={link(m.href)} onClick={() => setOpen(false)}>
                  {m.label}
                </a>
                {m.children.length > 0 && (
                  <button
                    aria-label="Mở menu con"
                    onClick={() => setSub(sub === i ? null : i)}
                  >
                    <ChevronDown
                      width={18}
                      height={18}
                      style={{
                        transform: sub === i ? "rotate(180deg)" : undefined,
                        transition: "transform .3s",
                      }}
                    />
                  </button>
                )}
              </div>
              {m.children.length > 0 && (
                <div className={`subs${sub === i ? " open" : ""}`}>
                  <ul>
                    {m.children.map((c) => (
                      <li key={c.label}>
                        <a href={link(c.href)} onClick={() => setOpen(false)}>
                          {c.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>
      </aside>
    </>
  );
}
