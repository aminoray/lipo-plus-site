import Link from "@/components/transition-link";
import { ProductPhoto } from "@/components/product-photo";
import { BrandLogo } from "@/components/brand-logo";
import { EditorialPreview } from "@/components/editorial-preview";
import { productImages } from "@/lib/product-images";
import { assetPath, site } from "@/lib/site-content";
import { SplitReveal } from "@/components/motion/split-reveal";
import { Typewriter } from "@/components/motion/typewriter";
import { ReviewSlider } from "@/components/motion/review-slider";
import { AnimatedFaqItem } from "@/components/motion/animated-faq-item";
import { CampaignBanners } from "@/components/campaign-banners";

export default function Home() {
  return (
    <main id="main" className="home-page">
      <section className="home-hero" aria-labelledby="hero-heading">
        <h1 id="hero-heading" className="home-hero-title">
          <span className="home-hero-tagline">
            <SplitReveal text={site.tagline} />
          </span>
          <span className="home-hero-logo">
            <BrandLogo color="orange" />
          </span>
        </h1>
        <p className="home-hero-aside">
          いつまでも、健康に、美しく。
          <br />
          自分らしく人生を楽しんでいたい。
        </p>
        <div className="home-hero-photo">
          <img
            data-ken-burns
            src={assetPath(site.heroImage)}
            alt="明るい自然光の中に置かれたLIPO PLUSのパッケージ"
            width={1672}
            height={940}
            fetchPriority="high"
          />
          <span className="home-hero-scroll" aria-hidden="true">
            SCROLL <span>↓</span>
          </span>
        </div>
      </section>

      <section className="intro section-shell" id="about">
        <div className="intro-lead">
          <h2>
            <span className="nowrap">続けたくなる、</span>
            <wbr />
            <span className="nowrap">ビタミンC。</span>
          </h2>
          <div className="intro-copy">
            <p>
              いつまでも、健康に、美しく。
              <br />
              自分らしく人生を楽しんでいたい。
            </p>
            <p>
              その願いを支えるのは、毎日の小さな積み重ね。
              <br />
              だからこそ、自然と手が伸びる、続けたくなる習慣を。
            </p>
            <p>
              安心して選べる品質。
              <br />
              美味しく、飲みやすく、明日も続けたくなること。
            </p>
            <p>
              忙しい毎日の中に、
              <br />
              自分を大切にする時間を。
            </p>
            <p>
              LIPO PLUSは、あなたの健康と美容を支える、
              <br />
              一番身近な存在でありたいと考えています。
            </p>
          </div>
          <Link
            href="/about/"
            className="button button-outline home-more"
            aria-label="View more：LIPO PLUSについて詳しく読む"
          >
            View more
          </Link>
        </div>
        <div className="intro-photograph">
          <span className="eyebrow">LIPO PLUSについて</span>
          <div className="intro-photo-frame">
            <img
              src={assetPath(productImages.powder.src)}
              alt={productImages.powder.alt}
              width="1920"
              height="1080"
              loading="lazy"
            />
          </div>
          <p>今の私も、これからの私も、大切に。</p>
        </div>
      </section>

      <CampaignBanners />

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

      <section
        className="daily-section section-shell"
        aria-labelledby="daily-title"
      >
        <div className="daily-copy">
          <span className="eyebrow">WITH YOUR EVERYDAY</span>
          <div className="daily-heading">
            <h2 id="daily-title">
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
        </div>
        <div className="daily-photo lifestyle-photo">
          <img
            src={assetPath("/images/lifestyle/quiet-morning.png")}
            alt="自然光が差し込むリネンのカーテンと、木のテーブルに置かれた本と陶器のカップ"
            width="1536"
            height="1024"
            loading="lazy"
          />
        </div>
      </section>

      <EditorialPreview />

      <section className="voices-section section-shell">
        <div className="section-heading">
          <div>
            <span className="eyebrow">CUSTOMER VOICES</span>
            <h2>暮らしの中から、届いた声。</h2>
          </div>
        </div>
        <ReviewSlider />
      </section>

      <section className="faq-section section-shell" id="faq">
        <div className="faq-heading">
          <span className="eyebrow">QUESTIONS & ANSWERS</span>
          <h2>よくあるご質問</h2>
          <p>はじめての方へ。</p>
          <Link href="/faq/" className="text-link home-more">
            よくある質問をすべて見る →
          </Link>
        </div>
        <div className="faq-list">
          {site.faq.map((item) => (
            <AnimatedFaqItem question={item.question} key={item.question}>
              <p>{item.answer}</p>
            </AnimatedFaqItem>
          ))}
        </div>
      </section>

      <section className="closing-section closing-with-photo">
        <div className="closing-photo lifestyle-photo">
          <img
            src={assetPath("/images/lifestyle/sunlit-terrace.png")}
            alt="木漏れ日が落ちる石のテーブルと、白いリネンに添えられた水のグラス"
            width="1536"
            height="1024"
            loading="lazy"
          />
        </div>
        <div className="closing-copy">
          <h2>
            <Typewriter text="続けたくなる、ビタミンC。" />
          </h2>
          <Link href="/products/" className="button button-solid">
            商品一覧を見る
          </Link>
        </div>
      </section>
    </main>
  );
}
