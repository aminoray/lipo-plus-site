import { ExternalLinkIcon } from "@/components/external-link-icon";
import type { Metadata } from "next";
import Link from "@/components/transition-link";
import { ambassadors, ambassadorSource } from "@/lib/ambassadors";
import { assetPath } from "@/lib/site-content";
import { ambassadorInterviews } from "@/lib/interviews";
import "../editorial-stories.css";
import "./interview.css";

export const metadata: Metadata = {
  title: "オフィシャルアンバサダー",
  description:
    "それぞれのフィールドで挑戦を続ける、LIPO PLUSのオフィシャルアンバサダーをご紹介します。",
};

export default function Ambassadors() {
  return (
    <main id="main" className="ambassadors-page">
      <h1 className="sr-only">LIPO PLUS オフィシャルアンバサダー</h1>
      <div className="ambassador-banner">
        <img
          src={assetPath("/images/ambassadors/hero.png")}
          alt="LIPO PLUS AMBASSADOR — LIPO PLUS アンバサダー"
          width={2095}
          height={750}
          fetchPriority="high"
        />
      </div>
      <div className="section-shell">
        <nav className="breadcrumbs" aria-label="パンくず">
          <Link href="/">HOME</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">アンバサダー</span>
        </nav>
        <section
          className="ambassador-introduction"
          aria-labelledby="ambassador-intro-title"
        >
          <div>
            <span className="eyebrow">LIPO PLUS AMBASSADORS</span>
            <h2 id="ambassador-intro-title">
              挑戦する毎日に、
              <br />
              LIPO PLUS。
            </h2>
          </div>
          <p>
            それぞれのフィールドで、
            <br />
            自分らしい挑戦を続けるアンバサダーたち。
            <br />
            LIPO PLUSとともに歩む
            <br />
            アスリートをご紹介します。
          </p>
        </section>
        {ambassadorInterviews.map((interview) => (
          <section
            className="interview-feature"
            aria-label={`${interview.name}さんのインタビュー`}
            key={interview.slug}
          >
            <Link href={`/ambassadors/${interview.slug}/`}>
              <img
                src={assetPath(interview.image)}
                alt={`LIPO PLUSを手にした${interview.name}さん`}
                width={1536}
                height={1024}
                loading="lazy"
              />
              <div className="interview-feature-copy">
                <span className="story-kicker">AMBASSADOR INTERVIEW</span>
                <h2>
                  {interview.titleLines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </h2>
                <p>
                  {interview.name} / {interview.englishName}
                </p>
                {interview.isDraft && (
                  <small>サンプル記事・本文はダミー原稿です</small>
                )}
                <span className="text-link">
                  インタビューを読む <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          </section>
        ))}
        <section
          className="ambassador-profiles"
          aria-labelledby="ambassador-list-title"
        >
          <div className="ambassador-list-heading">
            <h2 id="ambassador-list-title">OUR AMBASSADORS</h2>
            <span>オフィシャルアンバサダー</span>
          </div>
          <div className="ambassador-grid">
            {ambassadors.map((person, index) => (
              <article className="ambassador-card" id={person.id} key={person.id} style={{ scrollMarginTop: 110 }}>
                <img
                  className="ambassador-photo"
                  src={assetPath(person.image)}
                  alt={`${person.name} ${person.discipline}`}
                  width={person.imageWidth}
                  height={person.imageHeight}
                  loading="lazy"
                  decoding="async"
                />
                <div className="ambassador-card-copy">
                  <span className="ambassador-number" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="ambassador-discipline">{person.discipline}</p>
                    <h3>{person.name}</h3>
                    <p className="ambassador-english-name" lang="en">
                      {person.englishName}
                    </p>
                    {person.interviewUrl && (
                      <a
                        className="text-link ambassador-interview"
                        href={person.interviewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        インタビューを読む <ExternalLinkIcon />
                        <span className="sr-only">
                          （外部サイト・新しいタブ）
                        </span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
        <div className="ambassador-source">
          <a
            className="text-link"
            href={ambassadorSource}
            target="_blank"
            rel="noopener noreferrer"
          >
            愛用アスリートの最新情報を見る <ExternalLinkIcon />
            <span className="sr-only">
              （東京サプリメントラボ・新しいタブ）
            </span>
          </a>
        </div>
        <section className="inner-closing">
          <span className="eyebrow">OUR PHILOSOPHY</span>
          <h2>LIPO PLUSが大切にしたいこと。</h2>
          <Link className="button button-outline" href="/about/">
            ブランドの想いを読む
          </Link>
        </section>
      </div>
    </main>
  );
}
