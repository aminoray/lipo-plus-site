import type { Metadata } from "next";
import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { ProductPhoto } from "@/components/product-photo";
import { assetPath, site } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "About",
  description:
    "続けたくなる、ビタミンC。LIPO PLUSが大切にしたいことと、毎日に寄り添うブランドの想いをご紹介します。",
};

export default function About() {
  return (
    <main id="main" className="about-page">
      <section className="about-cover" aria-labelledby="about-title">
        <img
          className="about-cover-image"
          src={assetPath("/images/about/morning-light.png")}
          alt="朝の光が差し込む白いテーブルと、水をたたえたグラス"
          width={1536}
          height={1024}
          fetchPriority="high"
        />
        <div className="about-cover-copy">
          <h1 id="about-title">About</h1>
          <p>
            続けたくなる、
            <br />
            ビタミンC。
          </p>
        </div>
      </section>

      <nav className="breadcrumbs section-shell" aria-label="パンくず">
        <Link href="/">HOME</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">About</span>
      </nav>

      <section
        className="about-concept section-shell"
        aria-labelledby="concept-title"
      >
        <span className="about-kicker">CONCEPT</span>
        <h2 id="concept-title">
          自分のための、
          <br />
          小さな習慣。
        </h2>
        <div className="about-prose">
          <p>
            忙しい毎日の中に、
            <br />
            自分を大切にする時間を、少しだけ。
          </p>
          <p>
            朝の支度をするとき。
            <br />
            一日を終えて、ほっとひと息つくとき。
            <br />
            何気ない日常の中で、
            <br />
            ふと、自分のことを思い出す。
          </p>
          <p>
            LIPO PLUSが目指すのは、
            <br />
            そんな暮らしに、すっとなじむ存在。
            <br />
            毎日に寄り添う、
            <br />
            続けたくなるビタミンCです。
          </p>
        </div>
      </section>

      <section
        className="about-belief section-shell"
        aria-labelledby="belief-title"
      >
        <div className="about-belief-label">
          <span className="about-kicker">OUR BELIEF</span>
          <p>私たちが大切にしたいこと</p>
        </div>
        <div>
          <h2 id="belief-title">
            大切にしたいのは、
            <br />
            毎日の心地よさ。
          </h2>
          <div className="about-prose">
            <p>
              自分のために選ぶものだから、
              <br />
              手に取るたびに、少しうれしくなるものを。
            </p>
            <p>
              お気に入りのものが、いつもの場所にある。
              <br />
              その小さな心地よさを、日々の中で重ねていく。
            </p>
            <p>
              「今日も続けたい」と自然に思えること。
              <br />
              私たちは、その気持ちを大切にしたいと考えています。
            </p>
          </div>
        </div>
      </section>

      <section className="about-product-story" aria-labelledby="thoughts-title">
        <div className="about-product-image">
          <ProductPhoto />
        </div>
        <div className="about-product-copy">
          <span className="about-kicker">OUR THOUGHTS</span>
          <h2 id="thoughts-title">
            ビタミンCを、
            <br />
            もっと暮らしの近くへ。
          </h2>
          <div className="about-prose">
            <p>
              日々をともにするものとして、
              <br />
              LIPO PLUSはどうありたいか。
            </p>
            <p>
              使うときだけでなく、暮らしの中に置いたときも。
              <br />
              その人らしい日常に、そっと溶け込むものでありたい。
            </p>
            <p>
              続けることを、楽しみに。
              <br />
              そんな想いを、LIPO PLUSというかたちに込めて。
            </p>
          </div>
          <Link className="about-reading-link" href="/products/lipo-plus/">
            LIPO PLUSの商品を見る
          </Link>
        </div>
      </section>

      <section
        className="about-signature section-shell"
        aria-labelledby="signature-title"
      >
        <h2 id="signature-title">
          今日の自分に、
          <br />
          ひとつ、いいことを。
        </h2>
        <p>続けたくなる、ビタミンC。</p>
        <div className="about-signature-logo">
          <BrandLogo color="orange" />
        </div>
      </section>

      <section
        className="about-explore section-shell"
        aria-labelledby="explore-title"
      >
        <div className="about-explore-heading">
          <span className="about-kicker">DISCOVER LIPO PLUS</span>
          <h2 id="explore-title">もっと、LIPO PLUSを。</h2>
        </div>
        <div className="about-explore-grid">
          <Link className="about-explore-card" href="/products/">
            <div className="about-explore-image">
              <img
                src={assetPath(site.product.image)}
                alt="LIPO PLUSのパッケージ"
                width={1366}
                height={768}
                loading="lazy"
              />
            </div>
            <div className="about-explore-copy">
              <h3>商品一覧</h3>
              <p>あなたに合う、はじめ方を。</p>
              <span className="about-reading-link">商品を見る</span>
            </div>
          </Link>
          <Link className="about-explore-card" href="/ambassadors/">
            <div className="about-explore-image">
              <img
                src={assetPath("/images/ambassadors/hero.png")}
                alt="LIPO PLUSのオフィシャルアンバサダーたち"
                width={2095}
                height={750}
                loading="lazy"
              />
            </div>
            <div className="about-explore-copy">
              <h3>アンバサダー</h3>
              <p>自分らしい挑戦を続ける人たち。</p>
              <span className="about-reading-link">ストーリーを読む</span>
            </div>
          </Link>
        </div>
      </section>
    </main>
  );
}
