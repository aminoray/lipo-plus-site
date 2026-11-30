"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

const movedAnchors = [
  "approach-title",
  "principle-01",
  "principle-02",
  "principle-03",
  "liposome-title",
];

/** Keep shared About fragment links pointing to their relocated content. */
export function AboutLegacyAnchors() {
  const router = useRouter();
  useEffect(() => {
    const followMovedSection = () => {
      const hash = window.location.hash;
      if (movedAnchors.includes(hash.slice(1))) {
        router.replace(`/features/${hash}`);
      }
    };
    followMovedSection();
    window.addEventListener("hashchange", followMovedSection);
    return () => window.removeEventListener("hashchange", followMovedSection);
  }, [router]);

  // With JavaScript disabled, old links land beside the new features-page card.
  return movedAnchors.map((id) => (
    <span id={id} key={id} className="about-moved-anchor" aria-hidden="true" />
  ));
}
