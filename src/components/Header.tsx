"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { link } from "@/lib/data";
import type { getSite } from "@/lib/content";
import { ArrowUpRight, ChevronDown, Close, Search } from "./Icons";
import s from "./Header.module.css";

type HeaderData = Awaited<ReturnType<typeof getSite>>["header"];

export default function Header({ data }: { data: HeaderData }) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const toggle = useRef<HTMLButtonElement>(null);
  const drawer = useRef<HTMLElement>(null);
  const searchInput = useRef<HTMLInputElement>(null);
  const active = (href: string) => {
    const path = link(href).replace(/\/$/, "") || "/";
    return path === "/"
      ? pathname === "/"
      : pathname === path || pathname.startsWith(path + "/");
  };

  useEffect(() => {
    const scroll = () => setScrolled(window.scrollY > 20);
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);

  useEffect(() => {
    if (search) searchInput.current?.focus();
  }, [search]);

  useEffect(() => {
    if (!open) return;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    drawer.current?.querySelector<HTMLButtonElement>("button")?.focus();
    const keys = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key !== "Tab") return;
      const items = Array.from(
        drawer.current?.querySelectorAll<HTMLElement>(
          "a[href],button:not([disabled]),summary",
        ) ?? [],
      ).filter((el) => el.getClientRects().length);
      const first = items[0],
        last = items.at(-1);
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    const resize = () => {
      if (window.innerWidth >= 1100) setOpen(false);
    };
    document.addEventListener("keydown", keys);
    window.addEventListener("resize", resize);
    return () => {
      document.body.style.overflow = oldOverflow;
      document.removeEventListener("keydown", keys);
      window.removeEventListener("resize", resize);
      toggle.current?.focus();
    };
  }, [open]);

  return (
    <>
      <header className={`${s.header} ${scrolled ? s.scrolled : ""}`}>
        <div className={s.wrap}>
          <Link className={s.logo} href="/" aria-label="Biomax — Trang chủ">
            {data.logo && (
              <Image
                src={data.logo}
                alt="Biomax"
                width={432}
                height={144}
                sizes="(min-width: 1100px) 178px, 138px"
                preload
              />
            )}
          </Link>
          <nav className={s.nav} aria-label="Menu chính">
            <ul>
              {data.menu.map((item) => (
                <li key={item.label}>
                  <a
                    href={link(item.href)}
                    aria-current={active(item.href) ? "page" : undefined}
                  >
                    {item.label}
                    {item.children.length > 0 && (
                      <ChevronDown width={13} height={13} />
                    )}
                  </a>
                  {item.children.length > 0 && (
                    <ul className={s.submenu}>
                      {item.children.map((child) => (
                        <li key={child.label}>
                          <a href={link(child.href)}>{child.label}</a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <div className={s.tools}>
            <button
              className={s.iconButton}
              type="button"
              onClick={() => setSearch((v) => !v)}
              aria-label={search ? "Đóng tìm kiếm" : "Tìm kiếm"}
              aria-expanded={search}
              aria-controls="biomax-search"
            >
              {search ? (
                <Close width={20} height={20} />
              ) : (
                <Search width={20} height={20} />
              )}
            </button>
            <Link className={s.consult} href="/#tu-van">
              Tư vấn miễn phí
              <ArrowUpRight width={17} height={17} />
            </Link>
            <button
              ref={toggle}
              className={`${s.iconButton} ${s.menuButton}`}
              type="button"
              onClick={() => {
                setOpen(true);
                setSearch(false);
              }}
              aria-label="Mở menu"
              aria-expanded={open}
              aria-controls="biomax-menu"
            >
              <span />
              <span />
            </button>
          </div>
        </div>
        {search && (
          <div id="biomax-search" className={s.search}>
            <form action="/san-pham-dich-vu/" role="search">
              <Search width={22} height={22} />
              <input
                ref={searchInput}
                name="q"
                aria-label="Tìm sản phẩm"
                placeholder={data.searchPlaceholder || "Tìm BL90, Rầy Rệp…"}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setSearch(false);
                }}
              />
              <button type="submit">Tìm sản phẩm →</button>
            </form>
          </div>
        )}
      </header>
      {open && (
        <>
          <div
            className={s.backdrop}
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <aside
            ref={drawer}
            id="biomax-menu"
            className={s.drawer}
            role="dialog"
            aria-modal="true"
            aria-label="Menu Biomax"
          >
            <div className={s.drawerHead}>
              <span>Khám phá Biomax</span>
              <button
                type="button"
                className={s.iconButton}
                onClick={() => setOpen(false)}
                aria-label="Đóng menu"
              >
                <Close width={22} height={22} />
              </button>
            </div>
            <nav aria-label="Menu trên điện thoại">
              {data.menu.map((item) => (
                <div className={s.drawerItem} key={item.label}>
                  <a
                    href={link(item.href)}
                    onClick={() => setOpen(false)}
                    aria-current={active(item.href) ? "page" : undefined}
                  >
                    {item.label}
                    <ArrowUpRight width={18} height={18} />
                  </a>
                  {item.children.length > 0 && (
                    <details>
                      <summary>Xem danh mục con</summary>
                      {item.children.map((child) => (
                        <a
                          key={child.label}
                          href={link(child.href)}
                          onClick={() => setOpen(false)}
                        >
                          {child.label}
                        </a>
                      ))}
                    </details>
                  )}
                </div>
              ))}
            </nav>
            <Link
              className={s.drawerConsult}
              href="/#tu-van"
              onClick={() => setOpen(false)}
            >
              Cùng trao đổi về vườn cây của bà con
              <ArrowUpRight width={20} height={20} />
            </Link>
          </aside>
        </>
      )}
    </>
  );
}
