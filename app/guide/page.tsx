import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "お買い物ガイド" };

export default function Guide() {
  return (
    <main id="main" className="guide-page section-shell">
      <nav className="breadcrumbs" aria-label="パンくず">
        <Link href="/">HOME</Link>
        <span>/</span>
        <span>お買い物ガイド</span>
      </nav>
      <span className="eyebrow">SHOPPING GUIDE</span>
      <h1>お買い物ガイド</h1>
      <p className="guide-intro">
        新しいオンラインストアを準備しています。
        <br />
        現在はデザインプレビューのため、ご注文・お支払いはできません。
      </p>
      <div className="guide-items">
        <section>
          <h2>お支払いについて</h2>
          <p>
            Amazon
            Payの導入を予定しています。利用できるお支払い方法とご利用条件は、本公開時にご案内します。
          </p>
        </section>
        <section>
          <h2>配送・送料について</h2>
          <p>
            配送エリア、送料、お届け日数は、正式な販売条件を確認のうえ掲載します。
          </p>
        </section>
        <section>
          <h2>返品・キャンセルについて</h2>
          <p>返品・交換・キャンセルの条件は、本公開時にご案内します。</p>
        </section>
        <section>
          <h2>運営情報について</h2>
          <p>
            お問い合わせ先、特定商取引法に基づく表記、プライバシーポリシーは、本公開に向けて準備中です。
          </p>
        </section>
      </div>
      <Link className="button button-outline" href="/">
        トップページに戻る
      </Link>
    </main>
  );
}
