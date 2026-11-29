"use client";
import { useState } from "react";
import { magazineArticles } from "@/lib/magazine";
import { MagazineCard } from "@/components/magazine-card";

const categories = [
  "すべて",
  ...new Set(magazineArticles.map((article) => article.category)),
];
export function MagazineBrowser() {
  const [category, setCategory] = useState("すべて");
  const visible = magazineArticles.filter(
    (article) => category === "すべて" || article.category === category,
  );
  return (
    <section
      className="magazine-library"
      aria-labelledby="magazine-library-title"
    >
      <div className="magazine-toolbar">
        <h2 id="magazine-library-title">記事を読む</h2>
        <div className="filter-list" aria-label="記事のカテゴリー">
          {categories.map((item) => (
            <button
              type="button"
              key={item}
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" role="status">
        {category}：{visible.length}件の記事
      </p>
      <div className="magazine-grid">
        {visible.map((article) => (
          <MagazineCard key={article.slug} article={article} />
        ))}
      </div>
    </section>
  );
}
