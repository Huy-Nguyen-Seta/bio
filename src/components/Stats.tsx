import Image from "next/image";
import type { getHome } from "@/lib/content";
import CountUp from "./CountUp";

type Stats = Awaited<ReturnType<typeof getHome>>["stats"];

export default function Stats({ stats }: { stats: Stats }) {
  return (
    <section className="home-2-section rel">
      <div className="container-fluid">
        <div className="home-2-list">
          {stats.map((s, i) => (
            <div key={s.label} className="home-2-item" data-reveal style={{ ["--d" as string]: `${i * 120}ms` }}>
              <div className="icon">{s.icon && <Image src={s.icon} alt="" fill sizes="100px" />}</div>
              <div className="caption">
                <div className="number">
                  <CountUp value={s.number} />
                  {s.plus && <span>+</span>}
                </div>
                <div className="title">{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
