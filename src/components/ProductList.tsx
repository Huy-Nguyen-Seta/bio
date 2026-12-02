"use client";

import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import type { CatalogProduct, Cat } from "@/lib/content";
import ProductCard from "./ProductCard";
import { ChevronLeft, ChevronRight, Search } from "./Icons";

const SORTS = [
  { v: "popularity", l: "Phổ biến nhất" },
  { v: "rating", l: "Đánh giá cao nhất" },
  { v: "date", l: "Mới nhất" },
  { v: "title_asc", l: "Từ A đến Z" },
  { v: "title_desc", l: "Từ Z đến A" },
];
const name = (p: CatalogProduct) => `${p.line1} ${p.line2}`.trim();

type Texts = { heading: string; searchPlaceholder: string; categoriesTitle: string; brandsTitle: string };

export default function ProductList({ products, tree, brands, texts, initialCat }: { products: CatalogProduct[]; tree: Cat[]; brands: { id: string; label: string }[]; texts: Texts; initialCat: string | null }) {
  const cat = initialCat;
  const [qPick, setQ0] = useState<string | null>(null);
  const [per, setPer0] = useState(12);
  const [sort, setSort0] = useState("date");
  const [page, setPage] = useState(1);
  const [brandPick, setBrandPick] = useState<string[] | null>(null);

  // link từ trang chủ: /san-pham-dich-vu/?_product_brand=...
  const search = useSyncExternalStore(
    () => () => {},
    () => window.location.search,
    () => "",
  );
  const fromUrl = useMemo(() => {
    const b = new URLSearchParams(search).get("_product_brand");
    return b && brands.some((x) => x.id === b) ? [b] : [];
  }, [search, brands]);
  const brandSel = brandPick ?? fromUrl;
  const q = qPick ?? new URLSearchParams(search).get("q") ?? "";

  // đổi bộ lọc thì quay về trang 1
  const setQ = (v: string) => (setQ0(v), setPage(1));
  const setPer = (v: number) => (setPer0(v), setPage(1));
  const setSort = (v: string) => (setSort0(v), setPage(1));
  const setBrandSel = (f: (s: string[]) => string[]) => (setBrandPick(f(brandSel)), setPage(1));

  const base = useMemo(() => (cat ? products.filter((p) => p.cats.includes(cat)) : products.filter((p) => p.main)), [cat, products]);

  const brandCount = useMemo(() => {
    const m: Record<string, number> = {};
    base.forEach((p) => (m[p.brand] = (m[p.brand] ?? 0) + 1));
    return m;
  }, [base]);

  const list = useMemo(() => {
    const kw = q.trim().toLowerCase();
    let out = base.filter((p) => (!kw || name(p).toLowerCase().includes(kw)) && (!brandSel.length || brandSel.includes(p.brand)));
    if (sort === "title_asc") out = [...out].sort((a, b) => name(a).localeCompare(name(b), "vi"));
    if (sort === "title_desc") out = [...out].sort((a, b) => name(b).localeCompare(name(a), "vi"));
    return out;
  }, [base, q, brandSel, sort]);

  const pages = Math.max(1, Math.ceil(list.length / per));
  const cur = Math.min(page, pages);
  const shown = list.slice((cur - 1) * per, cur * per);

  const go = (n: number) => {
    setPage(n);
    document.getElementById("product-top")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const pageNums = useMemo(() => {
    const out: (number | "…")[] = [];
    for (let i = 1; i <= pages; i++) if (i === 1 || i === pages || Math.abs(i - cur) <= 1) out.push(i);
    return out.reduce<(number | "…")[]>((acc, n, i) => {
      if (i && typeof n === "number" && typeof out[i - 1] === "number" && n - (out[i - 1] as number) > 1) acc.push("…");
      acc.push(n);
      return acc;
    }, []);
  }, [pages, cur]);

  return (
    <section className="product-list-section section-large rel" id="product-top">
      <div className="container">
        <div className="block-product-head">
          <h1 className="sr-only">{texts.heading}</h1>
          <h2 className="heading-4" data-reveal>
            {texts.heading}
          </h2>
          <div className="box-product-filter">
            <label className="search-box">
              <input type="text" value={q} onChange={(e) => setQ(e.target.value)} placeholder={texts.searchPlaceholder} aria-label="Tìm sản phẩm" />
              <Search />
            </label>
            <div className="form-group">
              <label htmlFor="ppp">Hiển thị</label>
              <select id="ppp" value={per} onChange={(e) => setPer(+e.target.value)}>
                {[12, 24, 36].map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="sort">Sắp xếp</label>
              <select id="sort" value={sort} onChange={(e) => setSort(e.target.value)}>
                {SORTS.map((s) => (
                  <option key={s.v} value={s.v}>
                    {s.l}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="product-body">
          <aside className="box-product-sticky">
            <div className="widget">
              <div className="widget-title">{texts.categoriesTitle}</div>
              <ul className="widget-content cat-tree">
                {tree.map((c) => (
                  <li key={c.id}>
                    <a href={`/san-pham-dich-vu/${c.path}/`} className={cat === c.id ? "on" : ""}>
                      {c.label}
                    </a>
                    {c.children.length > 0 && (
                      <ul>
                        {c.children.map((k) => (
                          <li key={k.id}>
                            <a href={`/san-pham-dich-vu/${k.path}/`} className={cat === k.id ? "on" : ""}>
                              {k.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
              {cat && (
                <Link href="/san-pham-dich-vu/" className="clear-cat">
                  ← Xem tất cả sản phẩm
                </Link>
              )}
            </div>
            <div className="widget">
              <div className="widget-title">{texts.brandsTitle}</div>
              <div className="widget-content facet">
                {brands.filter((b) => (brandCount[b.id] ?? 0) > 0).map((b) => {
                  const on = brandSel.includes(b.id);
                  return (
                    <button key={b.id} type="button" className={`facet-check${on ? " checked" : ""}`} onClick={() => setBrandSel((s) => (on ? s.filter((x) => x !== b.id) : [...s, b.id]))}>
                      <i aria-hidden />
                      <span>{b.label}</span>
                      <em>({brandCount[b.id] ?? 0})</em>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          <div className="product-results">
            {shown.length === 0 ? (
              <p className="no-results">Không tìm thấy sản phẩm phù hợp.</p>
            ) : (
              <div className="product-grid" key={`${cat}-${cur}-${sort}-${per}-${q}-${brandSel.join()}`}>
                {shown.map((p, i) => (
                  <ProductCard key={p.slug} reveal={false} delay={(i % 3) * 70} p={p} />
                ))}
              </div>
            )}
            {pages > 1 && (
              <nav className="pagination" aria-label="Phân trang">
                <button disabled={cur === 1} onClick={() => go(cur - 1)} aria-label="Trang trước">
                  <ChevronLeft width={16} height={16} />
                </button>
                {pageNums.map((n, i) =>
                  n === "…" ? (
                    <span key={`d${i}`}>…</span>
                  ) : (
                    <button key={n} className={n === cur ? "active" : ""} onClick={() => go(n)}>
                      {n}
                    </button>
                  ),
                )}
                <button disabled={cur === pages} onClick={() => go(cur + 1)} aria-label="Trang sau">
                  <ChevronRight width={16} height={16} />
                </button>
              </nav>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
