"use client";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap } from "gsap";

const TransitionContext = createContext<(url: URL) => boolean>(() => false);
export const usePageTransition = () => useContext(TransitionContext);
export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const overlay = useRef<HTMLDivElement>(null);
  const pending = useRef<{ path: string; url: string } | null>(null);
  const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const frame = useRef(0);
  const timeline = useRef<gsap.core.Tween | null>(null);
  const reset = useCallback(() => {
    clearTimeout(timeout.current);
    cancelAnimationFrame(frame.current);
    pending.current = null;
    timeline.current?.kill();
    if (overlay.current) {
      gsap.set(overlay.current, { scaleX: 0 });
      overlay.current.style.pointerEvents = "none";
    }
  }, []);
  const navigate = useCallback(
    (url: URL) => {
      if (
        !overlay.current ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        !Element.prototype.animate
      )
        return false;
      if (pending.current) return true;
      const base = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");
      if (
        base &&
        !(url.pathname === base || url.pathname.startsWith(`${base}/`))
      )
        return false;
      const path = url.pathname.slice(base.length) || "/";
      pending.current = { path: path.replace(/\/$/, ""), url: url.href };
      overlay.current.style.pointerEvents = "auto";
      timeline.current = gsap.fromTo(
        overlay.current,
        { scaleX: 0, transformOrigin: "left center" },
        {
          scaleX: 1,
          duration: 0.3,
          ease: "power2.inOut",
          onComplete: () => {
            if (!pending.current) return;
            try {
              router.push(`${path}${url.search}${url.hash}`);
            } catch {
              window.location.assign(url.href);
            }
            timeout.current = setTimeout(() => {
              if (pending.current) window.location.assign(pending.current.url);
            }, 8000);
          },
        },
      );
      return true;
    },
    [router],
  );
  useEffect(() => {
    if (
      !pending.current ||
      pathname.replace(/\/$/, "") !== pending.current.path
    )
      return;
    clearTimeout(timeout.current);
    // The new route has committed. Two frames allow its layout to settle.
    frame.current = requestAnimationFrame(() => {
      frame.current = requestAnimationFrame(() => {
        // Reset a newly pushed page while it is still covered. Popstate never
        // enters this path, so the browser's Back/Forward scroll is preserved.
        const hash = pending.current ? new URL(pending.current.url).hash : "";
        const anchor = hash
          ? document.getElementById(decodeURIComponent(hash.slice(1)))
          : null;
        if (anchor) anchor.scrollIntoView({ behavior: "instant" });
        else window.scrollTo({ top: 0, behavior: "instant" });
        timeline.current = gsap.to(overlay.current, {
          scaleX: 0,
          transformOrigin: "right center",
          duration: 0.3,
          ease: "power2.inOut",
          onComplete: () => {
            pending.current = null;
            if (overlay.current) overlay.current.style.pointerEvents = "none";
          },
        });
      });
    });
  }, [pathname]);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onPreference = () => {
      if (preference.matches && pending.current) {
        const target = pending.current.url;
        reset();
        window.location.assign(target);
      }
    };
    window.addEventListener("popstate", reset);
    window.addEventListener("pageshow", reset);
    preference.addEventListener("change", onPreference);
    return () => {
      window.removeEventListener("popstate", reset);
      window.removeEventListener("pageshow", reset);
      preference.removeEventListener("change", onPreference);
      reset();
    };
  }, [reset]);
  return (
    <TransitionContext.Provider value={navigate}>
      {children}
      <div className="page-transition-band" ref={overlay} aria-hidden="true" />
    </TransitionContext.Provider>
  );
}
