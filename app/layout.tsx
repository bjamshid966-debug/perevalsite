import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ПЕРЕВАЛ — походы и восхождения в Тянь-Шане и на Памире",
  description:
    "Малые группы до 8 человек, сертифицированные гиды и врач на высоте. Трекинг, джип-туры и восхождения от Чимгана до пика Ленина.",
};

export const viewport: Viewport = { themeColor: "#08121A", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
