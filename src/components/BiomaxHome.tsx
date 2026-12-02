import Image from "next/image";
import type { CatalogProduct, getHome, getSite } from "@/lib/content";
import { link } from "@/lib/data";
import s from "./BiomaxHome.module.css";

type Home = Awaited<ReturnType<typeof getHome>>;
type Contact = Awaited<ReturnType<typeof getSite>>["cta"];
const facebook = "https://www.facebook.com/biomax14";

function Button({
  href,
  children,
  secondary = false,
}: {
  href: string;
  children: React.ReactNode;
  secondary?: boolean;
}) {
  return (
    <a
      className={`${s.button} ${secondary ? s.secondary : ""}`}
      href={link(href)}
    >
      {children}
      <span aria-hidden="true">↗</span>
    </a>
  );
}

function ProductSection({
  product,
  kind,
  summary,
}: {
  product: CatalogProduct;
  kind: "bl90" | "ray-rep";
  summary?: string;
}) {
  const isBl90 = kind === "bl90";
  const benefits = isBl90
    ? [
        "Bổ sung Bacillus spp. và axit humic 3%",
        "Góp phần cải tạo đất, tăng độ tơi xốp",
        "Tạo môi trường thuận lợi cho bộ rễ phát triển",
      ]
    : [
        "Thiamethoxam 350 g/L, quy cách 450 ml",
        "Đặc tính nội hấp, thấm sâu theo thông tin nhãn",
        "Trừ rầy nâu trên lúa theo hướng dẫn sử dụng",
      ];
  return (
    <section
      id={kind}
      className={`${s.section} ${isBl90 ? s.soft : ""}`}
      aria-labelledby={`${kind}-title`}
    >
      <div className={`${s.wrap} ${s.product} ${!isBl90 ? s.reverse : ""}`}>
        <div className={s.bottle}>
          {product.image && (
            <Image
              src={product.image}
              alt={product.alt || product.line2}
              fill
              sizes="(min-width: 900px) 400px, 85vw"
            />
          )}
          <span className={s.imageNote}>Hình minh họa bao bì sản phẩm</span>
        </div>
        <div className={s.productCopy}>
          <p className={s.eyebrow}>
            {isBl90 ? "01 / Dinh dưỡng & chăm đất" : "02 / Phòng trừ theo nhãn"}
          </p>
          <h2 id={`${kind}-title`}>
            {isBl90
              ? "BL90 — Dinh dưỡng kết hợp chăm đất"
              : "Rầy Rệp — Hiểu đặc tính, dùng đúng đối tượng"}
          </h2>
          <p className={s.lead}>
            {summary?.replace(/Bấm để xem[\s\S]*$/, "").trim() ||
              (isBl90
                ? "Bắt đầu từ dinh dưỡng và môi trường đất để chăm sóc cây trồng theo từng giai đoạn."
                : "Nhận diện đúng dịch hại, đối chiếu cây trồng và hướng dẫn trên nhãn trước khi sử dụng.")}
          </p>
          <ul className={s.benefits}>
            {benefits.map((text) => (
              <li key={text}>
                <span aria-hidden="true">✓</span>
                {text}
              </li>
            ))}
          </ul>
          {product.rows.length > 0 && (
            <details className={s.composition}>
              <summary>
                {isBl90
                  ? "Xem bảng thành phần dinh dưỡng"
                  : "Xem hoạt chất và quy cách"}
              </summary>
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
          <div className={s.actions}>
            <Button href={product.href}>Xem sản phẩm & cách dùng</Button>
            <a className={s.textLink} href="#tu-van">
              Hỏi Biomax về sản phẩm →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function BiomaxHome({
  home,
  products,
  contact,
}: {
  home: Home;
  products: CatalogProduct[];
  contact: Contact;
}) {
  const bl90 = products.find((p) => p.slug === "phan-bon-bl90-biomax");
  const ray = products.find((p) => p.slug === "vua-diet-ray-rep-biomax");
  const hero = home.banner.find((b) => b.image);
  const phone = contact.phone || "0365164301";
  const phoneLabel =
    phone.replace(/\D/g, "") === "0365164301" ? "0365 164 301" : phone;
  const questions = home.why.items.filter((q) => q.title && q.desc);
  return (
    <div className={s.home}>
      <section
        id="biomax-intro"
        className={s.hero}
        aria-labelledby="biomax-title"
      >
        {hero?.image && (
          <div className={s.heroImage}>
            <Image
              src={hero.image}
              alt={hero.alt}
              width={1944}
              height={810}
              sizes="100vw"
              preload
            />
          </div>
        )}
        <div className={`${s.wrap} ${s.heroIntro}`}>
          <div>
            <p className={s.eyebrow}>
              Biomax • Cùng nhà nông chăm sóc cây trồng
            </p>
            <h1 id="biomax-title">
              Chọn đúng sản phẩm.
              <br />
              Bắt đầu từ nhu cầu của vườn.
            </h1>
            <p>
              BL90 cho dinh dưỡng và chăm đất. Rầy Rệp cho nhu cầu phòng trừ
              theo nhãn. Cùng Biomax tìm hiểu trước khi lựa chọn.
            </p>
          </div>
          <div className={s.heroActions}>
            <Button href="#nhu-cau">Tìm sản phẩm phù hợp</Button>
            <Button href="#tu-van" secondary>
              Tư vấn miễn phí
            </Button>
          </div>
        </div>
      </section>

      {(bl90 || ray) && (
        <section
          id="nhu-cau"
          className={s.section}
          aria-labelledby="needs-title"
        >
          <div className={s.wrap}>
            <div className={s.sectionHeading}>
              <p className={s.eyebrow}>Bước đầu tiên / Xác định nhu cầu</p>
              <h2 id="needs-title">Vườn của bà con đang cần gì?</h2>
              <p>
                Hai dòng sản phẩm có vai trò khác nhau. Chọn nhu cầu để xem
                thông tin phù hợp.
              </p>
            </div>
            <div className={s.needGrid}>
              {bl90 && (
                <a className={s.need} href="#bl90">
                  <span className={s.needNumber}>01</span>
                  <div>
                    <h3>Bổ sung dinh dưỡng, chăm đất và bộ rễ</h3>
                    <p>Tìm hiểu BL90, Bacillus spp. và axit humic.</p>
                    <strong>Khám phá BL90 →</strong>
                  </div>
                </a>
              )}
              {ray && (
                <a className={s.need} href="#ray-rep">
                  <span className={s.needNumber}>02</span>
                  <div>
                    <h3>Tìm hiểu giải pháp phòng trừ rầy rệp</h3>
                    <p>Đối chiếu dịch hại, cây trồng và hướng dẫn sử dụng.</p>
                    <strong>Tìm hiểu Rầy Rệp →</strong>
                  </div>
                </a>
              )}
            </div>
          </div>
        </section>
      )}

      {bl90 && (
        <ProductSection
          product={bl90}
          kind="bl90"
          summary={home.field.big?.desc}
        />
      )}
      {ray && (
        <ProductSection
          product={ray}
          kind="ray-rep"
          summary={home.field.list.find((n) => /Rầy Rệp/i.test(n.title))?.desc}
        />
      )}

      {(bl90 || ray) && (
        <section
          id="cay-trong"
          className={`${s.section} ${s.soft}`}
          aria-labelledby="crops-title"
        >
          <div className={s.wrap}>
            <div className={s.sectionHeading}>
              <p className={s.eyebrow}>
                Chọn theo cây trồng / Dùng theo hướng dẫn
              </p>
              <h2 id="crops-title">Phù hợp với vườn cây nào?</h2>
              <p>
                Đối chiếu từng sản phẩm với loại cây và nhu cầu chăm sóc của bà
                con.
              </p>
            </div>
            <div className={s.crops}>
              {bl90 && (
                <div className={s.cropMain}>
                  <h3>BL90 — Bổ sung dinh dưỡng</h3>
                  <div className={s.cropGroups}>
                    {["Rau màu", "Cây ăn quả", "Cây công nghiệp"].map((x) => (
                      <span key={x}>{x}</span>
                    ))}
                  </div>
                  <p>
                    Sầu riêng, cà phê, hồ tiêu, điều… Đối chiếu giai đoạn sinh
                    trưởng, liều lượng và cách dùng trên nhãn BL90.
                  </p>
                  <a className={s.textLink} href={bl90.href}>
                    Xem hướng dẫn BL90 →
                  </a>
                </div>
              )}
              {ray && (
                <div className={s.cropAside}>
                  <h3>Rầy Rệp — Phòng trừ theo nhãn</h3>
                  <p className={s.cropFocus}>Trừ rầy nâu trên lúa</p>
                  <p>
                    Xác định đúng đối tượng và thời điểm xử lý. Tra cứu hướng
                    dẫn của sản phẩm trước khi dùng.
                  </p>
                  <a className={s.textLink} href={ray.href}>
                    Xem hướng dẫn Rầy Rệp →
                  </a>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {home.shareholders.cards.length > 0 && (
        <section
          id="nhan-san-pham"
          className={s.section}
          aria-labelledby="labels-title"
        >
          <div className={s.wrap}>
            <div className={s.sectionHeading}>
              <p className={s.eyebrow}>Thông tin để đối chiếu</p>
              <h2 id="labels-title">Xem nhãn trước khi lựa chọn</h2>
              <p>
                Phóng lớn ảnh để kiểm tra tên sản phẩm, thành phần và quy cách.
                Hướng dẫn sử dụng chi tiết nằm tại từng trang sản phẩm.
              </p>
            </div>
            <div className={s.labelGrid}>
              {home.shareholders.cards.map((card) => (
                <a
                  className={s.labelCard}
                  key={card.title}
                  href={link(card.href)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div>
                    {card.image && (
                      <Image
                        src={card.image}
                        alt={card.title}
                        fill
                        sizes="(min-width: 900px) 360px, 90vw"
                      />
                    )}
                  </div>
                  <h3>
                    {card.title}
                    <span aria-hidden="true">↗</span>
                  </h3>
                  <span className={s.newTab}>Mở ảnh lớn trong tab mới</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {home.sustain.desc && (
        <section
          className={`${s.section} ${s.company}`}
          id="ve-biomax"
          aria-labelledby="company-title"
        >
          <div className={`${s.wrap} ${s.companyGrid}`}>
            {home.about.imgMain && (
              <div className={s.companyPhoto}>
                <Image
                  src={home.sustain.bg || home.about.imgMain}
                  alt="Ảnh minh họa chăm sóc cây trồng và đất"
                  fill
                  sizes="(min-width: 900px) 42vw, 100vw"
                />
                <div className={s.photoCaption}>
                  <span>TỪ ĐẤT VÀ BỘ RỄ</span>
                  <strong>Chăm cây bắt đầu từ sự thấu hiểu.</strong>
                </div>
              </div>
            )}
            <div>
              <p className={s.eyebrow}>Tinh thần Biomax / Cùng nhà nông</p>
              <h2 id="company-title">{home.sustain.title}</h2>
              <p className={s.lead}>{home.sustain.desc}</p>
              <ul className={s.companySteps}>
                {home.sustain.items.map((item, i) => (
                  <li key={item.title}>
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    {item.title}
                  </li>
                ))}
              </ul>
              <a className={s.textLink} href="#tu-van">
                Bắt đầu trao đổi cùng Biomax →
              </a>
            </div>
          </div>
        </section>
      )}

      {questions.length > 0 && (
        <section className={s.section} aria-labelledby="faq-title">
          <div className={`${s.wrap} ${s.faqGrid}`}>
            <div>
              <p className={s.eyebrow}>Giải đáp trước khi sử dụng</p>
              <h2 id="faq-title">Bà con thường hỏi</h2>
              <p>
                Thông tin ngắn gọn để phân biệt sản phẩm và chuẩn bị trước khi
                trao đổi.
              </p>
            </div>
            <div className={s.faq}>
              {questions.map((q, i) => (
                <details key={q.title} open={i === 0}>
                  <summary>
                    {q.title}
                    <span aria-hidden="true">+</span>
                  </summary>
                  <p>{q.desc}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      <section
        id="tu-van"
        className={`${s.section} ${s.consult}`}
        aria-labelledby="consult-title"
      >
        <div className={`${s.wrap} ${s.consultGrid}`}>
          <div>
            <p className={s.eyebrow}>Tư vấn miễn phí / Trao đổi trực tiếp</p>
            <h2 id="consult-title">
              Cho Biomax biết
              <br />
              vườn của bà con đang cần gì.
            </h2>
            <p>
              Gửi thông tin qua Facebook hoặc gọi điện để cùng tìm hiểu sản phẩm
              và cách sử dụng theo nhãn.
            </p>
            <ol className={s.consultSteps}>
              <li>Loại cây và giai đoạn sinh trưởng</li>
              <li>Ảnh rõ cây, bộ lá hoặc tình trạng đang gặp</li>
              <li>Sản phẩm bà con đang quan tâm</li>
            </ol>
          </div>
          <div className={s.contactCard}>
            <span>Liên hệ Biomax</span>
            <a className={s.phone} href={`tel:${phone.replace(/[^\d+]/g, "")}`}>
              {phoneLabel}
            </a>
            <Button href={facebook}>Nhắn Facebook Biomax</Button>
            <Button href={`tel:${phone.replace(/[^\d+]/g, "")}`} secondary>
              Gọi để trao đổi
            </Button>
            {contact.email && (
              <a className={s.email} href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
            )}
            <p>Facebook: biomax14</p>
          </div>
        </div>
      </section>
    </div>
  );
}
