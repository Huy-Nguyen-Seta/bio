import type { getHome } from "@/lib/content";
import ProductCard from "./ProductCard";

type Home = Awaited<ReturnType<typeof getHome>>;

export default function Products({ home }: { home: Home }) {
  return (
    <section className="home-5-section section-large rel">
      <div className="container-fluid">
        <div className="home-5-head" data-reveal>
          <p className="eyebrow">{home.productsEyebrow}</p>
          <h2 className="site-title" style={{ color: "var(--c-ink)", marginTop: "0.4rem" }}>
            {home.productsTitle}
          </h2>
        </div>
        <div className="home-5-list">
          {home.products.map((p, i) => (
            <ProductCard key={p.href} p={p} delay={(i % 5) * 90} />
          ))}
        </div>
      </div>
    </section>
  );
}
