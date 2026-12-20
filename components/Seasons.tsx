"use client";
import { useState } from "react";
import { MONTHS, routes } from "@/lib/data";

export default function Seasons() {
  const [hover, setHover] = useState<number | null>(null);
  const now = new Date().getMonth() + 1;
  const count = (m: number) => routes.filter((r) => r.months.includes(m)).length;

  return (
    <section id="seasons" className="section">
      <div className="container-x">
        <h2 className="h-display max-w-2xl text-3xl md:text-5xl">Когда ехать</h2>
        <p className="mt-4 max-w-xl text-mist">Закрашенные ячейки — месяцы с устойчивой погодой и открытыми перевалами. Текущий месяц обведён.</p>

        <div className="no-scrollbar mt-10 overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[760px] border-collapse text-sm">
            <thead>
              <tr className="bg-rock text-mist">
                <th className="px-5 py-4 text-left font-normal">Маршрут</th>
                {MONTHS.map((m, i) => (
                  <th key={m} className={`px-1 py-4 text-center font-normal ${now === i + 1 ? "text-glow" : ""} ${hover === i + 1 ? "text-snow" : ""}`}>
                    {m}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {routes.map((r) => (
                <tr key={r.id} className="border-t border-line">
                  <th scope="row" className="whitespace-nowrap px-5 py-3.5 text-left font-normal">{r.name}</th>
                  {MONTHS.map((m, i) => {
                    const on = r.months.includes(i + 1);
                    return (
                      <td
                        key={m} onMouseEnter={() => setHover(i + 1)} onMouseLeave={() => setHover(null)}
                        className={`p-1 ${hover === i + 1 ? "bg-slate2/50" : ""}`}
                      >
                        <div
                          className={`mx-auto h-7 rounded-md ${on ? "bg-ice/80" : "bg-line/30"} ${now === i + 1 ? "ring-1 ring-glow" : ""}`}
                          role="img" aria-label={`${r.name}, ${m}: ${on ? "подходящий сезон" : "не рекомендуется"}`}
                        />
                      </td>
                    );
                  })}
                </tr>
              ))}
              <tr className="border-t border-line bg-rock/60 text-mist">
                <th scope="row" className="px-5 py-3.5 text-left font-normal">Открытых маршрутов</th>
                {MONTHS.map((m, i) => <td key={m} className="py-3.5 text-center text-snow">{count(i + 1)}</td>)}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
