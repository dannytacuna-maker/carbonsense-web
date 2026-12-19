import Link from "next/link";
import { MagneticButton } from "@/components/MagneticButton";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-5 pt-[72px] text-center md:px-8">
      <p className="mono text-xs uppercase tracking-[0.18em] text-accent">404</p>
      <h1 className="display mt-3 max-w-lg text-balance text-4xl text-ink md:text-5xl">
        This page is not on the map
      </h1>
      <p className="mt-4 max-w-md text-pretty text-muted">
        The link may be outdated, or the piece may have moved. Head home or browse the latest essays.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <MagneticButton href="/" lead="Back" trailing="home" arrow />
        <Link
          href="/articles"
          className="text-sm font-semibold text-ink transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-accent"
        >
          Browse articles
        </Link>
      </div>
    </div>
  );
}
