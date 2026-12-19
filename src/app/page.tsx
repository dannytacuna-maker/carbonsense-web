import { RecentPieces, People } from "@/components/HomeShowcase";
import { EarthHero } from "@/components/EarthHero";
import { SignalPanel } from "@/components/SignalPanel";
import { MagneticButton } from "@/components/MagneticButton";
import { TaglineReveal } from "@/components/TaglineReveal";
import { articles, authors, site } from "@/lib/content";


export default function HomePage() {
  const latest = articles.slice(0, 6).map(({ slug, image, title, readTime, authors }) => ({
    slug, image, title, readTime, byline: authors.map(a => a.name).join(" · "),
  }));
  const people = authors.map(({ slug, name, avatar, role, bio }) => ({ slug, name, avatar, role, bio }));

  return (
    <div className="home-edition">
      <EarthHero />
      <section className="observatory" aria-label="Climate indicators">
        <SignalPanel />
      </section>

      <RecentPieces stories={latest} />
      <TaglineReveal />
      <People people={people} />

      <section className="bg-white py-20">
        <div className="mx-auto max-w-3xl px-5 text-center md:px-8">
          <h2 className="display text-3xl text-ink md:text-4xl">Stay with the work</h2>
          <p className="mt-4 text-muted">
            Weekly essays on carbon pricing, energy markets, and the tools of climate economics.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <MagneticButton href={site.substack} external lead="Subscribe" trailing="now" arrow />
            <MagneticButton href="/support" variant="ghost" lead="Support" trailing="us" arrow />
          </div>
        </div>
      </section>
    </div>
  );
}
