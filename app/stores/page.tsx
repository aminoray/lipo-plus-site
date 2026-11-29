import type { Metadata } from "next";
import { PageHeading } from "@/components/page-heading";
import { StoreDirectory } from "@/components/store-directory";
import { officialSources } from "@/lib/support-content";
export const metadata: Metadata = {
  title: "お取扱いクリニック・店舗情報",
  description: "LIPO PLUSを取り扱うクリニック・店舗のご案内。",
};
export default function StoresPage() {
  return (
    <main id="main" className="inner-page stores-page section-shell">
      <PageHeading
        label="FIND LIPO PLUS"
        title="お取扱いクリニック・店舗情報"
        description="あなたの街で、LIPO PLUSに出会う。"
      />
      <div className="directory-intro">
        <p>
          公式サイトでLIPO PLUSのお取り扱いを確認できた店舗をご紹介します。
          <br />
          在庫や店頭での購入方法は、ご来店前に各店舗へお問い合わせください。
        </p>
      </div>
      <StoreDirectory />
      <p className="support-source">
        クリニックの掲載情報は準備中です。
        <br />
        <a
          href={officialSources.stores}
          target="_blank"
          rel="noopener noreferrer"
        >
          東京サプリメントラボの取扱店舗案内 ↗
        </a>
        <br />
        情報確認日：2026.11.29
      </p>
      <aside className="support-callout">
        <div>
          <span className="eyebrow">FOR PARTNERS</span>
          <h2>お取り扱いをご検討の皆さまへ。</h2>
          <p>LIPO PLUSのお取引について、こちらからご相談ください。</p>
        </div>
        <a
          href={officialSources.stores}
          target="_blank"
          rel="noopener noreferrer"
          className="button button-outline"
        >
          法人のお問い合わせ ↗
        </a>
      </aside>
    </main>
  );
}
