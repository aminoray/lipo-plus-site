"use client";

import { ExternalLinkIcon } from "@/components/external-link-icon";
import { useEffect, useState, type CSSProperties } from "react";
import { assetPath } from "@/lib/site-content";
import { stores } from "@/lib/support-content";
import { useReducedMotion } from "./use-reduced-motion";
export function LogoMarquee({ duration = 20 }: { duration?: number }) {
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => setReady(true), []);
  return (
    <section
      className={`logo-marquee${ready ? " marquee-ready" : ""}${paused || reduced ? " is-paused" : ""}`}
      aria-label="LIPO PLUSの取扱店舗"
      style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
    >
      <div className="marquee-heading">
        <span className="eyebrow">OUR STOCKISTS</span>
        <button
          type="button"
          className="marquee-pause"
          aria-pressed={paused || reduced}
          disabled={reduced}
          onClick={() => setPaused(!paused)}
        >
          {reduced
            ? "動きを停止中"
            : paused
              ? "ロゴの流れを再生"
              : "ロゴの流れを一時停止"}
        </button>
      </div>
      <div className="marquee-viewport">
        <div className="marquee-track">
          <ul className="marquee-set">
            {stores.map((store) => (
              <li key={store.name}>
                <a href={store.url} target="_blank" rel="noopener noreferrer">
                  <img
                    src={assetPath("/images/logos/beyond.svg")}
                    alt="BEYOND"
                    width={164}
                    height={56}
                  />
                  <span>
                    {store.name.replace("BEYOND ", "")}
                    <ExternalLinkIcon />
                  </span>
                  <span className="sr-only">（新しいタブで開きます）</span>
                </a>
              </li>
            ))}
          </ul>
          <ul className="marquee-set marquee-copy" aria-hidden="true" inert>
            {stores.map((store) => (
              <li key={store.name}>
                <span>
                  <img
                    src={assetPath("/images/logos/beyond.svg")}
                    alt=""
                    width={164}
                    height={56}
                  />
                  <span>
                    {store.name.replace("BEYOND ", "")}
                    <ExternalLinkIcon />
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
