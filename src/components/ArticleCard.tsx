"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { coverFor } from "@/lib/cover";
import type { Article } from "@/lib/types";

type ArticleCardProps = {
  article: Article;
  index?: number;
  surface?: "light" | "dark";
};

export function ArticleCard({ article, index = 0, surface }: ArticleCardProps) {
  const reduce = useReducedMotion();
  return (
    <motion.article initial={false}
      whileInView={reduce ? undefined : { y: [16, 0] }}
      viewport={{ once: true }}
      transition={{ duration: .48, delay: index * .04, ease: [0.22, 1, 0.36, 1] }}>
      <Link href={`/articles/${article.slug}`} className="essay-card" data-dark={surface === "dark"} data-cue="read">
        <div className="card-art">
          <Image src={coverFor(article)} fill alt="" sizes="(max-width: 768px) 90vw, 33vw" />
        </div>
        <h3 className="display">{article.title}</h3>
        <p>{article.authors.map(author => author.name).join(" · ")} · {article.readTime} min read</p>
      </Link>
    </motion.article>
  );
}
