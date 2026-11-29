import Link from "next/link";
import { ProductPhoto } from "@/components/product-photo";
import { assetPath, site } from "@/lib/site-content";

export default function Home() {
  return (
    <main id="main">
      <section className="hero" aria-labelledby="hero-heading">
        <h1 id="hero-heading" className="sr-only">
          {site.tagline} LIPO PLUS
        </h1>
        <img
          className="hero-image"
          src={assetPath(site.product.image)}
          alt="続けたくなる、ビタミンC。LIPO PLUS。白とゴールドのパッケージを配したメインビジュアル"
          width="1366"
          height="768"
          fetchPriority="high"
        />
        <div className="hero-action">
          <Link className="button button-outline" href="/products/lipo-plus/">
            LIPO PLUSを知る
          </Link>
        </div>
        <div className="hero-caption">
          <span>VITAMIN C, FOR YOUR EVERYDAY.</span>
          <span className="scroll-label">
            SCROLL <i />
          </span>
        </div>
      </section>

      <section className="intro section-shell" id="about">
        <div className="intro-lead">
          <span className="eyebrow">OUR PHILOSOPHY</span>
          <h2>
            毎日に、
            <br />
            小さなプラスを。
          </h2>
          <div className="intro-copy">
            <p>
              自分のことを、少しだけ大切にする。
              <br />
              そんな時間を、いつもの暮らしに。
            </p>
            <p>
              特別な日も、何気ない日も。
              <br />
              あなたの毎日に寄り添う、
              <br />
              続けたくなるビタミンCを。
            </p>
          </div>
          <Link href="/about/" className="text-link home-more">
            LIPO PLUSの想いを読む
          </Link>
        </div>
        <div className="philosophy-art" aria-hidden="true">
          <span className="art-caption">
            A LITTLE PLUS,
            <br />
            EVERY SINGLE DAY.
          </span>
          <div className="vitamin-orbit">
            <span>C</span>
            <i className="orbit-small" />
            <i className="orbit-tiny" />
          </div>
          <span className="art-foot">LIPO PLUS — VITAMIN C</span>
        </div>
      </section>

      <div className="brand-divider" aria-hidden="true">
        <span>Everyday, a little plus.</span>
        <i>+</i>
        <span>Everyday, a little plus.</span>
        <i>+</i>
      </div>

      <section className="product-section section-shell" id="product">
        <div className="section-heading">
          <div>
            <span className="eyebrow">OUR PRODUCT</span>
            <h2>
              あなたの毎日に、<span className="nowrap">LIPO PLUS。</span>
            </h2>
          </div>
          <span className="section-note">シンプルに、自分らしく。</span>
        </div>
        <div className="product-feature">
          <div className="product-visual">
            <ProductPhoto />
            <span className="visual-note">LIPOSOMAL VITAMIN C</span>
          </div>
          <div className="product-copy">
            <span className="eyebrow">VITAMIN C SUPPLEMENT</span>
            <h3>LIPO PLUS</h3>
            <p className="product-kana">リポプラス</p>
            <p className="product-description">
              続けたくなる、ビタミンC。
              <br />
              リポソームビタミンCサプリを、
              <br />
              あなたの日常のひとつに。
            </p>
            <div className="product-tags">
              <span>ビタミンC</span>
              <span>リポソーム</span>
            </div>
            <Link href="/products/lipo-plus/" className="button button-solid">
              商品について詳しく見る
            </Link>
            <p className="quiet-note">販売情報は、順次ご案内します。</p>
            <Link href="/products/" className="text-link home-more">
              すべての商品を見る
            </Link>
          </div>
        </div>
      </section>

      <section className="daily-section section-shell">
        <span className="eyebrow">WITH YOUR EVERYDAY</span>
        <div className="daily-heading">
          <h2>
            何気ない日々を、
            <br />
            大切にしたくなる。
          </h2>
          <p>
            忙しい日も、ひと息つく日も。
            <br />
            自分と向き合う、小さなきっかけに。
          </p>
        </div>
        <div className="daily-words">
          <span>A moment for you.</span>
          <span className="daily-plus" aria-hidden="true">
            +
          </span>
        </div>
      </section>

      <section className="faq-section section-shell" id="faq">
        <div className="faq-heading">
          <span className="eyebrow">QUESTIONS & ANSWERS</span>
          <h2>よくあるご質問</h2>
          <p>はじめての方へ。</p>
        </div>
        <div className="faq-list">
          {site.faq.map((item) => (
            <details className="faq-item" key={item.question}>
              <summary>
                <span className="question-mark">Q.</span>
                <span>{item.question}</span>
                <span className="faq-icon" aria-hidden="true" />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="closing-section">
        <span className="eyebrow">EVERYDAY, A LITTLE PLUS.</span>
        <h2>続けたくなる、ビタミンC。</h2>
        <Link href="/products/" className="button button-solid">
          商品一覧を見る
        </Link>
      </section>
    </main>
  );
}
