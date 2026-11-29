"use client";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./use-reduced-motion";

export function Typewriter({ text }: { text: string }) {
  const root = useRef<HTMLSpanElement>(null);
  const played = useRef(false);
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(text);
  const [typing, setTyping] = useState(false);
  useEffect(() => {
    if (reduced) {
      setVisible(text);
      setTyping(false);
      return;
    }
    if (
      played.current ||
      !root.current ||
      !window.IntersectionObserver ||
      !Intl.Segmenter
    )
      return;
    const chars = [
      ...new Intl.Segmenter("ja", { granularity: "grapheme" }).segment(text),
    ].map((part) => part.segment);
    let timer: ReturnType<typeof setInterval> | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.intersectionRatio >= 0.15)) return;
        observer.disconnect();
        played.current = true;
        setVisible("");
        setTyping(true);
        let index = 0;
        timer = setInterval(() => {
          index += 1;
          setVisible(chars.slice(0, index).join(""));
          if (index >= chars.length) {
            clearInterval(timer);
            setTyping(false);
          }
        }, 80);
      },
      { threshold: 0.15 },
    );
    observer.observe(root.current);
    return () => {
      observer.disconnect();
      clearInterval(timer);
    };
  }, [text, reduced]);
  return (
    <span className={`typewriter${typing ? " is-typing" : ""}`} ref={root}>
      <span className="sr-only">{text}</span>
      <span className="typewriter-space" aria-hidden="true">
        {text}
        <i />
      </span>
      <span className="typewriter-visual" aria-hidden="true">
        {visible}
        <i className="typewriter-cursor" />
      </span>
    </span>
  );
}
