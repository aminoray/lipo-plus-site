"use client";
import NextLink from "next/link";
import type { ComponentProps } from "react";
import { usePageTransition } from "@/components/motion/page-transition";
export default function TransitionLink({
  onClick,
  ...props
}: ComponentProps<typeof NextLink>) {
  const navigate = usePageTransition();
  return (
    <NextLink
      {...props}
      onClick={(event) => {
        onClick?.(event);
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          event.currentTarget.hasAttribute("download") ||
          (event.currentTarget.target && event.currentTarget.target !== "_self")
        )
          return;
        const url = new URL(event.currentTarget.href);
        if (
          url.origin !== window.location.origin ||
          url.pathname === window.location.pathname ||
          !["http:", "https:"].includes(url.protocol)
        )
          return;
        if (navigate(url)) event.preventDefault();
      }}
    />
  );
}
