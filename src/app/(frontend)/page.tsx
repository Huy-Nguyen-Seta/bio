import About from "@/components/About";
import ClassicProductStories from "@/components/ClassicProductStories";
import Factories from "@/components/Factories";
import HeroBanner from "@/components/HeroBanner";
import Services from "@/components/Services";
import Shareholders from "@/components/Shareholders";
import Shell from "@/components/Shell";
import Sustain from "@/components/Sustain";
import Why from "@/components/Why";
import { getCatalog, getHome } from "@/lib/content";

export default async function Home() {
  const [home, products] = await Promise.all([getHome(), getCatalog()]);
  const needs = {
    ...home,
    services: home.services.map((item) => ({
      ...item,
      href: /bl90/i.test(item.tag) ? "#bl90" : "#ray-rep",
    })),
  };
  return (
    <Shell>
      <div className="biomax-classic-home">
        <HeroBanner slides={home.banner} />
        <About a={home.about} />
        <Services home={needs} />
        <ClassicProductStories home={home} products={products} />
        {home.shareholders.cards.length > 0 && <Shareholders home={home} />}
        {home.sustain.title && <Sustain home={home} />}
        {home.why.items.length > 0 && <Why home={home} />}
        {home.factories.length > 0 && <Factories home={home} />}
      </div>
    </Shell>
  );
}
