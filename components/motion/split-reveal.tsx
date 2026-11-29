"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { useReducedMotion } from "./use-reduced-motion";

gsap.registerPlugin(SplitText);

export function SplitReveal({ text }: { text: string }) {
  const visual = useRef<HTMLSpanElement>(null);
  const played = useRef(false);
  const previousText = useRef(text);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (previousText.current !== text) {
      previousText.current = text;
      played.current = false;
    }
    const element = visual.current;
    if (!element || reduced || played.current || !window.IntersectionObserver)
      return;
    let disposed = false;
    let split: SplitText | undefined;
    let tween: gsap.core.Tween | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (
          !entries.some(
            (entry) => entry.isIntersecting && entry.intersectionRatio >= 0.15,
          )
        )
          return;
        observer.disconnect();
        void document.fonts.ready.then(() => {
          if (disposed) return;
          played.current = true;
          split = SplitText.create(element, {
            type: "lines,chars",
            tag: "span",
            autoSplit: true,
            aria: "none",
            charsClass: "split-char",
            linesClass: "split-line",
            onSplit(self) {
              tween = gsap.from(self.chars, {
                y: 24,
                opacity: 0,
                duration: 0.6,
                stagger: 0.04,
                ease: "power2.out",
              });
              return tween;
            },
          });
        });
      },
      { threshold: 0.15 },
    );
    observer.observe(element);
    return () => {
      disposed = true;
      observer.disconnect();
      tween?.kill();
      split?.revert();
      split?.kill();
    };
  }, [text, reduced]);
  return (
    <span className="split-root">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" ref={visual} className="split-visual">
        {text}
      </span>
    </span>
  );
}
