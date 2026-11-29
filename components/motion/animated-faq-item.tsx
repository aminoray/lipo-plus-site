"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "./use-reduced-motion";
export function AnimatedFaqItem({
  question,
  children,
}: {
  question: string;
  children: ReactNode;
}) {
  const root = useRef<HTMLDetailsElement>(null);
  const animation = useRef<Animation | null>(null);
  const targetOpen = useRef(false);
  const reduced = useReducedMotion();
  useEffect(() => () => animation.current?.cancel(), []);
  useEffect(() => {
    if (reduced && animation.current) {
      animation.current.cancel();
      animation.current = null;
      if (root.current) {
        root.current.open = targetOpen.current;
        root.current.style.overflow = "";
        delete root.current.dataset.expanding;
      }
    }
  }, [reduced]);
  return (
    <details
      className="faq-item"
      ref={root}
      onToggle={(event) => {
        if (!animation.current) targetOpen.current = event.currentTarget.open;
      }}
    >
      <summary
        onClick={(event) => {
          const el = root.current;
          if (!el || reduced || !el.animate) return;
          event.preventDefault();
          const start = el.getBoundingClientRect().height;
          targetOpen.current = animation.current
            ? !targetOpen.current
            : !el.open;
          animation.current?.cancel();
          el.style.overflow = "hidden";
          el.open = true;
          const summary = event.currentTarget;
          const style = getComputedStyle(el);
          const border =
            parseFloat(style.borderTopWidth) +
            parseFloat(style.borderBottomWidth);
          const end = targetOpen.current
            ? el.scrollHeight + border
            : summary.getBoundingClientRect().height + border;
          const active = el.animate(
            [{ height: `${start}px` }, { height: `${end}px` }],
            { duration: 250, easing: "ease-out" },
          );
          animation.current = active;
          el.dataset.expanding = String(targetOpen.current);
          active.onfinish = () => {
            el.open = targetOpen.current;
            el.style.overflow = "";
            delete el.dataset.expanding;
            animation.current = null;
          };
        }}
      >
        <span className="question-mark">Q.</span>
        <span>{question}</span>
        <span className="faq-icon" aria-hidden="true" />
      </summary>
      <div className="faq-answer">{children}</div>
    </details>
  );
}
