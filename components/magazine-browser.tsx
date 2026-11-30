"use client";
import { useRef, useState } from "react";
import Link from "@/components/transition-link";
import { magazineArticles, formatEditorialDate } from "@/lib/magazine";
import { magazineFeaturedSlugs } from "@/lib/magazine-home";
import { MagazineCard, MagazineVisual } from "@/components/magazine-card";
import { MagazineBanners } from "@/components/magazine-banners";
import { LineFriendButton } from "@/components/line-friend-button";

const categories = [
  "すべて",
  ...new Set(magazineArticles.map((article) => article.category)),
];
export function MagazineBrowser() {
  const [category, setCategory] = useState("すべて");
  const library = useRef<HTMLElement>(null);
  const visible = magazineArticles.filter(
    (article) => category === "すべて" || article.category === category,
  );
  const picks = magazineFeaturedSlugs.flatMap((slug) => {
    const article = magazineArticles.find((item) => item.slug === slug);
    return article ? [article] : [];
  });
  const [cover, ...secondary] = picks;
  const chooseCategory = (next: string) => {
    setCategory(next);
    library.current?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
      block: "start",
    });
  };
  return (
    <>
      <nav className="clab-topic-nav" aria-label="C Labのカテゴリー">
        {categories.map((item) => (
          <button
            type="button"
            key={item}
            aria-pressed={category === item}
            onClick={() => chooseCategory(item)}
          >
            {item}
          </button>
        ))}
      </nav>
      <MagazineBanners placement="before-feature" />
      <div className="clab-layout">
        <div className="clab-main">
          {cover && (
            <section
              className="clab-pickup"
              aria-labelledby="clab-pickup-title"
            >
              <div className="clab-section-heading">
                <div>
                  <span className="eyebrow">PICK UP</span>
                  <h2 id="clab-pickup-title">注目記事</h2>
                </div>
                <span className="clab-section-caption">
                  今日のあなたに、小さな発見を。
                </span>
              </div>
              <article className="clab-cover-story">
                <Link href={`/c-lab/${cover.slug}/`}>
                  <div className="clab-cover-photo">
                    <MagazineVisual article={cover} priority />
                    <span className="clab-cover-label">FEATURED STORY</span>
                  </div>
                  <div className="clab-cover-copy">
                    <div className="editorial-meta">
                      <span>{cover.category}</span>
                      <time dateTime={cover.date}>
                        {formatEditorialDate(cover.date)}
                      </time>
                    </div>
                    <h3>{cover.title}</h3>
                    <p>{cover.description}</p>
                    <span className="clab-read-link">
                      記事を読む <span aria-hidden="true">↗</span>
                    </span>
                  </div>
                </Link>
              </article>
              <div className="clab-secondary-picks">
                {secondary.map((article) => (
                  <article key={article.slug}>
                    <Link href={`/c-lab/${article.slug}/`}>
                      <MagazineVisual article={article} />
                      <div>
                        <span className="clab-category-label">
                          {article.category}
                        </span>
                        <h3>{article.title}</h3>
                        <time dateTime={article.date}>
                          {formatEditorialDate(article.date)}
                        </time>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
            </section>
          )}
          <MagazineBanners placement="after-feature" />
          <section
            className="clab-library"
            id="magazine-library"
            ref={library}
            aria-labelledby="magazine-library-title"
          >
            <div className="clab-section-heading">
              <div>
                <span className="eyebrow">LATEST STORIES</span>
                <h2 id="magazine-library-title">
                  {category === "すべて" ? "新着記事" : category}
                </h2>
              </div>
              <span
                className="clab-article-count"
                role="status"
                aria-live="polite"
              >
                {category} · {visible.length}記事
              </span>
            </div>
            {category !== "すべて" && (
              <button
                type="button"
                className="clab-reset"
                onClick={() => chooseCategory("すべて")}
              >
                すべての記事に戻る <span aria-hidden="true">↗</span>
              </button>
            )}
            <div className="magazine-grid clab-article-grid">
              {visible.map((article) => (
                <MagazineCard key={article.slug} article={article} />
              ))}
            </div>
          </section>
          <MagazineBanners placement="after-articles" />
        </div>
        <aside className="clab-sidebar" aria-label="C Labのご案内">
          <MagazineBanners placement="sidebar-top" />
          <section
            className="clab-category-section"
            aria-labelledby="clab-category-title"
          >
            <div className="clab-side-heading">
              <span className="eyebrow">CATEGORIES</span>
              <h2 id="clab-category-title">カテゴリーから探す</h2>
            </div>
            <div className="clab-category-list">
              {categories.map((item) => (
                <button
                  type="button"
                  key={item}
                  aria-pressed={category === item}
                  onClick={() => chooseCategory(item)}
                >
                  <span>{item === "すべて" ? "すべての記事" : item}</span>
                  <span className="clab-category-count">
                    {item === "すべて"
                      ? magazineArticles.length
                      : magazineArticles.filter(
                          (article) => article.category === item,
                        ).length}
                    <span aria-hidden="true">↗</span>
                  </span>
                </button>
              ))}
            </div>
          </section>
          <section
            className="clab-side-about"
            aria-labelledby="clab-side-about-title"
          >
            <span className="eyebrow">ABOUT C LAB</span>
            <h2 id="clab-side-about-title">
              知ることから、
              <br />
              暮らしに小さなプラスを。
            </h2>
            <p>
              ビタミンCの豆知識から、食と暮らし、LIPO
              PLUSの飲み方まで。毎日を楽しむヒントをお届けする、LIPO
              PLUSのWebマガジンです。
            </p>
          </section>
          <section className="clab-side-line" aria-labelledby="clab-line-title">
            <span className="eyebrow">LIPO PLUS OFFICIAL LINE</span>
            <h2 id="clab-line-title">
              お得なお知らせを、
              <br />
              LINEで。
            </h2>
            <LineFriendButton />
          </section>
          <MagazineBanners placement="sidebar-bottom" />
        </aside>
      </div>
    </>
  );
}
