import { ExternalLinkIcon } from "@/components/external-link-icon";
import type { Metadata } from "next";
import Link from "@/components/transition-link";
import { BrandLogo } from "@/components/brand-logo";
import { aboutContent } from "@/lib/about-content";
import { founderContent } from "@/lib/founder-content";
import { StoryParagraph } from "@/components/story-paragraph";
import { LiposomeDiagram } from "@/components/liposome-diagram";
import { productImages } from "@/lib/product-images";
import { assetPath, site } from "@/lib/site-content";
import { SplitReveal } from "@/components/motion/split-reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "続けたくなる、ビタミンC。LIPO PLUSが大切にしたいことと、毎日に寄り添うブランドの想いをご紹介します。",
};

function HeadingLines({
  text,
  mobileOnly = false,
}: {
  text: string;
  mobileOnly?: boolean;
}) {
  return text.split("\n").map((line) => (
    <span
      className={`about-heading-line${mobileOnly ? " about-heading-line--mobile" : ""}`}
      key={line}
    >
      {line}
    </span>
  ));
}

export default function About() {
  const approachPhotos = [
    productImages.flatlay,
    productImages.powder,
    productImages.hand,
  ];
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
        <a href="#approach-title">OUR APPROACH</a>
        <a href="#founder-title">開発者の想い</a>
        <a href="#liposome-title">リポソームとは？</a>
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
        className="about-approach section-shell"
        aria-labelledby="approach-title"
      >
        <header className="about-approach-heading">
          <span className="about-kicker">OUR APPROACH</span>
          <h2 id="approach-title">{aboutContent.approach.title}</h2>
          <div className="about-prose supplied-prose">
            {aboutContent.approach.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </header>
        <div className="about-principles">
          {aboutContent.approach.principles.map((principle, index) => (
            <section
              className="about-principle"
              key={principle.number}
              aria-labelledby={`principle-${principle.number}`}
            >
              <div className="about-principle-heading">
                <h3 id={`principle-${principle.number}`}>
                  <span className="principle-number">{principle.number}</span>
                  <HeadingLines text={principle.title} />
                </h3>
                <img
                  className="about-principle-photo"
                  src={assetPath(approachPhotos[index].src)}
                  alt={approachPhotos[index].alt}
                  width="1920"
                  height="1080"
                  loading="lazy"
                />
              </div>
              <div className="about-prose supplied-prose">
                {principle.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
        <div className="about-approach-closing">
          <h3>
            <HeadingLines
              text={aboutContent.approach.closingTitle}
              mobileOnly
            />
          </h3>
          <p className="supplied-prose">{aboutContent.approach.closing}</p>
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
        className="about-liposome section-shell"
        aria-labelledby="liposome-title"
      >
        <header className="about-liposome-heading">
          <span className="about-kicker">LIPOSOME</span>
          <h2 id="liposome-title">リポソームとは？</h2>
        </header>
        <LiposomeDiagram />
        <div className="about-liposome-copy">
          <p className="liposome-lead">脂質の膜で包まれた、小さなカプセル。</p>
          <div className="about-prose">
            <p>
              リポソームは、リン脂質などからなる膜が、袋のように閉じた構造です。膜は二重になっていて、その内側には水の層があります。
            </p>
            <p>
              リン脂質は、私たちの細胞膜にも含まれる成分。リポソームは、この膜のつくりを利用して、内側に水に溶ける物質などを包み込むことができます。
            </p>
          </div>
          <p className="liposome-source">
            参考：
            <a
              href="https://www.iis.u-tokyo.ac.jp/ja/news/2533/"
              target="_blank"
              rel="noopener noreferrer"
            >
              東京大学生産技術研究所「リポソーム」の用語説明
              <ExternalLinkIcon />
              <span className="sr-only">（新しいタブで開きます）</span>
            </a>
            <br />
            一般的な構造の説明です。
          </p>
          <Link className="about-reading-link" href="/c-lab/">
            ビタミンCの豆知識をC Labで読む
          </Link>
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
        <div className="about-explore-heading">
          <span className="about-kicker">DISCOVER LIPO PLUS</span>
          <h2 id="explore-title">もっと、LIPO PLUSを。</h2>
        </div>
        <div className="about-explore-grid">
          <Link className="about-explore-card" href="/products/">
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
              <h3>商品一覧</h3>
              <p>あなたに合う、はじめ方を。</p>
              <span className="about-reading-link">商品を見る</span>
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
