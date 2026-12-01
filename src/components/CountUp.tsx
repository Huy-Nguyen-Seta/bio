"use client";

import { useEffect, useRef, useState } from "react";

/** Đếm số tăng dần khi cuộn tới. Giữ nguyên định dạng "800.000", "05"… */
export default function CountUp({ value, duration = 2200 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [text, setText] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const target = parseInt(value.replace(/\./g, ""), 10);
    const pad = value.length > 1 && value.startsWith("0") ? value.length : 0;
    const dotted = value.includes(".");
    const fmt = (n: number) => {
      let s = String(Math.round(n));
      if (dotted) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
      if (pad) s = s.padStart(pad, "0");
      return s;
    };
    setText(fmt(0));
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - t0) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          setText(fmt(target * eased));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, duration]);

  return <span ref={ref}>{text}</span>;
}
