import { NextResponse } from "next/server";

interface Payload {
  name?: string; phone?: string; email?: string; routeId?: string; date?: string; people?: number; comment?: string;
}

export async function POST(req: Request) {
  let body: Payload;
  try { body = (await req.json()) as Payload; } catch { return NextResponse.json({ ok: false, error: "Некорректный запрос" }, { status: 400 }); }

  const digits = (body.phone ?? "").replace(/\D/g, "");
  const errors: string[] = [];
  if (!body.name || body.name.trim().length < 2) errors.push("name");
  if (digits.length < 9 || digits.length > 15) errors.push("phone");
  if (!body.email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(body.email)) errors.push("email");
  if (!body.people || body.people < 1 || body.people > 12) errors.push("people");
  if (errors.length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  // TODO: подключите отправку в CRM, Telegram-бот или почту здесь.
  console.log("Новая заявка:", body);
  const id = "ПВ-" + Math.floor(1000 + Math.random() * 9000);
  return NextResponse.json({ ok: true, id });
}
