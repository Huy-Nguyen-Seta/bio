import type { Metadata } from "next";
import About from "@/components/About";
import ClassicProductStories from "@/components/ClassicProductStories";
import Factories from "@/components/Factories";
import HeroBanner from "@/components/HeroBanner";
import Services from "@/components/Services";
import Shareholders from "@/components/Shareholders";
import Shell from "@/components/Shell";
import Sustain from "@/components/Sustain";
import Why from "@/components/Why";
import { getCatalog, getHome, getSite } from "@/lib/content";

import { SITE_URL, absoluteSiteUrl } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getSite();
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: SITE_URL + "/" },
    openGraph: {
      type: "website", locale: "vi_VN", siteName: "Biomax",
      url: SITE_URL + "/", title: seo.title, description: seo.description,
      images: seo.ogImage ? [{ url: absoluteSiteUrl(seo.ogImage), alt: "Biomax — phân bón BL90 và Vua Diệt Rầy Rệp" }] : undefined,
    },
    twitter: { card: "summary_large_image", title: seo.title, description: seo.description, images: seo.ogImage ? [absoluteSiteUrl(seo.ogImage)] : undefined },
  };
}

export default async function Home() {
  const [home, products, site] = await Promise.all([getHome(), getCatalog(), getSite()]);
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": SITE_URL + "/#organization", name: "Biomax", legalName: "Công ty TNHH Phân bón Biomax", url: SITE_URL + "/", taxID: "0111716127", logo: site.header.logo ? absoluteSiteUrl(site.header.logo) : undefined, telephone: "+84365164301", email: "biomaxvn1@gmail.com", sameAs: ["https://www.facebook.com/biomax14"] },
      { "@type": "WebSite", "@id": SITE_URL + "/#website", name: "Biomax", alternateName: "Công ty TNHH Phân bón Biomax", url: SITE_URL + "/", inLanguage: "vi-VN", publisher: { "@id": SITE_URL + "/#organization" } },
      { "@type": "WebPage", "@id": SITE_URL + "/#webpage", url: SITE_URL + "/", name: site.seo.title, description: site.seo.description, inLanguage: "vi-VN", isPartOf: { "@id": SITE_URL + "/#website" }, about: { "@id": SITE_URL + "/#organization" } },
    ],
  };
  const needs = {
    ...home,
    services: home.services.map((item) => ({
      ...item,
      href: /bl90/i.test(item.tag) ? "#bl90" : "#ray-rep",
    })),
  };
  return (
    <Shell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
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
