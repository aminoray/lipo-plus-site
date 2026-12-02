import Link from "next/link";
import { assetPath } from "@/lib/site-content";
import { hasSingleLineHero, type DesignTest } from "@/lib/design-tests";
import { CampaignHero } from "@/components/campaign-hero";

export function PreviewHero({ design }: { design: DesignTest }) {
  if (design.slug === "light-gothic") {
    return <div className="site-design-d"><CampaignHero id="top" headingId="dt-hero-title" /></div>;
  }
  const classic = design.slug === "classic";
  const singleLine = hasSingleLineHero(design.slug);
  return <section id="top" className="dt-hero" aria-labelledby="dt-hero-title">
    {design.slug === "giftee-inspired" && <><div className="dt-hero-orb" aria-hidden="true" /><span className="dt-hero-side-label">LIPO PLUS / ABOUT OUR EVERYDAY</span><p className="dt-hero-aside">今の私も、<br />これからの私も、大切に。</p></>}
    <picture className="dt-hero-picture">{classic && <source media="(max-width: 700px)" srcSet={assetPath("/images/lipo-plus-hero-mobile.png")} />}<img src={assetPath(design.image)} alt="LIPO PLUSのパッケージ" width="1672" height="940" fetchPriority="high" /></picture>
    <div className={`dt-hero-copy${singleLine ? " dt-hero-copy--matched" : ""}`}>
      <h1 id="dt-hero-title">{singleLine ? "続けたくなる、ビタミンC" : <><span>続けたくなる、</span><br /><span>ビタミンC</span></>}</h1>
      {singleLine ? <div className="dt-hero-wordmark"><img src={assetPath(`/images/logos/lipo-plus-${design.logo}.svg`)} alt="LIPO PLUS" width="320" height="47" /></div> : <img src={assetPath(`/images/logos/lipo-plus-${design.logo}.svg`)} alt="LIPO PLUS" width="320" height="47" />}
    </div>
    <span className="dt-scroll" aria-hidden="true">SCROLL <span>↓</span></span>
  </section>;
}

export function PreviewLineup() {
  return <section className="dt-lineup" aria-label="商品ラインナップ">
    <div className="dt-lineup-heading"><span className="dt-kicker">LINE UP</span><p>あなたのペースで、<br />続けたくなる習慣を。</p></div>
    <div className="dt-lineup-grid">{[
      { title: "30本入り", sub: "毎日の習慣に", image: "/images/design-test/hero-light.png" },
      { title: "10本入り", sub: "自分のペースで", image: "/images/products/product-flatlay.jpg" },
      { title: "3本お試し", sub: "はじめての方に", image: "/images/products/powder-detail.jpg" },
    ].map(item => <Link key={item.title} href="/products/" className="dt-lineup-item"><img src={assetPath(item.image)} width="800" height="600" alt={`${item.title}の紹介イメージ`} loading="lazy" /><span>{item.sub}</span><h2>{item.title}<i aria-hidden="true">→</i></h2></Link>)}</div>
    <p className="dt-fine">写真は使用シーンのイメージです。各商品の内容物・包装を示すものではありません。</p>
  </section>;
}
