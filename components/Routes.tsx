"use client";
import { useEffect, useMemo } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { CalendarDays, Clock, Mountain, RotateCcw, X, Check, Gauge } from "lucide-react";
import { LEVEL_LABEL, MONTHS, fmt, routes, type Format, type Level, type Region, type Route } from "@/lib/data";
import { useUi, type SortKey } from "@/lib/store";

const regions: (Region | "all")[] = ["all", "Тянь-Шань", "Памир", "Фанские горы"];
const formats: (Format | "all")[] = ["all", "Трекинг", "Восхождение", "Джип-тур"];

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-4 py-2 text-sm transition-colors ${
        active ? "border-ice bg-ice text-night" : "border-line text-mist hover:border-mist hover:text-snow"
      }`}
    >
      {children}
    </button>
  );
}

function LevelDots({ level }: { level: Level }) {
  return (
    <span className="inline-flex items-center gap-1" title={LEVEL_LABEL[level]}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={`h-1.5 w-3.5 rounded-sm ${i <= level ? (level >= 4 ? "bg-glow" : "bg-ice") : "bg-line"}`} />
      ))}
    </span>
  );
}

function Profile({ route }: { route: Route }) {
  const W = 560, H = 190, P = 28;
  const lo = Math.min(...route.profile.map((p) => p.alt)) - 300;
  const hi = route.maxAlt + 300;
  const X = (d: number) => P + (d / route.days) * (W - P * 2);
  const Y = (a: number) => H - P - ((a - lo) / (hi - lo)) * (H - P * 2);
  const pts = route.profile.map((p) => [X(p.day), Y(p.alt)] as const);
  const line = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
  const area = `${line} L${X(route.days)},${H - P} L${X(0)},${H - P} Z`;
  const top = route.profile.reduce((a, b) => (b.alt > a.alt ? b : a));
  const step = route.days > 12 ? 4 : route.days > 6 ? 2 : 1;
  const dayTicks: number[] = [];
  for (let d = 0; d <= route.days; d += step) dayTicks.push(d);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`Профиль высот маршрута ${route.name}`}>
      <defs>
        <linearGradient id={`g-${route.id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#BFE3E8" stopOpacity=".35" />
          <stop offset="1" stopColor="#BFE3E8" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#g-${route.id})`} />
      <motion.path
        d={line} fill="none" stroke="#BFE3E8" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round"
        pathLength={1} strokeDasharray={1} initial={{ strokeDashoffset: 1 }} animate={{ strokeDashoffset: 0 }} transition={{ duration: 1.2, ease: "easeInOut" }}
      />
      {dayTicks.map((d) => (
        <g key={d}>
          <line x1={X(d)} x2={X(d)} y1={H - P} y2={H - P + 5} stroke="#27414F" />
          <text x={X(d)} y={H - 8} fill="#8EA6B0" fontSize="11" textAnchor="middle">{d}</text>
        </g>
      ))}
      <text x={W - P} y={H - 8} fill="#8EA6B0" fontSize="11" textAnchor="end">день</text>
      <circle cx={X(top.day)} cy={Y(top.alt)} r="5" fill="#E88E9C" />
      <text x={Math.min(X(top.day), W - 90)} y={Y(top.alt) - 12} fill="#F1F5F4" fontSize="12" fontWeight="600">
        {fmt(route.maxAlt)} м
      </text>
    </svg>
  );
}

function Modal({ route }: { route: Route }) {
  const { open, setBookingRoute } = useUi();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && open(null);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-night/80 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={() => open(null)}
    >
      <motion.div
        role="dialog" aria-modal="true" aria-label={route.name}
        onClick={(e) => e.stopPropagation()}
        initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }}
        transition={{ type: "spring", damping: 28, stiffness: 280 }}
        className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-line bg-rock p-6 sm:rounded-3xl sm:p-9"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-mist">{route.region}, {route.country}</p>
            <h3 className="h-display mt-1 text-2xl sm:text-3xl">{route.name}</h3>
          </div>
          <button onClick={() => open(null)} aria-label="Закрыть" className="rounded-full border border-line p-2 text-mist hover:text-snow">
            <X size={18} />
          </button>
        </div>
        <p className="mt-4 max-w-xl text-mist">{route.blurb}</p>

        <div className="mt-6 rounded-2xl border border-line bg-night/60 p-4">
          <p className="mb-1 text-sm text-mist">Профиль высот</p>
          <Profile route={route} />
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            ["Формат", route.format],
            ["Длительность", `${route.days} дн.`],
            ["Макс. высота", `${fmt(route.maxAlt)} м`],
            ["Сложность", LEVEL_LABEL[route.level]],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-xs text-mist">{k}</dt>
              <dd className="mt-1 font-medium">{v}</dd>
            </div>
          ))}
        </dl>

        <ul className="mt-6 space-y-2.5">
          {route.highlights.map((h) => (
            <li key={h} className="flex gap-3 text-[15px]">
              <Check size={18} className="mt-0.5 shrink-0 text-ice" /> {h}
            </li>
          ))}
        </ul>
        <p className="mt-5 rounded-xl border border-line px-4 py-3 text-sm text-mist">
          <span className="text-snow">Подготовка: </span>{route.requirement}
        </p>
        <p className="mt-4 text-sm text-mist">
          Лучшие месяцы: {route.months.map((m) => MONTHS[m - 1]).join(", ")}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
          <div>
            <p className="text-sm text-mist">от</p>
            <p className="h-display text-2xl">{fmt(route.price)} ₽ <span className="text-sm font-normal text-mist">с человека</span></p>
          </div>
          <a
            href="#booking" className="btn btn-primary"
            onClick={() => { setBookingRoute(route.id); open(null); }}
          >
            Оставить заявку
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Routes() {
  const s = useUi();
  const list = useMemo(() => {
    const r = routes.filter(
      (x) => (s.region === "all" || x.region === s.region) && (s.format === "all" || x.format === s.format) && x.level <= s.maxLevel
    );
    const by: Record<SortKey, (a: Route, b: Route) => number> = {
      popular: () => 0,
      price: (a, b) => a.price - b.price,
      days: (a, b) => a.days - b.days,
      alt: (a, b) => b.maxAlt - a.maxAlt,
    };
    return [...r].sort(by[s.sort]);
  }, [s.region, s.format, s.maxLevel, s.sort]);
  const current = routes.find((r) => r.id === s.openId);

  return (
    <section id="routes" className="section">
      <div className="container-x">
        <h2 className="h-display max-w-2xl text-3xl md:text-5xl">Маршруты на этот и следующий сезон</h2>
        <p className="mt-4 max-w-xl text-mist">Выберите регион, формат и верхнюю границу сложности. Цены ориентировочные и зависят от размера группы.</p>

        <div className="mt-10 space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-2 w-20 text-sm text-mist">Регион</span>
            {regions.map((r) => <Chip key={r} active={s.region === r} onClick={() => s.setRegion(r)}>{r === "all" ? "Все" : r}</Chip>)}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-2 w-20 text-sm text-mist">Формат</span>
            {formats.map((f) => <Chip key={f} active={s.format === f} onClick={() => s.setFormat(f)}>{f === "all" ? "Все" : f}</Chip>)}
          </div>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <label className="flex items-center gap-4 text-sm text-mist">
              <span className="w-20">Сложность до</span>
              <input
                type="range" min={1} max={5} value={s.maxLevel} className="w-44"
                onChange={(e) => s.setMaxLevel(Number(e.target.value) as Level)}
                aria-valuetext={LEVEL_LABEL[s.maxLevel]}
              />
              <span className="w-32 text-snow">{LEVEL_LABEL[s.maxLevel]}</span>
            </label>
            <label className="flex items-center gap-3 text-sm text-mist">
              Сортировка
              <select className="field !w-auto !py-2" value={s.sort} onChange={(e) => s.setSort(e.target.value as SortKey)}>
                <option value="popular">По умолчанию</option>
                <option value="price">Сначала дешевле</option>
                <option value="days">Сначала короче</option>
                <option value="alt">Сначала выше</option>
              </select>
            </label>
            <button onClick={s.reset} className="inline-flex items-center gap-2 text-sm text-mist hover:text-snow">
              <RotateCcw size={15} /> Сбросить
            </button>
          </div>
        </div>

        <p className="mt-8 text-sm text-mist" aria-live="polite">Найдено маршрутов: {list.length}</p>

        <LayoutGroup>
          <motion.div layout className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {list.map((r) => (
                <motion.article
                  layout key={r.id}
                  initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                  className="group flex flex-col rounded-2xl border border-line bg-rock p-6 transition-colors hover:border-ice/60"
                >
                  <div className="flex items-center justify-between text-sm text-mist">
                    <span>{r.format}</span>
                    <LevelDots level={r.level} />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-medium leading-snug">{r.name}</h3>
                  <p className="mt-1 text-sm text-mist">{r.region}, {r.country}</p>
                  <p className="mt-4 flex-1 text-[15px] leading-relaxed text-mist">{r.blurb}</p>
                  <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                    <span className="inline-flex items-center gap-1.5"><Clock size={15} className="text-ice" />{r.days} дн.</span>
                    <span className="inline-flex items-center gap-1.5"><Mountain size={15} className="text-ice" />{fmt(r.maxAlt)} м</span>
                    <span className="inline-flex items-center gap-1.5"><CalendarDays size={15} className="text-ice" />{MONTHS[r.months[0] - 1]}–{MONTHS[r.months[r.months.length - 1] - 1]}</span>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-line pt-5">
                    <span className="font-display text-lg">от {fmt(r.price)} ₽</span>
                    <button onClick={() => s.open(r.id)} className="inline-flex items-center gap-2 text-sm font-semibold text-ice hover:text-snow">
                      <Gauge size={16} /> Подробнее
                    </button>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>

        {list.length === 0 && (
          <div className="mt-6 rounded-2xl border border-dashed border-line p-10 text-center text-mist">
            Под эти условия маршрутов нет. Увеличьте сложность или{" "}
            <button onClick={s.reset} className="text-ice underline underline-offset-4">сбросьте фильтры</button>.
          </div>
        )}
      </div>
      <AnimatePresence>{current && <Modal key={current.id} route={current} />}</AnimatePresence>
    </section>
  );
}
