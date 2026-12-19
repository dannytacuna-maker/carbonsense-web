"use client";

import { animate, motion, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import type { Article, Author } from "@/lib/types";

type Story = Pick<Article, "slug" | "image" | "title" | "readTime"> & { byline: string };
type Person = Pick<Author, "slug" | "name" | "role" | "avatar" | "bio">;

function navigate(event: KeyboardEvent, change: (step: number) => void) {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
    event.preventDefault();
    change(event.key === "ArrowRight" ? 1 : -1);
  }
}

const wrap = (value: number, count: number) => ((value % count) + count) % count;

function StoryPanel({ story, index, count, position, select }: {
  story: Story;
  index: number;
  count: number;
  position: MotionValue<number>;
  select: () => void;
}) {
  // The axis is between the reader and the cards. Wrap on the hidden side.
  const transform = useTransform(position, value => {
    const distance = wrap(index - value + count / 2, count) - count / 2;
    return `rotateY(${-18 * distance}deg)`;
  });
  return (
    <motion.article className="cylinder-panel" style={{ transform }}
      aria-roledescription="slide" aria-label={`${index + 1} of ${count}`}>
      <Link prefetch={false} href={`/articles/${story.slug}`} draggable={false}
        className="cylinder-link" data-cue="read"
        onFocus={event => { if (event.currentTarget.matches(":focus-visible")) select(); }}>
        <Image src={story.image} alt="" draggable={false} fill
          sizes="(max-width: 600px) 72vw, (max-aspect-ratio: 2/3) 64vw, (orientation: portrait) 40vw, (max-width: 820px) 40vw, (max-width: 1150px) 28vw, 23vw" />
        <span className="cylinder-meta">{story.byline}</span>
        <h3 className="display">{story.title}</h3>
        <span className="cylinder-time">{story.readTime} min read <span aria-hidden>↗</span></span>
      </Link>
    </motion.article>
  );
}

export function RecentPieces({ stories }: { stories: Story[] }) {
  const count = stories.length;
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const position = useMotionValue(0);
  const target = useRef(0);
  const drag = useRef<{ id: number; x: number; y: number; origin: number; pitch: number } | null>(null);
  const suppressClick = useRef(false);

  function settle(next: number) {
    target.current = next;
    setIndex(wrap(next, count));
    position.stop();
    if (reduce) position.set(next);
    else animate(position, next, { type: "spring", stiffness: 190, damping: 27, restDelta: .001 });
  }

  function release(event: PointerEvent<HTMLDivElement>) {
    const start = drag.current;
    if (!start || event.pointerId !== start.id) return;
    drag.current = null;
    delete event.currentTarget.dataset.dragging;
    if (!suppressClick.current || event.type === "pointercancel") return settle(target.current);
    const offset = (start.x - event.clientX) / start.pitch;
    const steps = Math.abs(offset) > .14 ? Math.sign(offset) * Math.max(1, Math.round(Math.abs(offset))) : 0;
    settle(Math.round(start.origin) + steps);
  }

  return (
    <section id="recent-pieces" aria-labelledby="recent-title" aria-roledescription="carousel"
      onKeyDown={event => navigate(event, step => {
        const link = (event.target as Element).closest(".cylinder-link");
        if (link) {
          const links = event.currentTarget.querySelectorAll<HTMLAnchorElement>(".cylinder-link");
          links[wrap(index + step, count)].focus({ preventScroll: true });
        } else settle(target.current + step);
      })}>
      <h2 className="display" id="recent-title">Recent pieces</h2>
      <Link href="/articles" className="cylinder-all">All articles ↗</Link>
      <div className="cylinder-stage"
        onPointerDown={event => {
          if (!event.isPrimary || event.button !== 0) return;
          suppressClick.current = false;
          const panel = event.currentTarget.querySelector<HTMLElement>(".cylinder-panel")!;
          drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY,
            origin: position.get(), pitch: panel.offsetWidth / .91 };
        }}
        onPointerMove={event => {
          const start = drag.current;
          if (!start || start.id !== event.pointerId) return;
          const dx = start.x - event.clientX;
          if (!suppressClick.current) {
            if (Math.abs(dx) < 7 || Math.abs(dx) < Math.abs(start.y - event.clientY)) return;
            event.currentTarget.setPointerCapture(start.id);
            event.currentTarget.dataset.dragging = "true";
            suppressClick.current = true;
            position.stop();
          }
          if (!reduce) position.set(start.origin + dx / start.pitch);
        }}
        onPointerUp={release} onPointerCancel={release}
        onPointerLeave={event => { if (!suppressClick.current && event.pointerType === "mouse") drag.current = null; }}
        onClickCapture={event => {
          if (event.detail && suppressClick.current) {
            event.preventDefault();
            event.stopPropagation();
          }
        }}>
        {stories.map((story, i) => <StoryPanel key={story.slug} story={story} index={i}
          count={count} position={position} select={() => {
            const delta = wrap(i - target.current + count / 2, count) - count / 2;
            settle(target.current + delta);
          }} />)}
      </div>
      <div className="cylinder-controls">
        <button type="button" aria-label="Previous essay" onClick={() => settle(target.current - 1)}>←</button>
        <button type="button" aria-label="Next essay" onClick={() => settle(target.current + 1)}>→</button>
      </div>
      <p className="sr-only" aria-live="polite" aria-atomic="true">{index + 1} of {count}. {stories[index].title}</p>
    </section>
  );
}

export function People({ people }: { people: Person[] }) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const person = people[index];

  return (
    <section id="who-we-are" aria-labelledby="people-title">
      <div className="people-heading">
        <h2 className="display" id="people-title">Who we are</h2>
        <p>We’re seven economists who met during a master’s in the economics of climate change and energy.</p>
      </div>
      <div className="portrait-line" role="group" aria-label="Select an economist">
        {people.map((item, i) => {
          const selected = index === i;
          return (
            <motion.button type="button" key={item.slug} aria-pressed={selected}
              aria-label={item.name} aria-controls="person-detail"
              onPointerEnter={e => { if (e.pointerType === "mouse") setIndex(i); }}
              onFocus={() => setIndex(i)} onClick={() => setIndex(i)}
              whileTap={reduce ? undefined : { scale: .97 }}
              onKeyDown={e => navigate(e, step => {
                const next = (i + step + people.length) % people.length;
                e.currentTarget.parentElement?.querySelectorAll("button")[next].focus();
              })}>
              <span className="portrait-window">
                {selected && <motion.span className="portrait-light"
                  layoutId={reduce ? undefined : "portrait-light"}
                  transition={{ type: "spring", stiffness: 340, damping: 34 }} />}
                <motion.span className="portrait-cutout" initial={false}
                  animate={{ scale: selected && !reduce ? 1.09 : 1 }}
                  transition={{ duration: reduce ? 0 : .45, ease: [0.22, 1, 0.36, 1] }}>
                  <Image src={item.avatar} alt="" fill sizes="(max-width: 760px) 25vw, 15vw" />
                </motion.span>
              </span>
              <span className="portrait-name">{item.name.split(" ")[0]}</span>
            </motion.button>
          );
        })}
      </div>
      <div id="person-detail" aria-live="polite" aria-atomic="true">
        <motion.div key={person.slug} className="person-copy"
          initial={reduce ? false : { opacity: .25, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : .36, ease: [0.22, 1, 0.36, 1] }}>
          <div>
            <h3 className="display">{person.name}</h3>
            <p>{person.role}</p>
          </div>
          <p>{person.bio}</p>
        </motion.div>
        <Link href={`/experts/${person.slug}`} className="profile-link"
          aria-label={`View ${person.name}’s profile`}>View profile <span aria-hidden>↗</span></Link>
      </div>
    </section>
  );
}
