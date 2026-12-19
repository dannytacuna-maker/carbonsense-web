import { MagneticButton } from "@/components/MagneticButton";
import type { Metadata } from "next";
import { ArticleIndex } from "@/components/ArticleIndex";
import { articles, formatDate, site } from "@/lib/content";
import { coverFor } from "@/lib/cover";

export const metadata: Metadata = {
  title: "All articles",
  description: "Essays on climate economics, energy markets and policy.",
};

export default function ArticlesPage() {
  const entries = articles.map(a => ({
    slug: a.slug, readTime: a.readTime, title: a.title, deck: a.deck, date: formatDate(a.date),
    byline: a.authors.map(author => author.name).join(" · "), image: coverFor(a),
  }));
  return (
    <div className="archive edition-page">
      <div className="archive-heading">
        <h1 className="display">All articles</h1>
        <p>Essays on carbon markets, energy policy and the economics of a changing climate.</p>
      </div>
      <ArticleIndex entries={entries} />
      <section className="archive-subscribe">
        <h2 className="display">Get the next essay in your inbox</h2>
        <p>Subscribe to Carbon Sense for weekly essays on climate policy, energy markets and the economics behind them.</p>
        <MagneticButton href={site.substack} external lead="Subscribe" trailing="on Substack" arrow />
      </section>
    </div>
  );
}
