"use client";

import { useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";

const HEADER_H = 72;

export function useOverDarkSlab(pathname: string) {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [overDarkSlab, setOverDarkSlab] = useState(false);
  const onArticlesLibrary = pathname === "/articles";
  const solidRef = useRef(false);
  const darkRef = useRef(false);
  const frameRef = useRef(0);

  const sync = (y: number) => {
    const nextSolid = y > 16;
    if (nextSolid !== solidRef.current) {
      solidRef.current = nextSolid;
      setSolid(nextSolid);
    }

    let nextDark = onArticlesLibrary;
    if (!onArticlesLibrary) {
      const section =
        document.getElementById("recent-pieces") ??
        document.getElementById("articles-library");
      if (section) {
        const rect = section.getBoundingClientRect();
        nextDark = rect.top < HEADER_H && rect.bottom > 0;
      } else {
        nextDark = false;
      }
    }

    if (nextDark !== darkRef.current) {
      darkRef.current = nextDark;
      setOverDarkSlab(nextDark);
    }
  };

  useMotionValueEvent(scrollY, "change", (y) => {
    cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => sync(y));
  });

  useEffect(() => {
    sync(window.scrollY);
    const onResize = () => sync(window.scrollY);
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener("resize", onResize);
    };
  }, [pathname, onArticlesLibrary]);

  return {
    solid,
    dark: overDarkSlab || onArticlesLibrary,
  };
}
