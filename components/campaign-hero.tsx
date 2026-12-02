import { BrandLogo } from "@/components/brand-logo";
import { HeroSlideshow } from "@/components/hero-slideshow";
import { site } from "@/lib/site-content";

export function CampaignHero({
  headingId = "hero-heading",
  id,
}: {
  headingId?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      className="home-hero home-hero--campaign"
      aria-labelledby={headingId}
    >
      <h1 id={headingId} className="home-hero-title">
        <span className="home-hero-tagline">{site.tagline}</span>
        <span className="home-hero-logo">
          <BrandLogo color="orange" />
        </span>
      </h1>
      <HeroSlideshow />
    </section>
  );
}
