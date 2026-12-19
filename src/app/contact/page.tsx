import type { Metadata } from "next";
import { Cover, ScrollLine } from "@/components/EditorialMotion";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Carbon Sense.",
};

export default function ContactPage() {
  return (
    <div className="pt-[72px]">
      <Cover image="/hero/city.jpg">
        <div>
          <h1 className="display">Get in touch</h1>
          <p>Send us your questions about an essay, feedback on our methods or ideas for working together.</p>
        </div>
      </Cover>
      <section className="contact-lines">
        <ScrollLine><a href={`mailto:${site.email}`}>{site.email} <span>↗</span></a></ScrollLine>
        <ScrollLine><a href={site.linkedIn} target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a></ScrollLine>
      </section>
    </div>
  );
}
