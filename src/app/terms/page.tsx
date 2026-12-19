import type { Metadata } from "next";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms of use for Carbon Sense.",
};

export default function TermsPage() {
  return (
    <div className="legal-page pt-[72px]">
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-2xl px-5 md:px-8">
          <div>
            <h1 className="display text-balance text-4xl text-ink">Terms of use</h1>
            <div className="mt-8 space-y-4 text-pretty leading-relaxed text-muted">
              <p>
                Carbon Sense publishes independent analysis on climate economics and policy. Content
                is for informational purposes and does not constitute investment, legal, or policy
                advice.
              </p>
              <p>
                You may share links and quote brief excerpts with attribution. Reproducing full
                essays or using our brand assets requires prior written permission.
              </p>
              <p>
                External links (including Substack, LinkedIn, and GoFundMe) are governed by the
                terms of those services.
              </p>
              <p>
                Questions:{" "}
                <a
                  className="text-accent underline-offset-4 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:underline"
                  href={`mailto:${site.email}`}
                >
                  {site.email}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
