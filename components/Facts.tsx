"use client";
import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";

function Count({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.6, ease: "easeOut", onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{v.toLocaleString("ru-RU")}{suffix}</span>;
}

const facts = [
  { n: 2011, label: "год, когда мы провели первую группу" },
  { n: 1240, label: "человек прошли с нами маршруты" },
  { n: 8, label: "человек максимум в одной группе" },
  { n: 7134, label: "метра — высота наших самых больших экспедиций", suffix: "" },
];

export default function Facts() {
  return (
    <section className="border-y border-line bg-rock/50" aria-label="Коротко о нас">
      <div className="container-x grid grid-cols-2 gap-y-8 py-12 lg:grid-cols-4">
        {facts.map((f) => (
          <div key={f.label} className="pr-6">
            <div className="h-display text-4xl text-ice md:text-5xl">
              {f.n === 2011 ? "2011" : <Count to={f.n} suffix={f.suffix} />}
            </div>
            <p className="mt-2 max-w-[16rem] text-sm leading-relaxed text-mist">{f.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
