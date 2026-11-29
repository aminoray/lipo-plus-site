import type { Metadata } from "next";
import Link from "@/components/transition-link";
import { SplitReveal } from "@/components/motion/split-reveal";
import { notFound } from "next/navigation";
import { newsItems } from "@/lib/news";
import { formatEditorialDate } from "@/lib/magazine";

export function generateStaticParams() {
  return newsItems.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = newsItems.find((item) => item.slug === slug);
  return { title: item?.title ?? "お知らせが見つかりません" };
}
export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = newsItems.find((item) => item.slug === slug);
  if (!item) notFound();
  return (
    <main id="main" className="news-detail-page inner-page section-shell">
      <nav className="breadcrumbs" aria-label="パンくず">
        <Link href="/">HOME</Link>
        <span aria-hidden="true">/</span>
        <Link href="/news/">お知らせ</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">記事</span>
      </nav>
      <article className="news-article">
        <header>
          <span className="eyebrow">NEWS</span>
          <div className="editorial-meta">
            <span>{item.category}</span>
            <time dateTime={item.date}>{formatEditorialDate(item.date)}</time>
          </div>
          <h1>
            <SplitReveal text={item.title} />
          </h1>
        </header>
        <div className="news-article-body">
          {item.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <Link className="button button-outline" href={item.link.href}>
            {item.link.label}
          </Link>
        </div>
        <Link className="text-link article-back" href="/news/">
          お知らせ一覧へ
        </Link>
      </article>
    </main>
  );
}
