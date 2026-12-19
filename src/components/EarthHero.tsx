"use client";

import { useEffect, useRef, useState } from "react";
import { SiteNavigation, SitePointer } from "./Header";

export function EarthHero() {
  const stage = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [intro, setIntro] = useState(true);
  const [reading, setReading] = useState(false);

  useEffect(() => {
    const media = video.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const finish = () => setIntro(false);
    let visible = true;
    const sync = () => {
      if (reduce.matches) finish();
      if (visible && !document.hidden && !reduce.matches) {
        media.play().catch(() => {});
      } else media.pause();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio > 0;
      setReading(!visible && entry.boundingClientRect.top < 0);
      sync();
    }, { threshold: [0, 0.0001] });
    observer.observe(stage.current!);
    if (location.hash || window.scrollY > 0) finish();
    sync();
    const timer = setTimeout(finish, 2700);
    window.addEventListener("keydown", finish, { once: true });
    window.addEventListener("scroll", finish, { once: true });
    document.addEventListener("visibilitychange", sync);
    reduce.addEventListener("change", sync);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
      window.removeEventListener("keydown", finish);
      window.removeEventListener("scroll", finish);
      document.removeEventListener("visibilitychange", sync);
      reduce.removeEventListener("change", sync);

    };
  }, []);

  return (
    <>
      <section id="opening" ref={stage} className="earth-stage" data-intro={intro}>
        <video aria-hidden="true" ref={video} muted loop playsInline preload="metadata"
          poster="/hero/carbon-sense-hero-poster.jpg?v=b2d6bc" disablePictureInPicture
          src="/hero/carbon-sense-hero-reel.mp4?v=a0e17d" />
        <h1 className="display"><span>CARBON</span>{" "}<span>SENSE</span></h1>
        {!reading && <SiteNavigation reading={false} />}
        <div className="earth-copy">
          <p>Independent essays on<br />climate economics.</p>
          <a href="#recent-pieces">Read latest <span aria-hidden>↓</span></a>
        </div>
        {intro && <button className="skip-film" aria-label="Skip introduction"
          onClick={() => setIntro(false)} onAnimationEnd={() => setIntro(false)} />}
      </section>
      <SitePointer intro={intro} />
      {reading && <SiteNavigation reading />}
    </>
  );
}
