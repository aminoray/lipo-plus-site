import type { Metadata } from "next";
import Link from "next/link";
import { ProductPhoto } from "@/components/product-photo";
import { site } from "@/lib/site-content";

export const metadata: Metadata = { title: "商品紹介" };

export default function Product() {
  return (
    <main id="main" className="product-page section-shell">
      <nav className="breadcrumbs" aria-label="パンくず">
        <Link href="/">HOME</Link>
        <span>/</span>
        <span>LIPO PLUS</span>
      </nav>
      <div className="product-detail-grid">
        <div className="detail-visual">
          <ProductPhoto />
          <span className="visual-note">LIPOSOMAL VITAMIN C</span>
        </div>
        <section className="detail-copy">
          <span className="eyebrow">VITAMIN C SUPPLEMENT</span>
          <h1>{site.product.name}</h1>
          <p className="product-kana">{site.product.japaneseName}</p>
          <h2>{site.tagline}</h2>
          <p className="detail-description">
            毎日に、小さなプラスを。
            <br />
            自分を大切にする時間に寄り添う、
            <br />
            {site.product.category}。
          </p>
          <div className="product-tags">
            <span>ビタミンC</span>
            <span>リポソーム</span>
          </div>
          <div className="purchase-notice">
            <span className="eyebrow">COMING SOON</span>
            <h3>新しいオンラインストアを準備中です。</h3>
            <p>
              価格・内容量・販売プランは、正式な商品情報とあわせてご案内します。
            </p>
            <button className="button button-unavailable" disabled>
              このプレビューでは購入できません
            </button>
            <Link className="text-link" href="/guide/">
              お買い物について
            </Link>
          </div>
        </section>
      </div>
      <section className="product-information">
        <span className="eyebrow">PRODUCT INFORMATION</span>
        <h2>商品情報</h2>
        <dl>
          <div>
            <dt>商品名</dt>
            <dd>LIPO PLUS（リポプラス）</dd>
          </div>
          <div>
            <dt>パッケージ記載</dt>
            <dd>リポソームビタミンCサプリ／1500mg</dd>
          </div>
          <div>
            <dt>内容量・原材料・栄養成分</dt>
            <dd>正式な商品情報を確認のうえ掲載予定</dd>
          </div>
          <div>
            <dt>お召し上がり方・保存方法</dt>
            <dd>正式な商品情報を確認のうえ掲載予定</dd>
          </div>
        </dl>
        <p className="quiet-note">
          ※本ページはデザイン確認用です。掲載情報は確定前の内容を含みます。
        </p>
      </section>
      <div className="back-home">
        <Link href="/" className="button button-outline">
          トップページに戻る
        </Link>
      </div>
    </main>
  );
}
