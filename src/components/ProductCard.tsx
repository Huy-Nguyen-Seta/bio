import Image from "next/image";
import { link } from "@/lib/data";

import type { CardProduct } from "@/lib/content";

export default function ProductCard({ p, delay = 0, reveal = true }: { p: CardProduct; delay?: number; reveal?: boolean }) {
  const href = link(p.href);
  return (
    <div className="product-item" {...(reveal ? { "data-reveal": true } : {})} style={{ ["--d" as string]: `${delay}ms` }}>
      <div className="product-image">
        <a href={href}>
          {p.image && <Image src={p.image} alt={p.alt ?? ""} fill sizes="(min-width:1200px) 18vw, 45vw" />}
        </a>
      </div>
      <div className="caption">
        <h3 className="product-title">
          <a href={href}>
            {p.line1}
            <br />
            {p.line2}
          </a>
        </h3>
        <div className="button" />
      </div>
      <div className="caption-hover">
        <div>
          <h3 className="product-title">
            <a href={href}>
              {p.line1}
              <br />
              {p.line2}
            </a>
          </h3>
          <table>
            <tbody>
              {p.rows.map((r, j) => (
                <tr key={j}>
                  <td dangerouslySetInnerHTML={{ __html: r.k }} />
                  <td dangerouslySetInnerHTML={{ __html: r.v }} />
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <a className="btn-solid is-yellow" href={href}>
          Tìm hiểu thêm
        </a>
      </div>
    </div>
  );
}
