"use client";
import { useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";

const MIN = 450;
const MAX = 7134;

export default function AltitudeGauge() {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const [alt, setAlt] = useState(MIN);
  const y = useTransform(smooth, [0, 1], ["0%", "100%"]);
  useMotionValueEvent(smooth, "change", (v) => setAlt(Math.round((MIN + v * (MAX - MIN)) / 10) * 10));

  const ticks = Array.from({ length: 8 }, (_, i) => i);

  return (
    <aside className="pointer-events-none fixed right-5 top-1/2 z-40 hidden h-[46vh] -translate-y-1/2 xl:block" aria-hidden>
      <div className="relative h-full w-px bg-line">
        {ticks.map((t) => (
          <span key={t} className="absolute right-0 h-px w-2 bg-line" style={{ top: `${(t / 7) * 100}%` }} />
        ))}
        <motion.div style={{ top: y }} className="absolute right-0 flex -translate-y-1/2 items-center gap-2">
          <span className="rounded-full bg-night/90 px-2.5 py-1 font-display text-[11px] text-ice">
            {alt.toLocaleString("ru-RU")} м
          </span>
          <span className="h-2.5 w-2.5 -translate-x-[5px] rounded-full bg-glow" />
        </motion.div>
      </div>
    </aside>
  );
}
