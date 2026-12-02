import Image from "next/image";
import type { NewsItem } from "@/lib/content";
import { link } from "@/lib/data";

export type FieldItem = NewsItem;

/** Bố cục 3 cột: danh sách có ảnh | bài lớn | danh sách chữ cuộn được (dùng ở trang chủ và trang Đồng hành cùng nhà nông). */
export default function FieldColumns({ big, items }: { big: FieldItem | null; items: FieldItem[] }) {
  const withImg = items.filter((n) => n.image);
  const left = withImg.slice(0, 4);
  const right = items.filter((n) => !left.includes(n));
  return (
    <div className={`home-6-wrap${right.length ? "" : " two-col"}`}>
      {big && (
        <article className="news-item item-hover is-big col-big">
          <a href={link(big.href)} className="image">
            {big.image && <Image src={big.image} alt={big.title} fill sizes={right.length ? "(min-width:1200px) 46vw, 100vw" : "(min-width:1200px) 58vw, 100vw"} />}
          </a>
          <div className="caption">
            <h3 className="title">
              <a href={link(big.href)}>{big.title}</a>
            </h3>
            {big.desc && <p className="desc">{big.desc}</p>}
          </div>
        </article>
      )}
      <div className="col-left">
        {left.map((n) => (
          <article key={n.href + n.date} className="news-item item-hover is-horizontal">
            <a href={link(n.href)} className="image">
              <Image src={n.image!} alt={n.title} fill sizes="160px" />
            </a>
            <div className="caption">
              <span className="date">{n.date}</span>
              <h3 className="title">
                <a href={link(n.href)}>{n.title}</a>
              </h3>
            </div>
          </article>
        ))}
      </div>
      {right.length > 0 && (
        <div className="col-right list-right">
          {right.map((n) => (
            <article key={n.href + n.date} className="news-item">
              <span className="date">{n.date}</span>
              <h3 className="title">
                <a href={link(n.href)}>{n.title}</a>
              </h3>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
