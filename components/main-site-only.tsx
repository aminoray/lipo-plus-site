"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Test pages have their own navigation and must not inherit storefront chrome. */
export function MainSiteOnly({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/design-test" || pathname.startsWith("/design-test/")) return null;
  return children;
}
