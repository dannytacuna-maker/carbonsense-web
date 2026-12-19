import type { Metadata } from "next";
import { AboutStory } from "@/components/AboutStory";
import { People } from "@/components/HomeShowcase";
import { Cover } from "@/components/EditorialMotion";
import { authors } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description: "Making sense of the economics of climate change.",
};

export default function AboutPage() {
  const people = authors.map(({ slug, name, avatar, role, bio }) => ({ slug, name, avatar, role, bio }));
  return (
    <div className="pt-[72px]">
      <Cover image="/hero/carbon-sense-hero-poster.jpg">
        <div><h1 className="display">Making sense of the economics of climate change</h1></div>
      </Cover>
      <section className="about-copy">
        <h2 className="display">Our story</h2>
        <AboutStory />
      </section>
      <People people={people} />
    </div>
  );
}
