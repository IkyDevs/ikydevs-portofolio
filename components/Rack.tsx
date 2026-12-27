"use client";
import { useEffect, useRef } from "react";
import { jobs } from "@/lib/content";
import { step, type Swing } from "@/lib/swing";

// Tag digantung di rak: berayun karena scroll, sentuhan pointer, dan sedikit saat diam.
export default function Rack() {
  const rack = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = rack.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tags = [...el.querySelectorAll<HTMLElement>(".tag")];
    const state: Swing[] = tags.map(() => ({ a: 0, v: 0 }));
    let frame = 0, last = 0, y = scrollY;

    const tick = (t: number) => {
      const dt = Math.min((t - (last || t)) / 1000, 1 / 30);
      last = t;
      const push = Math.max(-40, Math.min(40, scrollY - y));
      y = scrollY;
      state.forEach((s, i) => {
        s.v += push * (i % 2 ? -0.5 : 0.7);
        state[i] = step(s, dt);
        tags[i].style.rotate = `${state[i].a + Math.sin(t / 900 + i * 2) * 0.7}deg`;
      });
      frame = requestAnimationFrame(tick);
    };
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      last = 0;
      y = scrollY;
      if (e.isIntersecting) frame = requestAnimationFrame(tick);
    });
    seen.observe(el);
    const nudge = tags.map((tag, i) => {
      const fn = (e: PointerEvent) => { state[i].v += e.movementX < 0 ? 28 : -28; };
      tag.addEventListener("pointerenter", fn);
      return () => tag.removeEventListener("pointerenter", fn);
    });
    return () => { cancelAnimationFrame(frame); seen.disconnect(); nudge.forEach((off) => off()); };
  }, []);

  return (
    <ol className="rack" ref={rack}>
      {jobs.map((j) => (
        <li key={j.place}>
          <article className="tag">
            <p className="since">Sejak {j.since}</p>
            <h3>{j.role}</h3>
            <p className="place">{j.place}</p>
            <p>{j.text}</p>
          </article>
        </li>
      ))}
    </ol>
  );
}
