"use client";

import { ExternalLinkIcon } from "@/components/external-link-icon";
import { useEffect, useState } from "react";
import Link from "@/components/transition-link";
import { isCampaignVisible, nextCampaignChange } from "@/lib/campaigns";
import {
  magazineBanners,
  type MagazineBannerPlacement,
} from "@/lib/magazine-home";
import { assetPath } from "@/lib/site-content";

export function MagazineBanners({
  placement,
}: {
  placement: MagazineBannerPlacement;
}) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    let timer: number | undefined;
    const refresh = () => {
      window.clearTimeout(timer);
      const time = Date.now();
      setNow(time);
      const next = nextCampaignChange(magazineBanners, time);
      if (next !== null)
        timer = window.setTimeout(
          refresh,
          Math.min(next - time + 1, 2_147_483_647),
        );
    };
    const resume = () => {
      if (document.visibilityState === "visible") refresh();
    };
    refresh();
    document.addEventListener("visibilitychange", resume);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", resume);
    };
  }, []);
  const visible = magazineBanners.filter(
    (banner) =>
      banner.placement === placement && isCampaignVisible(banner, now),
  );
  if (!visible.length) return null;
  return (
    <div
      className={`clab-banners ${placement.startsWith("sidebar") ? "clab-banners-side" : "clab-banners-wide"}`}
    >
      {visible.map((banner) => {
        const external = /^https?:\/\//.test(banner.href);
        return (
          <Link
            key={banner.id}
            href={banner.href}
            className={`clab-promo clab-promo-${banner.layout}`}
            aria-label={`${banner.title}${external ? "（新しいタブ）" : ""}`}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
          >
            <picture>
              {banner.image.mobileSrc && (
                <source
                  media="(max-width: 760px)"
                  srcSet={assetPath(banner.image.mobileSrc)}
                />
              )}
              <img
                src={assetPath(banner.image.src)}
                alt={banner.image.alt}
                width={banner.image.width}
                height={banner.image.height}
                loading="lazy"
              />
            </picture>
            {banner.layout === "editorial" && (
              <div className="clab-promo-copy">
                {banner.label && (
                  <span className="eyebrow">{banner.label}</span>
                )}
                <h3>{banner.title}</h3>
                {banner.description && <p>{banner.description}</p>}
                <span className="clab-promo-link">
                  {banner.linkLabel ?? "詳しく見る"}
                  {external ? (
                    <ExternalLinkIcon />
                  ) : (
                    <span aria-hidden="true">↗</span>
                  )}
                </span>
              </div>
            )}
            {external && banner.layout === "image" && (
              <ExternalLinkIcon className="external-image-link-icon" />
            )}
          </Link>
        );
      })}
    </div>
  );
}
