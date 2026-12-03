"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Comparison and landing pages provide their own navigation. */
export function MainSiteOnly({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/design-test" || pathname.startsWith("/design-test/") || pathname === "/lp" || pathname.startsWith("/lp/")) return null;
  return children;
}
