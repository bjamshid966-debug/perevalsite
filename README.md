# ПЕРЕВАЛ — сайт горной компании (Next.js + TypeScript)

Стек: Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion, Zustand, Lucide React.

## Запуск
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Где что менять
- `lib/data.ts` — маршруты, гиды, список снаряжения, FAQ
- `lib/store.ts` — Zustand: фильтры маршрутов, выбранный маршрут, чек-лист
- `app/api/booking/route.ts` — приём заявок (добавьте отправку в CRM/Telegram)
- `components/ContourField.tsx` — canvas-карта с изолиниями высот
