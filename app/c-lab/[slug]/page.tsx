import { ExternalLinkIcon } from "@/components/external-link-icon";
import type { Metadata } from "next";
import Link from "@/components/transition-link";
import { SplitReveal } from "@/components/motion/split-reveal";
import { notFound } from "next/navigation";
import { magazineArticles, formatEditorialDate } from "@/lib/magazine";
import { MagazineCard, MagazineVisual } from "@/components/magazine-card";
import { CLabLogo } from "@/components/c-lab-logo";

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
  return (
    <main id="main" className="editorial-article-page section-shell">
      <nav className="breadcrumbs" aria-label="パンくず">
        <Link href="/">HOME</Link>
        <span aria-hidden="true">/</span>
        <Link href="/c-lab/">C Lab</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">記事</span>
      </nav>
      <article>
        <header className="article-heading">
          <Link className="clab-wordmark article-imprint" href="/c-lab/">
            <CLabLogo compact />
          </Link>
          <div className="editorial-meta">
            <span>{article.category}</span>
            <time dateTime={article.date}>
              {formatEditorialDate(article.date)}
            </time>
          </div>
          <h1>
            <SplitReveal text={article.title} />
          </h1>
          <p>{article.description}</p>
        </header>
        <div className="article-cover">
          <MagazineVisual article={article} priority />
        </div>
        <div className="article-body">
          <nav className="article-contents" aria-label="記事の目次">
            <p>この記事でわかること</p>
            <ul>
              {article.sections.map((section, index) => (
                <li key={section.heading}>
                  <a href={`#section-${index + 1}`}>{section.heading}</a>
                </li>
              ))}
            </ul>
          </nav>
          {article.sections.map((section, index) => (
            <section id={`section-${index + 1}`} key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
          <aside className="article-takeaway">
            <span className="eyebrow">今日のメモ</span>
            <p>{article.takeaway}</p>
          </aside>
          <section className="article-sources">
            <h2>参考資料</h2>
            <ul>
              {article.sources.map((source) => (
                <li key={source.url}>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {source.label}
                    <ExternalLinkIcon />
                    <span className="sr-only">（新しいタブで開きます）</span>
                  </a>
                </li>
              ))}
            </ul>
            <p>資料確認日：2026.11.29</p>
          </section>
          <Link href="/c-lab/" className="text-link article-back">
            C Labの記事一覧へ
          </Link>
        </div>
      </article>
      <section
        className="related-articles"
        aria-labelledby="related-articles-title"
      >
        <h2 id="related-articles-title">こちらの記事も</h2>
        <div className="magazine-grid magazine-grid-pair">
          {magazineArticles
            .filter((item) => item.slug !== slug)
            .map((item) => (
              <MagazineCard key={item.slug} article={item} />
            ))}
        </div>
      </section>
    </main>
  );
}
