"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "./use-reduced-motion";
gsap.registerPlugin(ScrollTrigger);

const fadeSelector =
  ".intro-copy p,.intro-photograph,.product-description,.product-visual,.daily-heading > p,.lifestyle-photo,.product-story-image,.product-story-copy > p,.inner-page-heading > p,.magazine-heading p,.article-heading > p,.article-cover,.about-prose > p,.about-principle-photo,.liposome-figure,.about-belief-label > p,.ambassador-introduction > p,.social-instagram > img,.support-section > p";
const groupSelector =
  ".catalog-grid,.magazine-grid,.about-explore-grid,.guide-link-grid,.ambassador-grid";

export function MotionEffects() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  useEffect(() => {
    const main = document.querySelector("main");
    if (!main || reduced || !window.IntersectionObserver) return;
    const prepared = new Set<Element>();
    const pendingLoads = new Map<HTMLImageElement, () => void>();
    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || entry.intersectionRatio < 0.15) continue;
          const el = entry.target;
          observer.unobserve(el);
          if (el.matches(".motion-reveal")) el.classList.add("is-revealed");
          if (el.matches("[data-draw-line]")) {
            el.classList.add("is-drawn");
            (el as SVGPathElement).style.strokeDashoffset = "0";
          }
          if (el.matches(".button-solid")) {
            el.classList.add("shine-once");
            el.addEventListener(
              "animationend",
              () => el.classList.remove("shine-once"),
              { once: true },
            );
          }
          if (el.matches("[data-ken-burns]")) {
            const img = el as HTMLImageElement;
            const play = () => {
              img.classList.add("ken-burns-played");
              pendingLoads.delete(img);
            };
            if (img.complete) play();
            else {
              pendingLoads.set(img, play);
              img.addEventListener("load", play, { once: true });
            }
          }
        }
      },
      { threshold: 0.15 },
    );
    const watch = (el: Element) => {
      if (prepared.has(el)) return;
      prepared.add(el);
      observer.observe(el);
    };
    const reveal = (el: Element, index?: number) => {
      if (prepared.has(el)) return;
      el.classList.add("motion-reveal");
      if (index !== undefined) {
        el.classList.add("motion-stagger");
        (el as HTMLElement).style.setProperty(
          "--reveal-delay",
          `${index * 0.1}s`,
        );
      }
      watch(el);
    };
    const scan = () => {
      main
        .querySelectorAll(groupSelector)
        .forEach((group) =>
          Array.from(group.children).forEach((el, index) => reveal(el, index)),
        );
      main.querySelectorAll(fadeSelector).forEach((el) => {
        if (!el.parentElement?.closest(".motion-stagger")) reveal(el);
      });
      document
        .querySelectorAll(".button-solid:not([disabled]),[data-ken-burns]")
        .forEach(watch);
      main
        .querySelectorAll<SVGPathElement>("[data-draw-line]")
        .forEach((path) => {
          if (prepared.has(path)) return;
          const length = path.getTotalLength();
          path.style.strokeDasharray = String(length);
          path.style.strokeDashoffset = String(length);
          path.classList.add("line-ready");
          watch(path);
        });
    };
    scan();
    const mutations = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(scan);
    });
    mutations.observe(main, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["disabled"],
    });
    const media = gsap.matchMedia();
    media.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        const backgrounds = main.querySelectorAll<HTMLElement>(
          "[data-parallax-background]",
        );
        backgrounds.forEach((image) => {
          image.classList.add("parallax-enabled");
          gsap.fromTo(
            image,
            { y: -30 },
            {
              y: 30,
              ease: "none",
              scrollTrigger: {
                trigger: image.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
                invalidateOnRefresh: true,
              },
            },
          );
        });
        return () =>
          backgrounds.forEach((image) =>
            image.classList.remove("parallax-enabled"),
          );
      },
    );
    return () => {
      observer.disconnect();
      mutations.disconnect();
      cancelAnimationFrame(frame);
      media.revert();
      pendingLoads.forEach((fn, img) => img.removeEventListener("load", fn));
      prepared.forEach((el) => {
        el.classList.remove(
          "motion-reveal",
          "motion-stagger",
          "is-revealed",
          "shine-once",
          "line-ready",
          "is-drawn",
          "ken-burns-played",
        );
        (el as HTMLElement).style?.removeProperty("--reveal-delay");
        if (el.matches("[data-draw-line]")) {
          (el as SVGPathElement).style.strokeDasharray = "";
          (el as SVGPathElement).style.strokeDashoffset = "";
        }
      });
    };
  }, [pathname, reduced]);
  return null;
}
