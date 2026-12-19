import { Cover } from "./EditorialMotion";
import { coverFor } from "@/lib/cover";
import Image from "next/image";
import Link from "next/link";
import { getAuthor } from "@/lib/content";
import type { Article } from "@/lib/types";

function formatArticleDate(iso: string) {
  const d = new Date(iso + "T12:00:00");
  return d.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function ArticleAuthors({ authors }: { authors: Article["authors"] }) {
  return (
    <span className="meta-item inline-flex items-start gap-2">
      <span className="meta-label pt-1">By</span>
      <span className="authors-list flex flex-col gap-1.5">
        {authors.map((a, i) => {
          const profile = a.slug ? getAuthor(a.slug) : undefined;
          const avatar = a.avatar ?? profile?.avatar;
          const name = a.name;
          const href = a.slug ? `/experts/${a.slug}` : undefined;

          return (
            <span key={`${name}-${i}`} className="author-item inline-flex items-center gap-2">
              {avatar ? (
                <Image
                  src={avatar}
                  alt=""
                  width={28}
                  height={28}
                  className="meta-avatar h-7 w-7 rounded-full object-cover"
                />
              ) : null}
              {href ? (
                <Link href={href} className="font-medium text-white underline hover:underline">
                  {name}
                </Link>
              ) : (
                <span className="font-medium text-white">{name}</span>
              )}
            </span>
          );
        })}
      </span>
    </span>
  );
}

export function ArticlePageHeader({ article }: { article: Article }) {
  return (
    <Cover image={coverFor(article)}>
      <Link href="/articles" className="cover-back">← All articles</Link>
      <div>
        <h1 className="display">{article.title}</h1>
        <p>{article.deck}</p>
        <div className="cover-meta">
          <ArticleAuthors authors={article.authors} />
          <time dateTime={article.date}>{formatArticleDate(article.date)}</time>
          <span>{article.readTime} min read</span>
        </div>
      </div>
    </Cover>
  );
}
