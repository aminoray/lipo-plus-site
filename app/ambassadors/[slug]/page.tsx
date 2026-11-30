import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "@/components/transition-link";
import { EditorialProductNote } from "@/components/editorial-product-note";
import { ambassadorInterviews } from "@/lib/interviews";
import { assetPath } from "@/lib/site-content";
import "../../editorial-stories.css";
import "../interview.css";

export function generateStaticParams() {
  return ambassadorInterviews.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const interview = ambassadorInterviews.find((item) => item.slug === slug);
  return {
    title: interview
      ? `${interview.name} インタビュー${interview.isDraft ? "（サンプル）" : ""}`
      : "インタビュー",
    description: interview?.introduction,
  };
}
export default async function InterviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const interview = ambassadorInterviews.find((item) => item.slug === slug);
  if (!interview) notFound();
  return (
    <main id="main" className="interview-page story-page">
      <div className="story-shell">
        <nav className="breadcrumbs" aria-label="パンくず">
          <Link href="/">HOME</Link>
          <span aria-hidden="true">/</span>
          <Link href="/ambassadors/">アンバサダー</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{interview.name}</span>
        </nav>
        {interview.isDraft && (
          <aside className="interview-draft">
            <span>SAMPLE INTERVIEW</span>
            <p>
              レイアウト確認用のサンプル記事です。質問・回答・見出しはダミー原稿で、実際の発言ではありません。
            </p>
          </aside>
        )}
        <article>
          <header className="interview-hero">
            <img
              src={assetPath(interview.image)}
              alt={`LIPO PLUSを手にした${interview.name}さん`}
              width={1536}
              height={1024}
              fetchPriority="high"
            />
            <div className="interview-hero-copy">
              <span className="story-kicker">AMBASSADOR INTERVIEW / 01</span>
              <h1>
                {interview.titleLines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </h1>
              <p className="interview-hero-name">
                {interview.name}
                <span lang="en">{interview.englishName}</span>
              </p>
              <p className="interview-activity">{interview.activity}</p>
            </div>
          </header>
          <div className="interview-opening">
            <p className="interview-introduction">{interview.introduction}</p>
            <aside
              className="interview-profile"
              aria-labelledby="interview-profile-title"
            >
              <span className="story-kicker">PROFILE</span>
              <h2 id="interview-profile-title">{interview.name}</h2>
              <p>{interview.profile}</p>
            </aside>
          </div>
          <div className="interview-layout">
            <nav className="interview-index" aria-label="インタビューの目次">
              <span className="story-kicker">CONTENTS</span>
              <ol>
                {interview.chapters.map((chapter, index) => (
                  <li key={chapter.id}>
                    <a href={`#${chapter.id}`}>
                      <span>0{index + 1}</span>
                      {chapter.label}
                    </a>
                  </li>
                ))}
              </ol>
              {interview.isDraft && <p>本文はダミー原稿です。</p>}
            </nav>
            <div className="interview-conversation">
              {interview.chapters.map((chapter, index) => (
                <section
                  className="interview-chapter"
                  id={chapter.id}
                  key={chapter.id}
                >
                  <header>
                    <span
                      className="interview-chapter-number"
                      aria-hidden="true"
                    >
                      0{index + 1}
                    </span>
                    <div>
                      <p>{chapter.label}</p>
                      <h2>
                        {chapter.title.split(/(?<=、)/).map((chunk) => (
                          <span className="story-title-chunk" key={chunk}>
                            {chunk}
                          </span>
                        ))}
                      </h2>
                    </div>
                  </header>
                  {chapter.exchanges.map((exchange) => (
                    <div className="interview-exchange" key={exchange.question}>
                      <div className="interview-question">
                        <span className="interview-q-mark" aria-hidden="true">
                          Q
                        </span>
                        <div>
                          <p className="interview-speaker">インタビュアー</p>
                          <h3>{exchange.question}</h3>
                        </div>
                      </div>
                      <div className="interview-answer">
                        <div className="interview-answer-person">
                          <span className="interview-avatar" aria-hidden="true">
                            <img
                              src={assetPath(interview.image)}
                              alt=""
                              width={1536}
                              height={1024}
                              loading="lazy"
                            />
                          </span>
                          <span>{interview.speakerName}</span>
                        </div>
                        <div className="interview-answer-copy">
                          {exchange.answer.map((paragraph) => (
                            <p key={paragraph}>{paragraph}</p>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                  {index === 0 && (
                    <figure className="interview-inset">
                      <img
                        src={assetPath(
                          "/images/products/product-with-glass.jpg",
                        )}
                        alt="グラスとともに置かれたLIPO PLUS"
                        width={1920}
                        height={1080}
                        loading="lazy"
                      />
                      <figcaption>暮らしの中の、LIPO PLUS。</figcaption>
                    </figure>
                  )}
                </section>
              ))}
              <section
                className="interview-message"
                aria-labelledby="interview-message-title"
              >
                <span className="story-kicker">MESSAGE</span>
                <h2 id="interview-message-title">{interview.message}</h2>
                <p>{interview.name}</p>
                {interview.isDraft && (
                  <small>メッセージもダミー原稿です。</small>
                )}
              </section>
              <div className="interview-end">
                <Link href="/ambassadors/" className="button button-outline">
                  アンバサダー一覧へ
                </Link>
              </div>
            </div>
          </div>
        </article>
        <EditorialProductNote />
      </div>
    </main>
  );
}
