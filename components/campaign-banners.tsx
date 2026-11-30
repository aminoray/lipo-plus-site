"use client";

import { ExternalLinkIcon } from "@/components/external-link-icon";
import { useEffect, useState } from "react";
import Link from "@/components/transition-link";
import {
  campaigns,
  isCampaignVisible,
  nextCampaignChange,
} from "@/lib/campaigns";
import { assetPath } from "@/lib/site-content";

export function CampaignBanners() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    let timer: number | undefined;
    const refresh = () => {
      window.clearTimeout(timer);
      const time = Date.now();
      setNow(time);
      const next = nextCampaignChange(campaigns, time);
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
  const active = campaigns.filter((campaign) =>
    isCampaignVisible(campaign, now),
  );
  if (!active.length) return null;
  return (
    <section
      className="home-campaigns section-shell"
      id="campaigns"
      aria-labelledby="campaigns-title"
    >
      <div className="campaigns-heading">
        <span className="eyebrow">NEWS & CAMPAIGN</span>
        <h2 id="campaigns-title">キャンペーン情報</h2>
      </div>
      <div className={`campaign-grid${active.length === 1 ? " has-one" : ""}`}>
        {active.map((campaign) => {
          const external = /^https?:\/\//.test(campaign.href);
          return (
            <Link
              key={campaign.id}
              href={campaign.href}
              className={`campaign-banner campaign-${campaign.layout === "image" ? "image-only" : "editorial"}`}
              aria-label={`${campaign.title}${external ? "（新しいタブ）" : ""}`}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
            >
              <picture className="campaign-image">
                {campaign.image.mobileSrc && (
                  <source
                    media="(max-width: 760px)"
                    srcSet={assetPath(campaign.image.mobileSrc)}
                  />
                )}
                <img
                  src={assetPath(campaign.image.src)}
                  alt={campaign.image.alt}
                  width={campaign.image.width}
                  height={campaign.image.height}
                  loading="lazy"
                />
              </picture>
              {campaign.layout === "editorial" && (
                <div className="campaign-copy">
                  {campaign.label && (
                    <span className="eyebrow">{campaign.label}</span>
                  )}
                  <h3>{campaign.title}</h3>
                  {campaign.description && <p>{campaign.description}</p>}
                  <span className="campaign-link-label">
                    {campaign.linkLabel ?? "詳しく見る"}
                    {external ? (
                      <ExternalLinkIcon />
                    ) : (
                      <span aria-hidden="true">↗</span>
                    )}
                  </span>
                </div>
              )}
              {external && campaign.layout === "image" && (
                <ExternalLinkIcon className="external-image-link-icon" />
              )}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
