"use client";

import Link from "@/components/transition-link";
import { useState } from "react";
import { products, Product } from "@/lib/catalog";
import { ProductPhoto } from "@/components/product-photo";
import { formatYen } from "@/lib/product-detail";

export function ProductVisual({ product }: { product: Product }) {
  return (
    <div className={`catalog-visual visual-${product.category}`}>
      {product.category === "supplement" ? (
        <ProductPhoto />
      ) : (
        <div className="gift-illustration" aria-hidden="true">
          <div className="gift-shape">
            <span>LIPO PLUS</span>
          </div>
        </div>
      )}
      <span className="catalog-visual-label">{product.label}</span>
      <span className="image-reference">
        {product.category === "supplement" ? "共通の参考画像" : "仮イメージ"}
      </span>
    </div>
  );
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="catalog-card">
      <Link href={`/products/${product.slug}/`} className="catalog-card-link">
        <ProductVisual product={product} />
        <div className="catalog-card-copy">
          <p className="eyebrow">{product.occasion}</p>
          <h2>{product.name}</h2>
          <p>{product.introduction}</p>
          <div className="catalog-card-bottom">
            <span>
              {product.referencePrice
                ? `参考価格 ${formatYen(product.referencePrice)}（税込）`
                : "価格は準備中"}
            </span>
            <span className="underlined-label">商品を見る</span>
          </div>
        </div>
      </Link>
    </article>
  );
}

export function Catalog() {
  const [category, setCategory] = useState("all");
  const filtered = products.filter(
    (product) =>
      category === "all" ||
      (category === "supplement"
        ? product.category === "supplement"
        : product.category !== "supplement"),
  );
  return (
    <>
      <div className="catalog-toolbar">
        <div className="filter-list" aria-label="商品カテゴリー">
          {[
            { id: "all", label: "すべて" },
            { id: "supplement", label: "サプリメント" },
            { id: "gift", label: "ギフト・ショッパー" },
          ].map((filter) => (
            <button
              key={filter.id}
              aria-pressed={category === filter.id}
              onClick={() => setCategory(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>
        <span className="quiet-note" aria-live="polite">
          {filtered.length} ITEMS
        </span>
      </div>
      <div className="catalog-grid">
        {filtered.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </>
  );
}
