"use client";

import { useRef, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { CarbonLogo } from "./CarbonLogo";

const ease = [0.22, 1, 0.36, 1] as const;

export function RouteCurtain() {
  const path = usePathname();
  const reduce = useReducedMotion();
  return (
    <AnimatePresence initial={false}>
      {path !== "/" && (
        <motion.div key={path} aria-hidden className="route-curtain"
          initial={{ y: "0%" }} animate={{ y: "-100%" }}
          transition={{ delay: reduce ? 0 : .12, duration: reduce ? 0 : .46, ease }}>
          <CarbonLogo size={60} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Cover({ image, children }: { image: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  return (
    <header className="edition-cover" ref={ref}>
      <motion.div className="cover-image" style={{ y: reduce ? 0 : y }}>
        <Image src={image} alt="" fill sizes="100vw" preload />
      </motion.div>
      {children}
    </header>
  );
}

export function ScrollWordmark() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["48%", "0%"]);
  return (
    <div ref={ref} className="footer-sign" aria-hidden>
      <motion.div className="display" style={{ y: reduce ? 0 : y }}>CARBON SENSE</motion.div>
    </div>
  );
}

export function ScrollLine({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.66"] });
  const scaleX = useTransform(scrollYProgress, [0, 1], [.02, 1]);
  return (
    <div className="scroll-line" ref={ref}>
      <motion.span aria-hidden style={{ scaleX: reduce ? 1 : scaleX }} />
      {children}
    </div>
  );
}
