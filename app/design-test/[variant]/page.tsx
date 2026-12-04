import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { assetPath } from "@/lib/site-content";
import { designTests, designTestPath, hasCampaignHero } from "@/lib/design-tests";
import { AmbassadorBanner } from "@/components/ambassador-banner";
import { ReviewNav } from "@/components/design-test/review-nav";
import { DesignDirection } from "@/components/design-test/design-direction";
import { PreviewHero, PreviewLineup } from "@/components/design-test/preview-hero";
import { ShareButton } from "@/components/design-test/share-button";
import { PreviewEverydayGallery, PreviewPhotoJournal } from "@/components/design-test/preview-e-gallery";
import { CopyComparison } from "@/components/design-test/copy-exploration";

export const dynamicParams = false;
export function generateStaticParams() { return designTests.map((design) => ({ variant: design.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ variant: string }> }): Promise<Metadata> {
  const { variant } = await params;
  const design = designTests.find((item) => item.slug === variant);
  return { title: design ? `デザインテスト ${design.letter}｜${design.title}` : "デザインテスト" };
}

export default async function DesignPreview({ params }: { params: Promise<{ variant: string }> }) {
  const { variant } = await params;
  const design = designTests.find((item) => item.slug === variant);
  if (!design) notFound();
  const classic = design.slug === "classic";
  const copyDesign = "copies" in design ? design : undefined;
  return <>
    <ReviewNav current={design.slug} />
    <main id="main" className={`dt-preview dt-theme-${copyDesign ? "light-gothic" : design.slug}${copyDesign ? " dt-copy-preview" : ""}`}>
      <header className="dt-store-header"><a href="#top" aria-label="この案のトップへ"><img src={assetPath(`/images/logos/lipo-plus-${classic ? "black" : "orange"}.svg`)} alt="LIPO PLUS" width="166" height="24" /></a><nav aria-label="トップページ内のメニュー"><a href="#about">About</a><a href="#campaign">キャンペーン</a></nav><a className="dt-pill" href="#products">商品を見る <span aria-hidden="true">→</span></a></header>
      <PreviewHero design={design} />
      {design.slug === "lypo-inspired" && <PreviewLineup />}
      <section className="dt-about dt-section" id="about" aria-labelledby="dt-about-title">
        <div className="dt-about-art"><span className="dt-kicker"><i />LIPO PLUSについて</span><div className="dt-about-photo"><img src={assetPath("/images/products/powder-detail.jpg")} alt="LIPO PLUSのパウダーをグラスへ注ぐ様子" width="1920" height="1080" /></div><p>今の私も、これからの私も、大切に。</p></div>
        <div className="dt-about-copy"><h2 id="dt-about-title">続けたくなる、<br />ビタミンC</h2><p>いつまでも、健康に、美しく。<br />自分らしく人生を楽しんでいたい。</p><p>その願いを支えるのは、毎日の小さな積み重ね。<br />だからこそ、自然と手が伸びる、続けたくなる習慣を。</p><p>安心して選べる品質。<br />美味しく、飲みやすく、明日も続けたくなること。</p><p>忙しい毎日の中に、<br />自分を大切にする時間を。</p><p>LIPO PLUSは、あなたの健康と美容を支える、<br />一番身近な存在でありたいと考えています。</p><a href="#products" className="dt-pill">View more <i aria-hidden="true" /></a></div>
      </section>
      {design.slug === "giftee-inspired" && <PreviewEverydayGallery />}
      <section className="dt-campaign dt-section" id="campaign" aria-labelledby="dt-campaign-title">
        <div className="dt-section-heading"><div><span className="dt-kicker">NEWS &amp; CAMPAIGN</span><h2 id="dt-campaign-title">キャンペーン情報</h2></div><i aria-hidden="true" /></div>
        <div className="dt-campaign-grid"><a href="#products" className="dt-campaign-card"><img src={assetPath("/images/products/product-with-glass.jpg")} alt="グラスとLIPO PLUS" width="1920" height="1080" /><div><span className="dt-small-label">FIRST LIPO PLUS</span><h3>はじめては、<br />3本から。</h3><p>あなたのペースで、<br />続けたくなる習慣を見つけて。</p><span className="dt-card-link">3本お試しを見る <span aria-hidden="true">→</span></span></div></a><Link href="/c-lab/" className="dt-campaign-card"><img src={assetPath("/images/lifestyle/quiet-morning.png")} alt="柔らかな朝の光が差し込むテーブルと本" width="1536" height="1024" /><div><span className="dt-small-label">C LAB JOURNAL</span><h3>知ることも、<br />日々のプラスに。</h3><p>ビタミンCと暮らしの、<br />小さな読みもの。</p><span className="dt-card-link">C Labを読む <span aria-hidden="true">→</span></span></div></Link></div>
      </section>
      <section className="dt-product dt-section" id="products" aria-labelledby="dt-product-title">
        <div className="dt-product-photo"><img src={assetPath(classic ? "/images/products/product-with-glass.jpg" : design.image)} alt="LIPO PLUSの商品写真" width="1672" height="940" /></div><div className="dt-product-copy"><span className="dt-kicker">OUR PRODUCT</span><h2 id="dt-product-title">あなたの毎日に、<br />LIPO PLUS。</h2><p><span className="dt-tagline">続けたくなる、ビタミンC</span><br />リポソームビタミンCサプリを、<br />あなたの日常のひとつに。</p><ul><li>30本入り</li><li>10本入り</li><li>3本お試し</li></ul><Link href="/products/" className="dt-pill dt-accent">商品を見る <span aria-hidden="true">→</span></Link><p className="dt-fine">制作中のため、ご注文はできません。</p></div>
      </section>
      {(hasCampaignHero(design.slug) || copyDesign) && <AmbassadorBanner variant={design.slug} />}
      {design.slug === "giftee-inspired" && <PreviewPhotoJournal />}
      {copyDesign && <CopyComparison design={copyDesign} />}
      <DesignDirection design={design} />
      <section className="dt-preview-end"><span className="dt-kicker">DESIGN {design.letter} / {design.title}</span><h2>このデザイン、<br className="dt-mobile-break" />いかがでしたか？</h2><p>{design.note}</p><div><Link className="dt-pill" href={`/design-test/?design=${design.slug}#feedback`}>この案の感想を書く <span aria-hidden="true">→</span></Link><Link className="dt-text-link" href="/design-test/">一覧で見比べる</Link><ShareButton path={designTestPath(design.slug)} label="この案のURLをコピー" /></div><small>デザイン確認用の簡易トップページです。商品・C Labのリンクは現在のサイトへ移動します。</small></section>
    </main>
  </>;
}
