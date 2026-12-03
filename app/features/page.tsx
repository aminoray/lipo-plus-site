import type { Metadata } from "next";
import Link from "@/components/transition-link";
import { ExternalLinkIcon } from "@/components/external-link-icon";
import { HeadingLines } from "@/components/heading-lines";
import { LiposomeDiagram } from "@/components/liposome-diagram";
import { featuresContent } from "@/lib/features-content";
import { productImages } from "@/lib/product-images";
import { assetPath } from "@/lib/site-content";
import "./features.css";

export const metadata: Metadata = {
  title: "LIPO PLUSの特徴",
  description:
    "朝の一杯、おやすみ前のひと息、気づけば毎日の習慣に。日常に寄り添うLIPO PLUSの3つのこだわりとリポソームの仕組みをご紹介します。",
};

export default function FeaturesPage() {
  const approachPhotos = [
    productImages.flatlay,
    productImages.powder,
    productImages.hand,
  ];
  return (
    <main id="main" className="features-page about-page">
      <nav className="breadcrumbs section-shell" aria-label="パンくず">
        <Link href="/">HOME</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">LIPO PLUSの特徴</span>
      </nav>
      <header className="features-cover section-shell">
        <div className="features-cover-copy">
          <span className="about-kicker">WHY LIPO PLUS</span>
          <h1>LIPO PLUSの特徴</h1>
          <p>
            続けたくなる、3つのこだわり。
            <br />
            そして、ビタミンCを包む仕組み。
          </p>
        </div>
        <div className="features-cover-photo">
          <img
            src={assetPath(productImages.glass.src)}
            alt={productImages.glass.alt}
            width={1920}
            height={1080}
            fetchPriority="high"
          />
        </div>
      </header>
      <nav
        className="features-chapters section-shell"
        aria-label="LIPO PLUSの特徴の目次"
      >
        {featuresContent.principles.map((principle) => (
          <a key={principle.number} href={`#principle-${principle.number}`}>
            <span>{principle.number}</span>{principle.title.replace(/\n/g, "")}
          </a>
        ))}
        <a href="#liposome-title">
          <span>LIPOSOME</span>リポソームとは？
        </a>
      </nav>
      <section
        className="about-approach section-shell"
        aria-labelledby="approach-title"
      >
        <header className="about-approach-heading">
          <span className="about-kicker">OUR APPROACH</span>
          <h2 id="approach-title">{featuresContent.title}</h2>
          <div className="about-prose supplied-prose">
            {featuresContent.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </header>
        <div className="about-principles">
          {featuresContent.principles.map((principle, index) => (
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
            <HeadingLines text={featuresContent.closingTitle} mobileOnly />
          </h3>
          <p className="supplied-prose">{featuresContent.closing}</p>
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
        className="features-next section-shell"
        aria-labelledby="features-next-title"
      >
        <span className="about-kicker">FIND YOUR ROUTINE</span>
        <h2 id="features-next-title">
          あなたの毎日に、
          <br className="mobile-break" />
          LIPO PLUS。
        </h2>
        <div className="features-next-actions">
          <Link href="/products/" className="button button-outline">
            商品一覧を見る
          </Link>
          <Link href="/c-lab/how-to-enjoy/" className="button button-outline">
            飲み方を読む
          </Link>
        </div>
        <Link href="/about/" className="about-reading-link">
          ブランドの想いを読む
        </Link>
      </section>
    </main>
  );
}
