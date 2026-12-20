"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Send, Phone, Mail, MapPin } from "lucide-react";
import { routes } from "@/lib/data";
import { useUi } from "@/lib/store";

interface Form { name: string; phone: string; email: string; date: string; people: string; comment: string; consent: boolean }
type Errors = Partial<Record<keyof Form, string>>;
const empty: Form = { name: "", phone: "", email: "", date: "", people: "2", comment: "", consent: false };

function validate(f: Form): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Укажите имя, минимум 2 буквы";
  const d = f.phone.replace(/\D/g, "");
  if (d.length < 9 || d.length > 15) e.phone = "Введите номер с кодом страны, например +998 90 123 45 67";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email)) e.email = "Проверьте адрес почты, например name@mail.ru";
  if (!f.date) e.date = "Выберите желаемую дату выезда";
  else if (new Date(f.date) < new Date(new Date().toDateString())) e.date = "Дата уже прошла";
  const p = Number(f.people);
  if (!Number.isInteger(p) || p < 1 || p > 12) e.people = "От 1 до 12 человек";
  if (!f.consent) e.consent = "Нужно согласие на обработку данных";
  return e;
}

export default function Booking() {
  const { bookingRouteId, setBookingRoute } = useUi();
  const [f, setF] = useState<Form>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Form, boolean>>>({});
  const [state, setState] = useState<"idle" | "sending" | "done" | "fail">("idle");
  const [reqId, setReqId] = useState("");

  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    const next = { ...f, [k]: v };
    setF(next);
    if (touched[k]) setErrors(validate(next));
  };
  const blur = (k: keyof Form) => { setTouched({ ...touched, [k]: true }); setErrors(validate(f)); };
  const show = (k: keyof Form) => (touched[k] ? errors[k] : undefined);

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate(f);
    setErrors(e);
    setTouched({ name: true, phone: true, email: true, date: true, people: true, consent: true });
    if (Object.keys(e).length) return;
    setState("sending");
    try {
      const res = await fetch("/api/booking", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, people: Number(f.people), routeId: bookingRouteId }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error();
      setReqId(json.id); setState("done");
    } catch { setState("fail"); }
  };

  const route = routes.find((r) => r.id === bookingRouteId);
  const err = (k: keyof Form) => (show(k) ? { "aria-invalid": true, "aria-describedby": `e-${k}` } : {});
  const Err = ({ k }: { k: keyof Form }) => (show(k) ? <p id={`e-${k}`} role="alert" className="mt-1.5 text-sm text-glow">{show(k)}</p> : null);

  return (
    <section id="booking" className="section">
      <div className="container-x grid gap-14 lg:grid-cols-[.85fr_1.15fr]">
        <div>
          <h2 className="h-display max-w-md text-3xl md:text-5xl">Оставьте заявку</h2>
          <p className="mt-4 max-w-md text-mist">Менеджер свяжется с вами в течение рабочего дня, уточнит даты и пришлёт программу с точной ценой.</p>
          <ul className="mt-10 space-y-5 text-[15px]">
            <li className="flex gap-4"><Phone className="mt-0.5 text-ice" size={20} /><span>+998 71 200 00 00<br /><span className="text-mist">ежедневно с 9:00 до 20:00</span></span></li>
            <li className="flex gap-4"><Mail className="mt-0.5 text-ice" size={20} /><span>hello@pereval.example</span></li>
            <li className="flex gap-4"><MapPin className="mt-0.5 text-ice" size={20} /><span>Ташкент, офис на Мирзо-Улугбекском районе<br /><span className="text-mist">встречи по записи</span></span></li>
          </ul>
        </div>

        <div className="rounded-3xl border border-line bg-rock p-6 sm:p-9">
          <AnimatePresence mode="wait">
            {state === "done" ? (
              <motion.div key="ok" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="py-10 text-center">
                <CheckCircle2 className="mx-auto text-ice" size={52} />
                <h3 className="h-display mt-6 text-2xl">Заявка {reqId} принята</h3>
                <p className="mx-auto mt-3 max-w-sm text-mist">
                  Маршрут: {route?.name}. Мы напишем на {f.email} и позвоним по номеру {f.phone}.
                </p>
                <button className="btn btn-ghost mt-8" onClick={() => { setF(empty); setTouched({}); setErrors({}); setState("idle"); }}>
                  Отправить ещё одну
                </button>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2" exit={{ opacity: 0 }}>
                <label className="sm:col-span-2">
                  <span className="mb-1.5 block text-sm text-mist">Маршрут</span>
                  <select className="field" value={bookingRouteId} onChange={(e) => setBookingRoute(e.target.value)}>
                    {routes.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
                  </select>
                </label>
                <label>
                  <span className="mb-1.5 block text-sm text-mist">Имя</span>
                  <input className="field" autoComplete="name" value={f.name} onChange={(e) => set("name", e.target.value)} onBlur={() => blur("name")} {...err("name")} />
                  <Err k="name" />
                </label>
                <label>
                  <span className="mb-1.5 block text-sm text-mist">Телефон</span>
                  <input className="field" type="tel" autoComplete="tel" placeholder="+998" value={f.phone} onChange={(e) => set("phone", e.target.value)} onBlur={() => blur("phone")} {...err("phone")} />
                  <Err k="phone" />
                </label>
                <label className="sm:col-span-2">
                  <span className="mb-1.5 block text-sm text-mist">Почта</span>
                  <input className="field" type="email" autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} onBlur={() => blur("email")} {...err("email")} />
                  <Err k="email" />
                </label>
                <label>
                  <span className="mb-1.5 block text-sm text-mist">Желаемая дата выезда</span>
                  <input className="field" type="date" value={f.date} onChange={(e) => set("date", e.target.value)} onBlur={() => blur("date")} {...err("date")} />
                  <Err k="date" />
                </label>
                <label>
                  <span className="mb-1.5 block text-sm text-mist">Сколько человек</span>
                  <input className="field" type="number" min={1} max={12} value={f.people} onChange={(e) => set("people", e.target.value)} onBlur={() => blur("people")} {...err("people")} />
                  <Err k="people" />
                </label>
                <label className="sm:col-span-2">
                  <span className="mb-1.5 block text-sm text-mist">Комментарий</span>
                  <textarea className="field min-h-[96px] resize-y" placeholder="Опыт походов, пожелания, вопросы" value={f.comment} onChange={(e) => set("comment", e.target.value)} />
                </label>
                <div className="sm:col-span-2">
                  <label className="flex cursor-pointer items-start gap-3 text-sm text-mist">
                    <input type="checkbox" className="mt-0.5 h-4 w-4 accent-[#BFE3E8]" checked={f.consent} onChange={(e) => set("consent", e.target.checked)} onBlur={() => blur("consent")} />
                    Согласен на обработку персональных данных для связи по заявке
                  </label>
                  <Err k="consent" />
                </div>
                {state === "fail" && <p role="alert" className="text-sm text-glow sm:col-span-2">Не удалось отправить заявку. Проверьте соединение и попробуйте ещё раз.</p>}
                <button type="submit" disabled={state === "sending"} className="btn btn-primary justify-center sm:col-span-2 disabled:opacity-60">
                  {state === "sending" ? "Отправляем..." : <>Отправить заявку <Send size={17} /></>}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
