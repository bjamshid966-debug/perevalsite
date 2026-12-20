import { Mountain } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-line py-12">
      <div className="container-x flex flex-col justify-between gap-6 text-sm text-mist md:flex-row md:items-center">
        <a href="#top" className="flex items-center gap-2.5 font-display text-lg text-snow">
          <Mountain size={20} className="text-ice" aria-hidden /> ПЕРЕВАЛ
        </a>
        <p>Походы и восхождения в Тянь-Шане, на Памире и в Фанских горах.</p>
        <p>© {new Date().getFullYear()} ПЕРЕВАЛ. Все права защищены.</p>
      </div>
    </footer>
  );
}
