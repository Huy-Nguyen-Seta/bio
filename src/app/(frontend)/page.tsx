import About from "@/components/About";
import Factories from "@/components/Factories";
import HeroBanner from "@/components/HeroBanner";
import { FieldNews, LatestNews } from "@/components/News";
import Products from "@/components/Products";
import Services from "@/components/Services";
import Shareholders from "@/components/Shareholders";
import Shell from "@/components/Shell";
import Stats from "@/components/Stats";
import Sustain from "@/components/Sustain";
import Why from "@/components/Why";
import { getHome } from "@/lib/content";

export default async function Home() {
  const home = await getHome();
  return (
    <Shell>
      <HeroBanner slides={home.banner} />
      <About a={home.about} />
      <Stats stats={home.stats} />
      <Services home={home} />
      <Products home={home} />
      <FieldNews home={home} />
      <LatestNews home={home} />
      <Shareholders home={home} />
      <Sustain home={home} />
      <Why home={home} />
      <Factories home={home} />
    </Shell>
  );
}
