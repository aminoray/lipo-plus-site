import { ExternalLinkIcon } from "@/components/external-link-icon";
import type { Metadata } from "next";
import Link from "@/components/transition-link";
import { notFound } from "next/navigation";
import { magazineArticles, formatEditorialDate } from "@/lib/magazine";
import { magazineLayouts } from "@/lib/magazine-layouts";
import { MagazineCard } from "@/components/magazine-card";
import { CLabLogo } from "@/components/c-lab-logo";
import { EditorialProductNote } from "@/components/editorial-product-note";
import { assetPath } from "@/lib/site-content";
import "../../editorial-stories.css";
import "./column.css";

export function generateStaticParams() {
  return magazineArticles.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = magazineArticles.find((item) => item.slug === slug);
  return {
    title: article ? `${article.title}｜C Lab` : "記事が見つかりません",
    description: article?.description,
  };
}
export default async function MagazineArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = magazineArticles.find((item) => item.slug === slug);
  if (!article) notFound();
  const direction = magazineLayouts[slug];
  const cover = article.image ?? direction?.visuals[0]?.image;
  const coverAlt = article.imageAlt ?? direction?.visuals[0]?.alt ?? "";
  return (
    <main id="main" className="column-page story-page">
      <div className="story-shell">
        <nav className="breadcrumbs" aria-label="パンくず">
          <Link href="/">HOME</Link>
          <span aria-hidden="true">/</span>
          <Link href="/c-lab/">C Lab</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{article.category}</span>
        </nav>
      </div>
      <article>
        <header className="column-hero story-shell">
          <div className="column-hero-copy">
            <Link
              className="column-logo"
              href="/c-lab/"
              aria-label="C Labの記事一覧"
            >
              <CLabLogo compact />
            </Link>
            <div className="column-meta">
              <span>{article.category}</span>
              <time dateTime={article.date}>
                {formatEditorialDate(article.date)}
              </time>
            </div>
            <h1>
              {(direction?.titleLines ?? [article.title]).map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h1>
            <p>{article.description}</p>
            <a className="column-start" href="#column-intro">
              READ THE STORY <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="column-hero-image">
            {cover && (
              <img
                src={assetPath(cover)}
                alt={coverAlt}
                width={1536}
                height={1024}
                fetchPriority="high"
              />
            )}
            <span className="column-cover-label">
              C Lab / {direction?.issue ?? "JOURNAL"}
            </span>
          </div>
        </header>
        <div className="column-layout story-shell">
          <nav className="column-index" aria-label="記事の目次">
            <p>
              <span className="story-kicker">CONTENTS</span>この記事の内容
            </p>
            <ol>
              {article.sections.map((section, index) => (
                <li key={section.heading}>
                  <a href={`#section-${index + 1}`}>
                    <span aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {section.heading}
                  </a>
                </li>
              ))}
            </ol>
            <Link href="/c-lab/" className="column-index-back">
              C Lab 一覧へ <span aria-hidden="true">←</span>
            </Link>
          </nav>
          <div className="column-content">
            <section
              className="column-intro"
              id="column-intro"
              aria-labelledby="column-intro-title"
            >
              <span className="story-kicker">IN THIS STORY</span>
              <h2 id="column-intro-title">
                {direction?.introTitle ?? article.title}
              </h2>
              <div className="column-points">
                {direction?.points.map((point, index) => (
                  <div className="column-point" key={point.title}>
                    <span className="column-point-number" aria-hidden="true">
                      0{index + 1}
                    </span>
                    <h3>{point.title}</h3>
                    <p>{point.text}</p>
                  </div>
                ))}
              </div>
            </section>
            {article.sections.map((section, index) => {
              const visual = direction?.visuals[index];
              return (
                <section
                  className={`column-chapter${index % 2 ? " column-chapter-reverse" : ""}`}
                  id={`section-${index + 1}`}
                  key={section.heading}
                >
                  <header className="column-chapter-heading">
                    <span aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2>
                      {(section.heading === "水や、お好みのドリンクと一緒に。"
                        ? ["水や、お好みの", "ドリンクと一緒に。"]
                        : section.heading.split(/(?<=、)/)
                      ).map((chunk) => (
                        <span className="story-title-chunk" key={chunk}>
                          {chunk}
                        </span>
                      ))}
                    </h2>
                  </header>
                  <div
                    className={`column-chapter-layout${visual ? "" : " column-chapter-text-only"}`}
                  >
                    <div className="column-prose">
                      {section.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                    {visual && (
                      <figure>
                        <img
                          src={assetPath(visual.image)}
                          alt={visual.alt}
                          width={
                            visual.image.includes("/products/") ? 1920 : 1536
                          }
                          height={
                            visual.image.includes("/products/") ? 1080 : 1024
                          }
                          loading="lazy"
                          style={{ objectPosition: visual.position }}
                        />
                        <figcaption>{visual.caption}</figcaption>
                      </figure>
                    )}
                  </div>
                </section>
              );
            })}
            <aside className="column-takeaway">
              <span className="story-kicker">A NOTE FOR TODAY</span>
              <h2>今日からの、小さなひとつ。</h2>
              <p>{article.takeaway}</p>
              <span className="column-takeaway-mark" aria-hidden="true">
                ＋
              </span>
            </aside>
            <section
              className="story-sources"
              aria-labelledby="column-sources-title"
            >
              <h2 id="column-sources-title">参考資料</h2>
              <ul>
                {article.sources.map((source) => (
                  <li key={source.url}>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {source.label} <ExternalLinkIcon />
                      <span className="sr-only">（新しいタブで開きます）</span>
                    </a>
                  </li>
                ))}
              </ul>
              <p>資料確認日：2026.11.29</p>
            </section>
          </div>
        </div>
      </article>
      <div className="story-shell">
        <EditorialProductNote />
        <section
          className="column-related"
          aria-labelledby="related-articles-title"
        >
          <div className="column-related-heading">
            <div>
              <span className="story-kicker">KEEP READING</span>
              <h2 id="related-articles-title">
                次に読みたい、暮らしのヒント。
              </h2>
            </div>
            <Link href="/c-lab/" className="text-link">
              すべての記事を見る
            </Link>
          </div>
          <div className="magazine-grid column-related-grid">
            {magazineArticles
              .filter((item) => item.slug !== slug)
              .map((item) => (
                <MagazineCard key={item.slug} article={item} />
              ))}
          </div>
        </section>
      </div>
    </main>
  );
}
