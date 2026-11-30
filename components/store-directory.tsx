"use client";

import { ExternalLinkIcon } from "@/components/external-link-icon";
import { useState } from "react";
import { stores } from "@/lib/support-content";
export function StoreDirectory() {
  const [region, setRegion] = useState("すべて");
  const [search, setSearch] = useState("");
  const normalize = (text: string) =>
    text.normalize("NFKC").toLowerCase().replace(/\s/g, "");
  const results = stores.filter(
    (store) =>
      (region === "すべて" || region === store.region) &&
      normalize(`${store.name}${store.address}`).includes(normalize(search)),
  );
  return (
    <section className="store-directory" aria-label="取扱店舗を探す">
      <div className="directory-filters">
        <label>
          エリアで探す
          <select
            value={region}
            onChange={(event) => setRegion(event.target.value)}
          >
            <option>すべて</option>
            <option>東京都</option>
            <option>埼玉県</option>
          </select>
        </label>
        <label>
          店舗名・住所で探す
          <input
            type="search"
            placeholder="例：浦和、目黒区"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
      </div>
      <p className="directory-result-count" role="status">
        {results.length}件の取扱店舗
      </p>
      <div className="store-list">
        {results.map((store) => (
          <article className="store-row" key={store.name}>
            <div className="store-area">
              <span>{store.region}</span>
              <span>{store.city}</span>
            </div>
            <div>
              <h2>{store.name}</h2>
              <p>{store.address}</p>
              <span className="store-category">パーソナルトレーニングジム</span>
            </div>
            <a
              href={store.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
              aria-label={`${store.name}の公式サイト（新しいタブで開きます）`}
            >
              店舗サイトへ <ExternalLinkIcon />
            </a>
          </article>
        ))}
      </div>
      {results.length === 0 && (
        <div className="directory-empty">
          <h2>条件に合う店舗が見つかりませんでした。</h2>
          <p>エリアやキーワードを変えてお試しください。</p>
          <button
            className="button button-outline"
            type="button"
            onClick={() => {
              setSearch("");
              setRegion("すべて");
            }}
          >
            検索条件をクリア
          </button>
        </div>
      )}
    </section>
  );
}
