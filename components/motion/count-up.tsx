"use client";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./use-reduced-motion";

export function CountUp({
  value,
  unit,
  label,
  decimals = 0,
}: {
  value: number;
  unit: string;
  label: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const played = useRef(false);
  const reduced = useReducedMotion();
  const [current, setCurrent] = useState(value);
  const formatted = (number: number) =>
    number.toLocaleString("ja-JP", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
  useEffect(() => {
    if (reduced) {
      setCurrent(value);
      return;
    }
    if (played.current || !ref.current || !window.IntersectionObserver) return;
    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.intersectionRatio >= 0.15)) return;
        played.current = true;
        observer.disconnect();
        const start = performance.now();
        setCurrent(0);
        const tick = (now: number) => {
          const t = Math.min((now - start) / 1500, 1);
          setCurrent(value * (1 - Math.pow(1 - t, 3)));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.15 },
    );
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, reduced]);
  return (
    <span ref={ref} className="count-up">
      <span className="sr-only">
        {label}：{formatted(value)}
        {unit}
      </span>
      <span className="count-label" aria-hidden="true">
        {label}
      </span>
      <span className="count-value" aria-hidden="true">
        <span className="count-space">{formatted(value)}</span>
        <span className="count-current">{formatted(current)}</span>
      </span>
      <span className="count-unit" aria-hidden="true">
        {unit}
      </span>
    </span>
  );
}
