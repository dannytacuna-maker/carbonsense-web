import type { Metadata } from "next";
import { MagneticButton } from "@/components/MagneticButton";
import { Cover, ScrollLine } from "@/components/EditorialMotion";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Support Us",
  description: "Support independent climate-economics writing at Carbon Sense.",
};

const ways = [
  {
    title: "Leave a review",
    body: "A short, honest review encourages others to read Carbon Sense.",
    href: site.reviewForm,
    lead: "Open",
    trailing: "form",
  },
  {
    title: "Subscribe",
    body: "Join the Substack newsletter for new essays as they publish.",
    href: site.substack,
    lead: "Open",
    trailing: "Substack",
  },
  {
    title: "Follow on LinkedIn",
    body: "Follow Carbon Sense on LinkedIn for updates.",
    href: site.linkedIn,
    lead: "Follow",
    trailing: "us",
  },
  {
    title: "Buy us a coffee",
    body: "If you prefer a small one-off contribution, you can always buy us a coffee.",
    href: site.goFundMe,
    lead: "Open",
    trailing: "GoFundMe",
  },
] as const;

export default function SupportPage() {
  return (
    <div className="pt-[72px]">
      <Cover image="/hero/wind.jpg">
        <div>
          <h1 className="display">Support our work</h1>
          <p>Help more people discover independent climate economics writing. Share an essay, leave a review or fund our next piece.</p>
        </div>
      </Cover>
      <div className="support-lines">
        {ways.map(way => (
          <ScrollLine key={way.title}>
            <section>
            <h2 className="display">{way.title}</h2>
            <p>{way.body}</p>
            <MagneticButton href={way.href} external lead={way.lead} trailing={way.trailing} arrow />
            </section>
          </ScrollLine>
        ))}
      </div>
    </div>
  );
}
