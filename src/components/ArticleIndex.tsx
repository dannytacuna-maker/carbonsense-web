"use client";

import { type CSSProperties, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

type Entry = { slug: string; title: string; byline: string; date: string; image: string; deck: string; readTime: number };
const number = (value: number) => String(value).padStart(2, "0");

export function ArticleIndex({ entries }: { entries: Entry[] }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const entry = entries[active];
  const transition = { duration: reduce ? 0 : .55, ease: [.22, .75, .18, 1] as const };

  return (
    <section className="spread" aria-label="Article archive">
      <div className="spread-copy">
        <div className="spread-top">
          <span>{number(active + 1)} / {number(entries.length)}</span>
          <span>{entry.date} · {entry.readTime} min read</span>
        </div>
        <div className="spread-center" aria-live="polite">
          <motion.div key={entry.slug} initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }} transition={transition}>
            <h2 className="display">{entry.title}</h2>
            <p>{entry.byline}</p>
          </motion.div>
          <Link prefetch={false} className="spread-read" href={`/articles/${entry.slug}`}>Read article ↗</Link>
        </div>
        <p className="spread-deck">{entry.deck}</p>
      </div>
      <div className="strips" style={{ "--count": entries.length } as CSSProperties}>
        {entries.map((item, index) => {
          const open = active === index;
          return (
            <motion.a key={item.slug} href={`/articles/${item.slug}`}
              aria-label={open ? "Read " + item.title : "Preview " + item.title}
              data-open={open} data-cue={open ? "read" : undefined}
              initial={false} animate={{ flexGrow: open ? 1 : 0 }} transition={transition}
              onPointerMove={event => {
                if (event.pointerType === "mouse" && !open) setActive(index);
              }}
              onFocus={event => { if (event.currentTarget.matches(":focus-visible")) setActive(index); }}
              onClick={event => {
                if (!open && !event.metaKey && !event.ctrlKey && !event.shiftKey) {
                  event.preventDefault();
                  setActive(index);
                }
              }}>
              <Image src={item.image} alt="" fill sizes="(max-width: 760px) 100vw, (orientation: portrait) 100vw, (max-height: 530px) 100vw, 48vw" />
              <span className="strip-label" aria-hidden="true"><b>{number(index + 1)}</b><span>{item.title}</span></span>
              <span className="strip-details" aria-hidden="true">
                <small>{item.date} · {item.readTime} min read</small>
                <strong className="display">{item.title}</strong>
                <span>{item.byline}</span>
                <span>Read article ↗</span>
              </span>
            </motion.a>
          );
        })}
      </div>
    </section>
  );
}
