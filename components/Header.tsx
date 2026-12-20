"use client";
import { useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X, Mountain } from "lucide-react";

const links = [
  { href: "#routes", label: "Маршруты" },
  { href: "#calc", label: "Расчёт цены" },
  { href: "#seasons", label: "Сезоны" },
  { href: "#guides", label: "Гиды" },
  { href: "#gear", label: "Снаряжение" },
  { href: "#faq", label: "Вопросы" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-night/80 backdrop-blur-md">
      <div className="container-x flex h-16 items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 font-display text-lg font-medium tracking-tight">
          <Mountain size={22} className="text-ice" aria-hidden />
          ПЕРЕВАЛ
        </a>
        <nav className="hidden items-center gap-7 text-sm text-mist lg:flex" aria-label="Основная навигация">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors hover:text-snow">
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#booking" className="btn btn-primary hidden py-2.5 lg:inline-flex">
          Оставить заявку
        </a>
        <button
          className="rounded-lg p-2 text-snow lg:hidden"
          aria-label={open ? "Закрыть меню" : "Открыть меню"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <motion.div style={{ scaleX }} className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-glow" />
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-line bg-night lg:hidden"
            aria-label="Мобильная навигация"
          >
            <div className="container-x flex flex-col py-3">
              {links.map((l) => (
                <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="border-b border-line/50 py-3.5 text-mist">
                  {l.label}
                </a>
              ))}
              <a href="#booking" onClick={() => setOpen(false)} className="btn btn-primary mt-4 justify-center">
                Оставить заявку
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
