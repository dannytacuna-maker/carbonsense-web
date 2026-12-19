"use client";

import Image from "next/image";

type ExpertPortraitProps = {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  hoverScale?: boolean;
  objectPosition?: "center" | "bottom";
};

export function ExpertPortrait({
  src,
  alt,
  sizes,
  priority = false,
  className = "",
  hoverScale = false,
  objectPosition = "center",
}: ExpertPortraitProps) {
  const positionClass =
    objectPosition === "bottom" ? "object-contain object-bottom" : "object-contain object-center";

  return (
    <div className={`portrait-reveal relative h-full w-full ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={`portrait-reveal-img ${positionClass} ${
          hoverScale ? "group-hover:scale-[1.02]" : ""
        }`}
      />
    </div>
  );
}
