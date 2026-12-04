import Link from "next/link";
import { assetPath } from "@/lib/site-content";
import { designTests, designTestPath, designTestRound, hasCampaignHero, hasSingleLineHero } from "@/lib/design-tests";
import { DesignDirection } from "@/components/design-test/design-direction";
import { ShareButton } from "@/components/design-test/share-button";
import { DesignFeedbackForm } from "@/components/design-test/feedback-form";
import { heroSlides } from "@/lib/hero-slides";
import { copyPreviewPath } from "@/lib/copy-designs";

export default function DesignTestIndex() {
  return <main id="main" className="dt-hub">
    <header className="dt-hub-header"><Link href="/" aria-label="現在のLIPO PLUSサイトへ"><img src={assetPath("/images/logos/lipo-plus-orange.svg")} alt="LIPO PLUS" width="166" height="24" /></Link><span>DESIGN TEST — ROUND {designTestRound}</span></header>
    <section className="dt-hub-intro">
      <span className="dt-kicker">LIPO PLUS / DESIGN PREVIEW</span>
      <h1>デザインテスト</h1>
      <p>これからのLIPO PLUSを、いっしょに。</p>
      <p className="dt-hub-description">トップページの{designTests.length}の案をご用意しました。<br />A〜Fのデザイン案に、6つのキャッチコピーを使ったG〜Lを追加。<br />新しい各案のページ下部では、言葉を変えた3つのファーストビューも比較できます。</p>
      <p className="dt-hub-description"><a href="#design-G" className="dt-text-link">新しい6案と18のコピーを見る</a></p>
      <p className="dt-hub-description"><Link href="/lp/" className="dt-text-link">商品紹介LP「はじめてのLIPO PLUS」を見る</Link></p>
      <div className="dt-hub-actions"><ShareButton path="/design-test/" label="この比較ページのURLをコピー" /><a href="#feedback" className="dt-text-link">感想を記入する ↓</a></div>
      <nav className="dt-hub-shortcuts" aria-label="一覧内のデザインへ移動">{designTests.map(design => <a key={design.slug} href={`#design-${design.letter}`}>{design.letter}<span>{design.title}</span></a>)}</nav>
    </section>
    <section className="dt-design-grid" aria-label={`比較する${designTests.length}案のデザイン`}>
      {designTests.map((design) => <article key={design.slug} id={`design-${design.letter}`} className={`dt-design-card dt-card-${design.slug}${hasSingleLineHero(design.slug) ? " dt-card-matched" : ""}`}>
        <Link className="dt-card-visual" href={`${designTestPath(design.slug)}#main`} aria-label={`${design.letter}：${design.title}を見る`}>
          {"copies" in design ? <div className="dt-copy-thumbnail"><img src={assetPath(copyPreviewPath(design.letter, 0))} alt={`${design.letter}案：${design.title}`} width={1440} height={720} loading="lazy" /></div> : <div className="dt-thumbnail"><img src={assetPath(hasCampaignHero(design.slug) ? heroSlides[0].src : design.image)} alt="LIPO PLUSのヒーロー写真" width={hasCampaignHero(design.slug) ? 1942 : 1366} height={hasCampaignHero(design.slug) ? 809 : 768} />{(!hasCampaignHero(design.slug) || design.slug === "minimal" || design.slug === "giftee-inspired") && <span>{(hasSingleLineHero(design.slug) || design.slug === "giftee-inspired") ? <>続けたくなる、ビタミンC<img className="dt-thumbnail-logo" src={assetPath("/images/logos/lipo-plus-orange.svg")} alt="LIPO PLUS" width="320" height="47" /></> : <>続けたくなる、<br />ビタミンC</>}</span>}</div>}
        </Link>
        <div className="dt-card-copy"><span className="dt-design-letter">{design.letter}</span><h2>{design.title}</h2><p>{design.description}</p><ul>{design.points.map((point) => <li key={point}>{point}</li>)}</ul><Link className="dt-pill" href={`${designTestPath(design.slug)}#main`}>この案を見る <span aria-hidden="true">→</span></Link><ShareButton path={designTestPath(design.slug)} label={`${design.letter}案のURLをコピー`} /></div>
        <DesignDirection design={design} compact />
      </article>)}
    </section>
    <aside className="dt-review-guide"><span>比べるポイント</span><p>第一印象は？　文字は読みやすい？　色と写真は好み？　LIPO PLUSらしい？</p><p className="dt-fine">各案は比較用の簡易トップページです。実際のご注文はできません。</p></aside>
    <DesignFeedbackForm />
    <footer className="dt-lab-footer"><Link href="/">現在のサイトを見る →</Link><span>LIPO PLUS DESIGN TEST / ROUND {designTestRound}</span></footer>
  </main>;
}
