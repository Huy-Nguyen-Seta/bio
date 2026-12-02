import Image from "next/image";
import type { CatalogProduct, getHome } from "@/lib/content";
import { ArrowRight } from "./Icons";

type Home = Awaited<ReturnType<typeof getHome>>;

export default function ClassicProductStories({
  home,
  products,
}: {
  home: Home;
  products: CatalogProduct[];
}) {
  const stories = [
    {
      id: "bl90",
      product: products.find((p) => p.slug === "phan-bon-bl90-biomax"),
      eyebrow: "Dinh dưỡng kết hợp chăm đất",
      title: "Phân bón BL90 bổ sung Bacillus spp.",
      description:
        home.field.big && /bl90/i.test(home.field.big.title)
          ? home.field.big.desc
          : "Bổ sung dinh dưỡng, axit humic 3% và Bacillus spp. để chăm sóc cây theo nhu cầu.",
      points: [
        "NPK 9–9–9 và axit humic 3%",
        "Góp phần cải tạo đất, tăng độ tơi xốp",
        "Cân bằng hệ vi sinh có lợi, tạo môi trường thuận lợi cho rễ",
      ],
      table: "Xem bảng thành phần dinh dưỡng",
    },
    {
      id: "ray-rep",
      product: products.find((p) => p.slug === "vua-diet-ray-rep-biomax"),
      eyebrow: "Phòng trừ theo hướng dẫn trên nhãn",
      title: "Vua Diệt Rầy Rệp Biomax",
      description:
        home.field.list.find((n) => /rầy rệp/i.test(n.title))?.desc ||
        "Tìm hiểu đặc tính nội hấp, thấm sâu và hướng dẫn trừ rầy nâu trên lúa theo nhãn sản phẩm.",
      points: [
        "Thiamethoxam 350 g/L • Quy cách 450 ml",
        "Đặc tính nội hấp, thấm sâu theo thông tin nhãn",
        "Nhận diện đúng dịch hại, đối chiếu hướng dẫn trước khi dùng",
      ],
      table: "Xem hoạt chất và quy cách",
    },
  ];
  return (
    <>
      {stories.map(
        ({ product, ...story }, index) =>
          product && (
            <section
              id={story.id}
              key={story.id}
              className={`classic-product-story section-large rel${index ? " is-reverse" : ""}`}
              aria-labelledby={`${story.id}-title`}
            >
              <div className="container-fluid">
                <div className="classic-story-grid">
                  <div
                    className="classic-story-gallery"
                    data-reveal={index ? "right" : "left"}
                  >
                    <div className="classic-bottle">
                      {product.image && (
                        <Image
                          src={product.image}
                          alt={product.alt}
                          fill
                          sizes="(min-width:1200px) 38vw, 90vw"
                        />
                      )}
                    </div>
                    <span className="classic-image-note">
                      Hình minh họa bao bì sản phẩm
                    </span>
                    <div className="classic-product-name">
                      <span>BIOMAX</span>
                      <strong>{product.line2}</strong>
                    </div>
                  </div>
                  <div
                    className="classic-story-copy"
                    data-reveal={index ? "left" : "right"}
                  >
                    <p className="eyebrow">{story.eyebrow}</p>
                    <h2 id={`${story.id}-title`} className="site-title">
                      {story.title}
                    </h2>
                    <p className="site-desc">
                      {story.description
                        .replace(/Bấm để xem[\s\S]*$/, "")
                        .trim()}
                    </p>
                    <ul className="classic-product-points">
                      {story.points.map((point) => (
                        <li key={point}>
                          <span aria-hidden="true">✓</span>
                          {point}
                        </li>
                      ))}
                    </ul>
                    {product.rows.length > 0 && (
                      <details className="classic-composition">
                        <summary>{story.table}</summary>
                        <dl>
                          {product.rows.map((row, i) => (
                            <div key={i}>
                              <dt dangerouslySetInnerHTML={{ __html: row.k }} />
                              <dd dangerouslySetInnerHTML={{ __html: row.v }} />
                            </div>
                          ))}
                        </dl>
                      </details>
                    )}
                    <div className="classic-product-actions">
                      <a className="btn-solid" href={product.href}>
                        Xem sản phẩm & cách dùng
                        <ArrowRight width={19} height={19} />
                      </a>
                      <a className="classic-consult-link" href="#tu-van">
                        Tư vấn miễn phí →
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          ),
      )}
    </>
  );
}
