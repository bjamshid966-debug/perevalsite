"use client";
import { useMemo, useState } from "react";
import { fmt, routes } from "@/lib/data";
import { useUi } from "@/lib/store";

const extrasDef = [
  { id: "transfer", label: "Трансфер из аэропорта и обратно", price: 3000, perDay: false },
  { id: "gear", label: "Аренда снаряжения (палатка, спальник, палки)", price: 450, perDay: true },
  { id: "insure", label: "Страховка до 7 500 м", price: 220, perDay: true },
  { id: "porter", label: "Носильщик для личных вещей", price: 1400, perDay: true },
];

export default function Calculator() {
  const [routeId, setRouteId] = useState("ala-kul");
  const [people, setPeople] = useState(4);
  const [extras, setExtras] = useState<Record<string, boolean>>({ transfer: true });
  const setBookingRoute = useUi((s) => s.setBookingRoute);
  const route = routes.find((r) => r.id === routeId)!;

  const calc = useMemo(() => {
    const discount = people >= 8 ? 0.1 : people >= 4 ? 0.05 : 0;
    const base = Math.round(route.price * (1 - discount));
    const ex = extrasDef.filter((e) => extras[e.id]).reduce((sum, e) => sum + (e.perDay ? e.price * route.days : e.price), 0);
    const per = base + ex;
    return { discount, base, ex, per, total: per * people };
  }, [route, people, extras]);

  return (
    <section id="calc" className="section bg-rock/50">
      <div className="container-x grid gap-12 lg:grid-cols-[1.1fr_.9fr]">
        <div>
          <h2 className="h-display max-w-xl text-3xl md:text-5xl">Сколько будет стоить поход</h2>
          <p className="mt-4 max-w-lg text-mist">Для групп от 4 человек скидка 5%, от 8 человек — 10%. Дополнительные услуги считаются на каждого участника.</p>

          <div className="mt-10 space-y-8">
            <label className="block">
              <span className="mb-2 block text-sm text-mist">Маршрут</span>
              <select className="field" value={routeId} onChange={(e) => setRouteId(e.target.value)}>
                {routes.map((r) => <option key={r.id} value={r.id}>{r.name} ({r.days} дн.)</option>)}
              </select>
            </label>

            <label className="block">
              <span className="mb-2 flex justify-between text-sm text-mist">
                <span>Участников в группе</span><span className="text-snow">{people}</span>
              </span>
              <input type="range" min={1} max={8} value={people} onChange={(e) => setPeople(Number(e.target.value))} />
            </label>

            <fieldset>
              <legend className="mb-3 text-sm text-mist">Дополнительно</legend>
              <div className="space-y-2.5">
                {extrasDef.map((e) => (
                  <label key={e.id} className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-line px-4 py-3 transition-colors hover:border-mist">
                    <span className="flex items-center gap-3 text-[15px]">
                      <input
                        type="checkbox" className="h-4 w-4 accent-[#BFE3E8]"
                        checked={!!extras[e.id]} onChange={(ev) => setExtras({ ...extras, [e.id]: ev.target.checked })}
                      />
                      {e.label}
                    </span>
                    <span className="shrink-0 text-sm text-mist">{fmt(e.price)} ₽{e.perDay ? "/день" : ""}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
        </div>

        <aside className="h-fit rounded-3xl border border-line bg-night p-7 lg:sticky lg:top-24">
          <p className="text-sm text-mist">Итого на группу</p>
          <p className="h-display mt-2 text-4xl text-ice md:text-5xl" aria-live="polite">{fmt(calc.total)} ₽</p>
          <p className="mt-1 text-mist">{fmt(calc.per)} ₽ с человека</p>

          <dl className="mt-7 space-y-3 border-t border-line pt-6 text-[15px]">
            <div className="flex justify-between"><dt className="text-mist">Маршрут</dt><dd>{fmt(route.price)} ₽</dd></div>
            <div className="flex justify-between">
              <dt className="text-mist">Скидка за группу</dt>
              <dd className={calc.discount ? "text-ice" : ""}>{calc.discount ? `−${calc.discount * 100}%` : "нет"}</dd>
            </div>
            <div className="flex justify-between"><dt className="text-mist">Услуги</dt><dd>{fmt(calc.ex)} ₽</dd></div>
          </dl>
          <a href="#booking" onClick={() => setBookingRoute(route.id)} className="btn btn-primary mt-8 w-full justify-center">
            Отправить заявку на этот маршрут
          </a>
          <p className="mt-4 text-xs leading-relaxed text-mist">Расчёт предварительный. Точную стоимость подтвердит менеджер после выбора дат.</p>
        </aside>
      </div>
    </section>
  );
}
