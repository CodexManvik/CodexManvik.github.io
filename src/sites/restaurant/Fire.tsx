import { useEffect, useRef } from "react";
import { calm } from "../shared/ui";

/** Sparks from the pan. They burn for a few seconds and die down. Moving the pointer over the fire stirs it again. */
export function Fire() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const g = c.getContext("2d");
    if (!g || calm()) return;
    const box = c.parentElement!;
    const hero = box.closest("section")!;
    let sparks: { x: number; y: number; vx: number; vy: number; r: number; life: number; age: number }[] = [];
    let heat = 0;
    let last = 0;
    let id = 0;
    const size = () => {
      c.width = box.clientWidth;
      c.height = box.clientHeight;
    };
    const tick = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      heat = Math.max(0, heat - dt / 4.5);
      if (Math.random() < heat * dt * 48) sparks.push({ x: c.width * (0.32 + Math.random() * 0.4), y: c.height * (0.5 + Math.random() * 0.16), vx: (Math.random() - 0.4) * 46, vy: -70 - Math.random() * 150, r: 1.2 + Math.random() ** 2 * 3, life: 1.2 + Math.random() * 1.6, age: 0 });
      g.lineCap = "round"; // resizing the canvas resets it
      g.clearRect(0, 0, c.width, c.height);
      sparks = sparks.filter((s) => s.age < s.life);
      for (const s of sparks) {
        s.age += dt;
        s.vx += Math.sin(s.age * 6 + s.r * 9) * 90 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        const k = 1 - s.age / s.life;
        g.globalAlpha = k;
        g.strokeStyle = k > 0.6 ? "#ffe2a0" : k > 0.3 ? "#ff9b3d" : "#d8481f";
        g.lineWidth = s.r * (0.5 + k * 0.5) * 1.6;
        g.beginPath();
        g.moveTo(s.x, s.y);
        g.lineTo(s.x - s.vx * 0.045, s.y - s.vy * 0.045);
        g.stroke();
      }
      id = heat > 0 || sparks.length ? requestAnimationFrame(tick) : 0;
    };
    const stir = (h: number) => {
      heat = Math.max(heat, h);
      if (id) return;
      last = performance.now();
      id = requestAnimationFrame(tick);
    };
    const move = () => stir(0.55);
    size();
    const t = setTimeout(() => stir(1), 700);
    const ro = new ResizeObserver(size);
    ro.observe(box);
    hero.addEventListener("pointermove", move);
    return () => {
      clearTimeout(t);
      cancelAnimationFrame(id);
      ro.disconnect();
      hero.removeEventListener("pointermove", move);
    };
  }, []);
  return <canvas ref={ref} className="fire" aria-hidden="true" />;
}

/** The dish hops from the menu into the order. `from` is the button that was pressed. */
export function toss(from: HTMLElement) {
  const dish = from.closest("li")?.querySelector(".dish img, .no-img");
  const goal = [...document.querySelectorAll<HTMLElement>(".side h3, .stick, .head-cart")].find((e) => e.checkVisibility?.() && e.getBoundingClientRect().height);
  if (calm() || !dish || !goal) return;
  const a = dish.getBoundingClientRect();
  const b = goal.getBoundingClientRect();
  const copy = dish.cloneNode(true) as HTMLElement;
  copy.removeAttribute("alt");
  copy.setAttribute("aria-hidden", "true");
  copy.className = "tossed";
  Object.assign(copy.style, { left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px` });
  document.body.append(copy);
  const x = b.left + Math.min(b.width, 160) / 2 - a.left - a.width / 2;
  const y = b.top + b.height / 2 - a.top - a.height / 2;
  copy.animate(
    [
      { transform: "none", easing: "cubic-bezier(.3,0,.7,1)" },
      { transform: `translate(${x * 0.45}px,${Math.min(0, y) - 70}px) rotate(120deg) scale(.9)`, offset: 0.45, easing: "cubic-bezier(.4,0,.8,.6)" },
      { transform: `translate(${x}px,${y}px) rotate(300deg) scale(.22)`, opacity: 0.6 },
    ],
    { duration: 620 },
  ).onfinish = () => copy.remove();
}
