"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArticleCard } from "@/components/ArticleCard";
import { ExpertPortrait } from "@/components/ExpertPortrait";
import { ProfileCopy } from "@/components/ExpertProfileParts";
import { SectionHeading } from "@/components/SectionHeading";
import type { Article, Author } from "@/lib/types";

type ExpertProfileViewProps = {
  author: Author;
  articles?: Article[];
};

function ExpertArticles({ firstName, articles }: { firstName: string; articles: Article[] }) {
  return (
    <section className="border-t border-[var(--line)] bg-elevated py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          title={`Articles by ${firstName}`}
          description={
            articles.length === 1
              ? "One piece published on Carbon Sense."
              : `${articles.length} pieces published on Carbon Sense.`
          }
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {articles.map((article, i) => (
            <ArticleCard key={article.slug} article={article} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function ExpertProfileView({
  author,
  articles = [],
}: ExpertProfileViewProps) {
  const reduce = useReducedMotion();
  const firstName = author.name.split(" ")[0];

  return (
    <div className="pt-[72px]">
      <section className="expert-spread">
        <motion.div
          className="expert-copy"
          initial={false}
          whileInView={reduce ? undefined : { opacity: [.65, 1] }} viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <ProfileCopy author={author} />
        </motion.div>

        <motion.div
          className="expert-picture group"
          initial={false}
          whileInView={reduce ? undefined : { clipPath: ["inset(0 0 15%)", "inset(0 0 0%)"] }} viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <ExpertPortrait
            src={author.portfolioAvatar ?? author.avatar}
            alt={author.name}
            priority
            objectPosition="bottom"
            sizes="(max-width:768px) 95vw, 760px"
          />
        </motion.div>
      </section>

      {articles.length > 0 ? (
        <ExpertArticles firstName={firstName} articles={articles} />
      ) : null}
    </div>
  );
}
