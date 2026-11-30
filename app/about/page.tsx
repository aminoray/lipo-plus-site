import type { Metadata } from "next";
import Link from "@/components/transition-link";
import { BrandLogo } from "@/components/brand-logo";
import { aboutContent } from "@/lib/about-content";
import { founderContent } from "@/lib/founder-content";
import { StoryParagraph } from "@/components/story-paragraph";
import { assetPath, site } from "@/lib/site-content";
import { SplitReveal } from "@/components/motion/split-reveal";
import { HeadingLines } from "@/components/heading-lines";
import { AboutLegacyAnchors } from "@/components/about-legacy-anchors";

export const metadata: Metadata = {
  title: "About",
  description:
    "続けたくなる、ビタミンC。LIPO PLUSが大切にしたいことと、毎日に寄り添うブランドの想いをご紹介します。",
};

export default function About() {
  return (
    <main id="main" className="about-page">
      <section className="about-cover" aria-labelledby="about-title">
        <img
          className="about-cover-image"
          data-parallax-background
          src={assetPath("/images/about/morning-light.png")}
          alt="朝の光が差し込む白いテーブルと、水をたたえたグラス"
          width={1536}
          height={1024}
          fetchPriority="high"
        />
        <div className="about-cover-copy">
          <h1 id="about-title">
            <SplitReveal text="About" />
          </h1>
          <p>
            続けたくなる、
            <br />
            ビタミンC。
          </p>
        </div>
      </section>

      <nav className="breadcrumbs section-shell" aria-label="パンくず">
        <Link href="/">HOME</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">About</span>
      </nav>

      <nav className="about-chapters section-shell" aria-label="Aboutの目次">
        <a href="#concept-title">CONCEPT</a>
        <a href="#belief-title">OUR BELIEF</a>
        <a href="#founder-title">開発者の想い</a>
      </nav>

      <section
        className="about-concept section-shell"
        aria-labelledby="concept-title"
      >
        <span className="about-kicker">CONCEPT</span>
        <h2 id="concept-title">
          {aboutContent.concept.title
            .split("、")
            .map((phrase, index, phrases) => (
              <span className="about-title-phrase" key={phrase}>
                {phrase}
                {index < phrases.length - 1 ? "、" : ""}
              </span>
            ))}
        </h2>
        <div className="about-prose supplied-prose">
          {aboutContent.concept.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section
        className="about-belief section-shell"
        aria-labelledby="belief-title"
      >
        <div className="about-belief-label">
          <span className="about-kicker">OUR BELIEF</span>
          <p>私たちが大切にしたいこと</p>
        </div>
        <div>
          <h2 id="belief-title">
            <HeadingLines text={aboutContent.belief.title} />
          </h2>
          <div className="about-prose supplied-prose">
            {aboutContent.belief.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="about-prose-emphasis">
              <strong>{aboutContent.belief.emphasis}</strong>
            </p>
            <p>{aboutContent.belief.closing}</p>
          </div>
        </div>
      </section>

      <section
        className="about-founder section-shell"
        id="founder"
        aria-labelledby="founder-title"
      >
        <div className="about-founder-inner">
          <div className="about-founder-photo">
            <img
              src={assetPath(founderContent.photo.src)}
              alt={founderContent.photo.alt}
              width={founderContent.photo.width}
              height={founderContent.photo.height}
              loading="lazy"
            />
          </div>
          <div className="about-founder-copy">
            <span className="about-kicker">OUR STORY</span>
            <h2 id="founder-title">開発者の想い</h2>
            <p className="about-founder-lead">
              {founderContent.teaserHeadline.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </p>
            <div className="about-founder-introduction">
              {founderContent.teaser.map((paragraph) => (
                <StoryParagraph key={paragraph.text} paragraph={paragraph} />
              ))}
            </div>
            <Link
              className="button button-outline"
              href="/about/development-story/"
            >
              {founderContent.teaserLinkLabel}
            </Link>
          </div>
        </div>
      </section>

      <section
        className="about-signature section-shell"
        aria-labelledby="signature-title"
      >
        <h2 id="signature-title">
          今日の自分に、
          <br />
          ひとつ、いいことを。
        </h2>
        <p>続けたくなる、ビタミンC。</p>
        <div className="about-signature-logo">
          <BrandLogo color="orange" />
        </div>
      </section>

      <section
        className="about-explore section-shell"
        aria-labelledby="explore-title"
      >
        <AboutLegacyAnchors />
        <div className="about-explore-heading">
          <span className="about-kicker">DISCOVER LIPO PLUS</span>
          <h2 id="explore-title">もっと、LIPO PLUSを。</h2>
        </div>
        <div className="about-explore-grid">
          <Link className="about-explore-card" href="/features/">
            <div className="about-explore-image">
              <img
                src={assetPath(site.product.image)}
                alt="LIPO PLUSのパッケージ"
                width={1920}
                height={1080}
                loading="lazy"
              />
            </div>
            <div className="about-explore-copy">
              <h3>LIPO PLUSの特徴</h3>
              <p>品質、飲みやすさ、リポソームの仕組み。</p>
              <span className="about-reading-link">特徴を詳しく見る</span>
            </div>
          </Link>
          <Link className="about-explore-card" href="/ambassadors/">
            <div className="about-explore-image about-explore-image--ambassadors">
              <img
                src={assetPath("/images/ambassadors/hero.png")}
                alt="LIPO PLUSのオフィシャルアンバサダーたち"
                width={2095}
                height={750}
                loading="lazy"
              />
            </div>
            <div className="about-explore-copy">
              <h3>アンバサダー</h3>
              <p>自分らしい挑戦を続ける人たち。</p>
              <span className="about-reading-link">ストーリーを読む</span>
            </div>
          </Link>
        </div>
      </section>
    </main>
  );
}
