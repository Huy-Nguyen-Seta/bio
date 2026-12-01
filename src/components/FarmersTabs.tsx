"use client";

import { useState } from "react";
import FieldColumns, { type FieldItem } from "./FieldColumns";

type Tab = { id: string; label: string; big: FieldItem | null; items: FieldItem[] };

export default function FarmersTabs({ tabs, initial = 0 }: { tabs: Tab[]; initial?: number }) {
  const [cur, setCur] = useState(initial);
  const t = tabs[cur];
  if (!t) return null;
  return (
    <div className="main-tabslet">
      <ul className="tabslet-tabs" role="tablist">
        {tabs.map((x, i) => (
          <li key={x.id} className={i === cur ? "active" : ""}>
            <a
              href={`#${x.id}`}
              role="tab"
              aria-selected={i === cur}
              onClick={(e) => {
                e.preventDefault();
                setCur(i);
              }}
            >
              {x.label}
            </a>
          </li>
        ))}
      </ul>
      <div className="tabslet-content" key={t.id}>
        {t.big || t.items.length ? <FieldColumns big={t.big} items={t.items} /> : <p className="no-results">Chưa có bài viết.</p>}
      </div>
    </div>
  );
}
