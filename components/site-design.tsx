"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Keep the comparison gallery independent of the adopted storefront theme. */
export function SiteDesign({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const comparison =
    pathname === "/design-test" || pathname.startsWith("/design-test/") || pathname === "/lp" || pathname.startsWith("/lp/");
  return (
    <div className={comparison ? undefined : "site-design-d"}>{children}</div>
  );
}
