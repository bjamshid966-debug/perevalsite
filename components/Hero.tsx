"use client";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import ContourField from "./ContourField";

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-end overflow-hidden pb-16 pt-28">
      <div className="absolute inset-0 bg-gradient-to-b from-night via-rock to-night" />
      <ContourField />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night via-transparent to-transparent" />
      <div className="container-x pointer-events-none relative">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
          className="h-display max-w-4xl text-[clamp(2.4rem,6.4vw,5.4rem)]"
        >
          Горы, в которые вы вернётесь
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.8 }}
          className="mt-6 max-w-xl text-lg leading-relaxed text-mist"
        >
          Походы, джип-туры и восхождения в Тянь-Шане, на Памире и в Фанских горах. Группы до 8 человек, врач на высоте и маршрут, который мы проходим сами до вас.
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="pointer-events-auto mt-9 flex flex-wrap items-center gap-3"
        >
          <a href="#routes" className="btn btn-primary">
            Выбрать маршрут <ArrowDown size={18} />
          </a>
          <a href="#calc" className="btn btn-ghost">
            Рассчитать стоимость
          </a>
        </motion.div>
        <p className="mt-10 hidden text-sm text-mist md:block">Проведите курсором по карте: линии показывают высоту под ним.</p>
      </div>
    </section>
  );
}
