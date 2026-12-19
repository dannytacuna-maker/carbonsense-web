"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

const LINES = ["Clear models.", "Honest trade-offs."] as const;

export function RevealLines({ lines }: { lines: readonly string[] }) {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLSpanElement>(null);
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current?.closest("h2, section");
    if (!section) return;

    const letters = () => lettersRef.current.filter(Boolean) as HTMLSpanElement[];

    const setCount = (count: number) => {
      letters().forEach((el, i) => {
        el.classList.toggle("is-on", i < count);
      });
    };

    if (reduce) {
      setCount(letters().length);
      return;
    }

    let frame = 0;
    let running = false;
    let lastCount = -1;

    const update = () => {
      const els = letters();
      if (els.length === 0) return;
      const rect = section.getBoundingClientRect();
      const viewport = window.innerHeight || 1;
      const start = viewport * 0.75;
      const end = viewport * 0.28;
      const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
      const count = Math.round(progress * els.length);
      if (count !== lastCount) {
        lastCount = count;
        setCount(count);
      }
    };

    const loop = () => {
      update();
      if (running) frame = requestAnimationFrame(loop);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!running) {
            running = true;
            frame = requestAnimationFrame(loop);
          }
        } else {
          running = false;
          cancelAnimationFrame(frame);
          update();
        }
      },
      { root: null, threshold: [0, 0.05, 0.25, 0.5, 0.75, 1], rootMargin: "20% 0px 20% 0px" }
    );

    observer.observe(section);
    update();

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [reduce]);

  let letterIndex = 0;
  return (
    <span ref={sectionRef}>
      <span className="sr-only">{lines.join(" ")}</span>
      {lines.map(line => (
        <span key={line} className="block" aria-hidden="true">
          {line.split("").map((char, i) => {
            const index = letterIndex++;
            return (
              <span key={i} className="tagline-letter"
                ref={el => { lettersRef.current[index] = el; }}>
                {char === " " ? "\u00A0" : char}
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
}

export function TaglineReveal() {
  return (
    <section className="bg-white pb-10 pt-16 md:pb-14 md:pt-24" aria-label="Tagline">
      <div className="mx-auto max-w-[680px] px-5 text-center md:px-8">
        <p className="display text-balance text-4xl leading-tight tracking-tight md:text-5xl lg:text-6xl">
          <RevealLines lines={LINES} />
        </p>
      </div>
    </section>
  );
}