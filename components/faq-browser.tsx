"use client";
import { useState } from "react";
import Link from "next/link";
import { faqCategories, faqs } from "@/lib/faq-content";
export function FaqBrowser() {
  const [category, setCategory] = useState("すべて");
  const [query, setQuery] = useState("");
  const normalize = (value: string) =>
    value.normalize("NFKC").toLowerCase().replace(/\s/g, "");
  const filtered = faqs.filter(
    (item) =>
      (category === "すべて" || item.category === category) &&
      normalize(item.question + item.answer).includes(normalize(query)),
  );
  return (
    <div className="faq-browser">
      <label className="faq-search">
        キーワードで探す
        <input
          type="search"
          placeholder="例：飲み方、送料、定期便"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>
      <div
        className="faq-categories"
        role="group"
        aria-label="質問のカテゴリー"
      >
        {faqCategories.map((item) => (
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
      <p className="directory-result-count" role="status">
        {filtered.length}件の質問
      </p>
      <div className="faq-list">
        {filtered.map((item) => (
          <details className="faq-item" key={item.question}>
            <summary>
              <span className="question-mark">Q.</span>
              <span>{item.question}</span>
              <span className="faq-icon" aria-hidden="true" />
            </summary>
            <div className="faq-answer">
              <p>{item.answer}</p>
              <Link href={item.href} className="text-link">
                {item.label} →
              </Link>
            </div>
          </details>
        ))}
      </div>
      {filtered.length === 0 && (
        <div className="directory-empty">
          <h2>該当する質問が見つかりませんでした。</h2>
          <p>別のキーワードやカテゴリーでお試しください。</p>
          <button
            type="button"
            className="button button-outline"
            onClick={() => {
              setQuery("");
              setCategory("すべて");
            }}
          >
            検索条件をクリア
          </button>
        </div>
      )}
    </div>
  );
}
