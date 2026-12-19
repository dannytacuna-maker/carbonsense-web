"use client";

import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { RevealLines } from "./TaglineReveal";
import { useEffect, useRef, useState } from "react";

const indicators = [
  {
    clip: "card1-emissions",
    label: "Emissions since January 1",
    value: "",
    note: "tCO₂e · estimated year to date",
    detail: "The counter assumes 60.4 billion tonnes of CO₂ equivalent per year, spread evenly across the year. Actual emissions vary throughout the day.",
    slug: "how-much-carbon-am-i-allowed-to-emit",
    link: "Explore personal emissions",
  },
  {
    clip: "card2-warming",
    label: "Warming by 2100",
    value: "~2.6°C",
    note: "Projected under current policies",
    detail: "This projection depends on the policies governments pursue. A global average also hides wide differences in the heat people experience locally.",
    slug: "developing-countries-will-feel-the-heat-of-climate-mortality",
    link: "Explore the health impacts",
  },
  {
    clip: "card3-pathway",
    label: "Closest IPCC pathway",
    value: "SSP2-4.5",
    note: "Middle of the Road",
    detail: "SSP2 describes a world where social and economic trends broadly continue. Researchers use this scenario to explore how different emissions choices could play out.",
    slug: "carbon-budgets-from-concept-to-implementation",
    link: "Explore carbon budgets",
  },
];

function Emissions() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const node = ref.current!;
    const formatter = new Intl.NumberFormat("en", { maximumFractionDigits: 0 });
    const paint = () => {
      const now = new Date();
      const elapsed = now.getTime() - new Date(now.getFullYear(), 0, 1).getTime();
      node.textContent = formatter.format(elapsed * 60_402_739_000 / (365.25 * 86400000));
    };
    let timer: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (entry.isIntersecting) {
        paint();
        timer = window.setInterval(paint, 125);
      }
    });
    paint();
    observer.observe(node);
    return () => { observer.disconnect(); clearInterval(timer); };
  }, []);
  return <span ref={ref}>—</span>;
}

// Only the paper shell is segmented. The live counter and controls each mount once.
function Curl({ depth = 0 }: { depth?: number }) {
  return <span className="signal-fold">
    {depth < 11 && <Curl depth={depth + 1} />}
  </span>;
}

function SignalVideo({ clip, flipped }: { clip: string; flipped: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const base = "/indicators/" + clip;

  useEffect(() => {
    const video = ref.current!;
    if (reduce || flipped) return;
    let visible = false;
    const sync = () => {
      if (visible && !document.hidden) {
        video.play().catch(() => { /* Keep the poster if playback is blocked. */ });
      } else video.pause();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(video);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, [reduce, flipped]);

  return <video ref={ref} className="signal-video" aria-hidden="true"
    src={base + ".mp4"} poster={base + ".jpg"} muted loop playsInline
    preload="none" disablePictureInPicture />;
}

function SignalCard({ index }: { index: number }) {
  const item = indicators[index];
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  return (
    <div className="signal-slot" onKeyDown={e => {
      if (e.key === "Escape" && open) {
        e.currentTarget.querySelector("button")?.focus();
        setOpen(false);
      }
    }}>
      <div className="signal-flight">
        <div className="signal-paper" aria-hidden="true"><Curl /></div>
        <button type="button" className="signal-toggle" aria-expanded={open}
          aria-label={(open ? "Back to figure: " : "Behind the number: ") + item.label}
          onClick={() => setOpen(!open)} />
        <motion.div className="signal-turn" initial={false}
          animate={{ rotateY: open ? 180 : 0 }}
          transition={{ duration: reduce ? 0 : .62, ease: [.22,.72,.18,1] }}>
          <div className="signal-face" aria-hidden={open}>
            <SignalVideo clip={item.clip} flipped={open} />
            <span className="signal-label">{item.label}</span>
            <div className="signal-stat">
              <div className="signal-value display">{item.value || <Emissions />}</div>
              <span className="signal-note">{item.note}</span>
            </div>

            <span className="signal-action">Behind the number <span>+</span></span>
          </div>
          <div className="signal-face signal-back" aria-hidden={!open}>
            <span className="signal-label">{item.label}</span>
            <p>{item.detail}</p>
            <Link href={"/articles/" + item.slug} tabIndex={open ? 0 : -1}>{item.link} ↗</Link>
            <span className="signal-action">Back to the figure <span>−</span></span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

const clamp = (n: number) => Math.min(1, Math.max(0, n));

export function SignalPanel() {
  const root = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const section = root.current!;
    const pane = section.querySelector<HTMLElement>(".signal-pin")!;
    const intro = pane.querySelector<HTMLElement>(".desk-intro")!;
    const slots = [...pane.querySelectorAll<HTMLElement>(".signal-slot")];
    let frame = 0;
    const previous: number[] = [];
    let wasPinned = false;
    function draw() {
      frame = 0;
      const rect = section.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > innerHeight + 20) return;
      const pinned = getComputedStyle(pane).position === "sticky";
      if (pinned !== wasPinned) {
        previous.length = 0;
        wasPinned = pinned;
      }
      const progress = clamp(-rect.top / Math.max(1, rect.height - pane.offsetHeight));
      const runs = slots.map((slot, i) => pinned ? (progress - .025 - i * .19) / .42
        : (innerHeight - slot.getBoundingClientRect().top) / Math.min(innerHeight * .6, 380));
      const lift = (1 - clamp(progress / .34)) ** 2;
      intro.style.transform = pinned ? "translateY(" + lift * pane.offsetHeight * .11 + "px)" : "";
      slots.forEach((slot, i) => {
        const run = Math.max(0, Math.min(1.22, runs[i]));
        if (previous[i] === run) return;
        previous[i] = run;
        const t = clamp(run);
        const u = 1 - t;
        const side = i === 0 || (!pinned && i === 2) ? -1 : 1;
        const dir = pinned && i === 1 ? .35 : side;
        const x = dir * (pinned ? 19 : 10) * u ** 2;
        const y = (pinned ? 90 : 22) * u ** 1.65;
        const style = slot.style;
        style.setProperty("--flight", `translate3d(${x}vw,${y}svh,${Math.sin(Math.PI*t)*85}px) rotateX(${24*u}deg) rotateY(${-dir*60*u**1.5}deg) rotateZ(${-dir*43*u**1.6}deg)`);
        style.setProperty("--bend", (side * 8 * u ** 1.25) + "deg");
        style.setProperty("--reveal", String(clamp((t-.44)/.28)));
        style.setProperty("--paper", String(clamp((.76-t)/.17) * clamp(t*10)));
        style.setProperty("--wash", (clamp((1.22-run)/.6)*165) + "%");
        slot.dataset.landed = String(t > .94);
      });
    }
    function queue() { if (!frame) frame = requestAnimationFrame(draw); }
    draw();
    const resize = new ResizeObserver(queue);
    resize.observe(pane);
    window.addEventListener("resize", queue);
    window.addEventListener("scroll", queue, { passive: true });
    return () => {
      resize.disconnect();
      window.removeEventListener("resize", queue);
      window.removeEventListener("scroll", queue);
      cancelAnimationFrame(frame);
      intro.style.transform = "";
      slots.forEach(slot => { slot.removeAttribute("style"); delete slot.dataset.landed; });
    };
  }, [reduce]);

  return (
    <div className="signal-sequence" ref={root}>
      <div className="signal-pin">
        <div className="desk-intro">
          <h2 className="display"><RevealLines lines={["Climate economics,", "clearly reasoned."]} /></h2>
          <p>Where is climate policy taking us, who pays, and what are the trade-offs?</p>
        </div>
        <div className="signal-grid" onPointerMove={e => {
          if (reduce || e.pointerType !== "mouse") return;
          const box = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty("--gx", e.clientX - box.left + "px");
          e.currentTarget.style.setProperty("--gy", e.clientY - box.top + "px");
        }}>
          {indicators.map((item, index) => <SignalCard key={item.slug} index={index} />)}
        </div>
      </div>
    </div>
  );
}
