"use client";

import { motion, useReducedMotion, useSpring } from "motion/react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { navLinks } from "@/lib/content";
import { CarbonLogo } from "./CarbonLogo";

export function SiteNavigation({ reading }: { reading: boolean }) {
  const path = usePathname();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function close(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    const dismiss = () => setOpen(false);
    window.addEventListener("keydown", close);
    window.addEventListener("scroll", dismiss, { once: true });
    return () => {
      window.removeEventListener("keydown", close);
      window.removeEventListener("scroll", dismiss);
    };
  }, [open]);

  return (
    <motion.header initial={reading && path === "/" && !reduce ? { y: "-100%" } : false}
      animate={{ y: 0 }} transition={{ duration: reduce ? 0 : .42, ease: [0.22, 1, 0.36, 1] }}
      className={reading ? "reading-bar" : "film-nav"}>
      {reading && (
        <Link className="reading-brand display" href={path === "/" ? "#opening" : "/"} aria-label="Carbon Sense home">
          <CarbonLogo size={32} /> Carbon Sense
        </Link>
      )}
      <button ref={trigger} type="button" aria-expanded={open} aria-controls="home-links"
        onClick={() => setOpen(!open)}>
        {open ? "Close −" : "Menu +"}
      </button>
      <motion.nav initial={open && !reduce ? { y: -10, opacity: .4 } : false} animate={{ opacity: 1, y: 0 }}
        key={open ? "expanded" : "closed"}
        transition={{ duration: reduce ? 0 : .25 }} id="home-links" data-open={open} aria-label="Primary">
        {navLinks.map(({ href, label }) => <Link key={href} href={href} onClick={() => setOpen(false)}
          aria-current={path === href || path.startsWith(href + "/") ? "page" : undefined}>{label}</Link>)}
      </motion.nav>
    </motion.header>
  );
}

const follow = { stiffness: 1500, damping: 58, mass: 0.55 };

export function SitePointer({ intro = false }: { intro?: boolean }) {
  const x = useSpring(0, follow);
  const y = useSpring(0, follow);
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pointer = dot.current!;
    // Keep the mark centered until the first real mouse position is known.
    x.jump(window.innerWidth / 2);
    y.jump(window.innerHeight / 2);
    const root = document.documentElement;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    const hide = () => {
      delete root.dataset.filmPointer;
      delete pointer.dataset.visible;
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !fine.matches || reduce.matches) return hide();
      if (pointer.dataset.visible) {
        x.set(event.clientX);
        y.set(event.clientY);
      } else {
        x.jump(event.clientX);
        y.jump(event.clientY);
      }
      pointer.dataset.visible = "true";
      root.dataset.filmPointer = "true";
    };
    const sync = () => { if (!fine.matches || reduce.matches) hide(); };
    window.addEventListener("pointermove", move);
    window.addEventListener("blur", hide);
    root.addEventListener("pointerleave", hide);
    reduce.addEventListener("change", sync);
    fine.addEventListener("change", sync);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("blur", hide);
      root.removeEventListener("pointerleave", hide);
      reduce.removeEventListener("change", sync);
      fine.removeEventListener("change", sync);
      hide();
    };
  }, [x, y]);

  return (
      <motion.div ref={dot} style={{ x, y }} className="film-pointer" data-intro={intro} aria-hidden="true">
        <div className="pointer-shape">
          <CarbonLogo size={72} />
          <span className="pointer-core" />
        </div>
      </motion.div>
  );
}

export function Header() {
  const path = usePathname();
  return path === "/" ? null : <><SiteNavigation reading /><SitePointer /></>;
}
