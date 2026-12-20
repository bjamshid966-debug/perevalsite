"use client";
import { useEffect, useRef } from "react";

function hash(x: number, y: number) {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
const smooth = (t: number) => t * t * (3 - 2 * t);
function vnoise(x: number, y: number) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = smooth(x - xi), yf = smooth(y - yi);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf;
}
function fbm(x: number, y: number) {
  return vnoise(x, y) * 0.55 + vnoise(x * 2.1, y * 2.1) * 0.3 + vnoise(x * 4.3, y * 4.3) * 0.15;
}

const LEVELS = 16;

export default function ContourField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, cols = 0, rows = 0, raf = 0;
    const cell = window.innerWidth < 700 ? 18 : 14;
    let field = new Float32Array(0);
    const ptr = { x: 0, y: 0, tx: 0, ty: 0, active: false };
    let lastMove = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / cell) + 1; rows = Math.ceil(h / cell) + 1;
      field = new Float32Array(cols * rows);
      ptr.x = ptr.tx = w * 0.68; ptr.y = ptr.ty = h * 0.45;
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      ptr.tx = e.clientX - r.left; ptr.ty = e.clientY - r.top;
      ptr.active = true; lastMove = performance.now();
    };

    const sample = (t: number, scroll: number) => {
      const sx = 0.0042, sy = 0.0042;
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const px = i * cell, py = j * cell;
          let v = fbm(px * sx + t * 0.04, py * sy + scroll * 0.0016 + t * 0.012);
          const dx = px - ptr.x, dy = py - ptr.y;
          v += 0.34 * Math.exp(-(dx * dx + dy * dy) / 32000);
          field[j * cols + i] = v;
        }
      }
    };

    const draw = (now: number) => {
      const t = reduce ? 0 : now / 1000;
      if (!ptr.active || now - lastMove > 3500) {
        ptr.tx = w * (0.62 + 0.18 * Math.sin(t * 0.25));
        ptr.ty = h * (0.45 + 0.2 * Math.cos(t * 0.19));
      }
      ptr.x += (ptr.tx - ptr.x) * 0.06; ptr.y += (ptr.ty - ptr.y) * 0.06;

      sample(t, window.scrollY);
      ctx.clearRect(0, 0, w, h);

      for (let k = 1; k <= LEVELS; k++) {
        const lvl = 0.14 + (k / LEVELS) * 0.62;
        const major = k % 4 === 0;
        const warm = k / LEVELS;
        ctx.beginPath();
        for (let j = 0; j < rows - 1; j++) {
          for (let i = 0; i < cols - 1; i++) {
            const a = field[j * cols + i], b = field[j * cols + i + 1];
            const c = field[(j + 1) * cols + i + 1], d = field[(j + 1) * cols + i];
            const idx = (a > lvl ? 8 : 0) | (b > lvl ? 4 : 0) | (c > lvl ? 2 : 0) | (d > lvl ? 1 : 0);
            if (idx === 0 || idx === 15) continue;
            const x0 = i * cell, y0 = j * cell;
            const top = () => [x0 + ((lvl - a) / (b - a)) * cell, y0] as const;
            const bot = () => [x0 + ((lvl - d) / (c - d)) * cell, y0 + cell] as const;
            const lef = () => [x0, y0 + ((lvl - a) / (d - a)) * cell] as const;
            const rig = () => [x0 + cell, y0 + ((lvl - b) / (c - b)) * cell] as const;
            const seg = (p: readonly [number, number], q: readonly [number, number]) => {
              ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]);
            };
            switch (idx) {
              case 1: case 14: seg(lef(), bot()); break;
              case 2: case 13: seg(bot(), rig()); break;
              case 3: case 12: seg(lef(), rig()); break;
              case 4: case 11: seg(top(), rig()); break;
              case 5: seg(top(), lef()); seg(bot(), rig()); break;
              case 6: case 9: seg(top(), bot()); break;
              case 7: case 8: seg(top(), lef()); break;
              case 10: seg(top(), rig()); seg(lef(), bot()); break;
            }
          }
        }
        const r = Math.round(191 + (232 - 191) * warm * warm);
        const g = Math.round(227 + (142 - 227) * warm * warm);
        const bl = Math.round(232 + (156 - 232) * warm * warm);
        ctx.strokeStyle = `rgba(${r},${g},${bl},${major ? 0.62 : 0.2})`;
        ctx.lineWidth = major ? 1.3 : 0.8;
        ctx.stroke();
      }

      // crosshair with altitude readout
      const ci = Math.min(cols - 1, Math.max(0, Math.round(ptr.x / cell)));
      const cj = Math.min(rows - 1, Math.max(0, Math.round(ptr.y / cell)));
      const alt = Math.round((400 + field[cj * cols + ci] * 5200) / 10) * 10;
      ctx.strokeStyle = "rgba(241,245,244,.75)"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(ptr.x, ptr.y, 5, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(ptr.x - 14, ptr.y); ctx.lineTo(ptr.x - 8, ptr.y);
      ctx.moveTo(ptr.x + 8, ptr.y); ctx.lineTo(ptr.x + 14, ptr.y); ctx.stroke();
      ctx.font = "600 13px Onest, sans-serif"; ctx.fillStyle = "#F1F5F4";
      ctx.fillText(`${alt.toLocaleString("ru-RU")} м`, ptr.x + 18, ptr.y - 8);

      if (!reduce) raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    canvas.addEventListener("pointermove", onMove);
    raf = requestAnimationFrame(draw);
    if (reduce) draw(0);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden />;
}
