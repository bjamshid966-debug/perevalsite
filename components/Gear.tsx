"use client";
import { useEffect } from "react";
import { gear } from "@/lib/data";
import { useGear } from "@/lib/store";

export default function Gear() {
  const { checked, toggle, clear } = useGear();
  useEffect(() => { useGear.persist.rehydrate(); }, []);

  const total = gear.reduce((n, g) => n + g.items.length, 0);
  const done = Object.values(checked).filter(Boolean).length;
  const pct = Math.round((done / total) * 100);
  const R = 44, C = 2 * Math.PI * R;

  return (
    <section id="gear" className="section">
      <div className="container-x grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <h2 className="h-display max-w-md text-3xl md:text-5xl">Что взять с собой</h2>
          <p className="mt-4 max-w-sm text-mist">Отмечайте собранное: список сохраняется в браузере, и вы вернётесь к нему на следующий день.</p>
          <div className="mt-10 flex items-center gap-6">
            <svg width="112" height="112" viewBox="0 0 112 112" role="img" aria-label={`Собрано ${pct}%`}>
              <circle cx="56" cy="56" r={R} fill="none" stroke="#27414F" strokeWidth="7" />
              <circle
                cx="56" cy="56" r={R} fill="none" stroke="#BFE3E8" strokeWidth="7" strokeLinecap="round"
                strokeDasharray={C} strokeDashoffset={C * (1 - pct / 100)} transform="rotate(-90 56 56)"
                style={{ transition: "stroke-dashoffset .5s ease" }}
              />
              <text x="56" y="62" textAnchor="middle" fill="#F1F5F4" fontFamily="Unbounded" fontSize="20">{pct}%</text>
            </svg>
            <div>
              <p className="text-lg">{done} из {total}</p>
              <button onClick={clear} className="mt-1 text-sm text-mist underline underline-offset-4 hover:text-snow">Снять все отметки</button>
            </div>
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          {gear.map((g) => (
            <fieldset key={g.group}>
              <legend className="mb-3 font-display text-lg">{g.group}</legend>
              <ul className="space-y-1">
                {g.items.map((it) => {
                  const key = `${g.group}:${it}`;
                  return (
                    <li key={key}>
                      <label className="flex cursor-pointer items-start gap-3 rounded-lg px-2 py-2 hover:bg-rock">
                        <input type="checkbox" className="mt-1 h-4 w-4 accent-[#BFE3E8]" checked={!!checked[key]} onChange={() => toggle(key)} />
                        <span className={`text-[15px] ${checked[key] ? "text-mist line-through" : ""}`}>{it}</span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </fieldset>
          ))}
        </div>
      </div>
    </section>
  );
}
