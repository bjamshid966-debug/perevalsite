import { guides } from "@/lib/data";

function Avatar({ name, hue }: { name: string; hue: number }) {
  const initials = name.split(" ").map((p) => p[0]).join("");
  return (
    <svg viewBox="0 0 120 120" className="h-24 w-24 rounded-full" role="img" aria-label={`Аватар: ${name}`}>
      <rect width="120" height="120" fill={`hsl(${hue} 30% 16%)`} />
      <path d="M0 96 L30 62 L48 80 L74 44 L120 96 V120 H0Z" fill={`hsl(${hue} 35% 26%)`} />
      <path d="M74 44 L84 58 L74 54 L66 58Z" fill="#F1F5F4" opacity=".85" />
      <text x="60" y="76" textAnchor="middle" fontFamily="Unbounded, sans-serif" fontSize="30" fill="#F1F5F4">{initials}</text>
    </svg>
  );
}

export default function Guides() {
  return (
    <section id="guides" className="section bg-rock/50">
      <div className="container-x">
        <h2 className="h-display max-w-2xl text-3xl md:text-5xl">Кто идёт с вами</h2>
        <p className="mt-4 max-w-xl text-mist">Все гиды аттестованы, прошли курс первой помощи в горах и ежегодно сдают контрольные нормативы.</p>
        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {guides.map((g) => (
            <article key={g.name} className="border-t border-line pt-6">
              <Avatar name={g.name} hue={g.hue} />
              <h3 className="mt-5 font-display text-lg font-medium">{g.name}</h3>
              <p className="mt-1 text-ice">{g.role}</p>
              <p className="mt-3 text-sm text-mist">{g.exp}</p>
              <p className="mt-1 text-sm text-mist">{g.spec}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
