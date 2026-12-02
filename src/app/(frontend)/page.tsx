import BiomaxHome from "@/components/BiomaxHome";
import Shell from "@/components/Shell";
import { getCatalog, getHome, getSite } from "@/lib/content";

export default async function Home() {
  const [home, products, site] = await Promise.all([getHome(), getCatalog(), getSite()]);
  return (
    <Shell>
      <BiomaxHome home={home} products={products} contact={site.cta} />
    </Shell>
  );
}
