import type { Metadata } from "next";
import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { AmbassadorPreview } from "@/components/ambassador-preview";
import { assetPath } from "@/lib/site-content";
import { founderContent } from "@/lib/founder-content";
import { productQuestions } from "@/lib/product-detail";
import { products } from "@/lib/catalog";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "はじめてのLIPO PLUS｜続けたくなる、ビタミンC",
  description: "1包にビタミンC1,500mg。レモン風味の粉末タイプ、LIPO PLUSの5つのこだわりと飲み方、アンバサダーをご紹介します。",
};

function ConceptPhoto({ file, alt, className = "", priority = false }: { file: string; alt: string; className?: string; priority?: boolean }) {
  return <img className={`${styles.conceptPhoto} ${className}`} src={assetPath(`/images/hero-concepts/${file}.webp`)} alt={alt} width={1942} height={809} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} />;
}

const reasons = [
  { href: "#vitamin-c", label: "ビタミンC 1,500mg" },
  { href: "#liposome", label: "リポソーム技術" },
  { href: "#taste", label: "レモンの風味" },
  { href: "#powder", label: "手軽な粉末タイプ" },
  { href: "#packets", label: "持ち運べる個包装" },
];

export default function IntroductionLP() {
  return (
    <div className={styles.page}>
      <p className={styles.preview}>DESIGN PREVIEW <span>制作中のため、ご注文はできません。</span></p>
      <header className={styles.header}>
        <Link className={styles.logo} href="/" aria-label="LIPO PLUS トップページ"><BrandLogo color="brown" /></Link>
        <nav aria-label="LP内のメニュー"><a href="#reasons">5つのこだわり</a><a href="#how-to">飲み方</a><a href="#ambassadors">アンバサダー</a></nav>
        <a href="#lineup" className={styles.headerCta}>商品を見る</a>
      </header>
      <main id="main">
        <section className={styles.hero} aria-labelledby="lp-title">
          <div className={styles.heroCopy}>
            <p className={styles.kicker}>A LITTLE PLUS, EVERY DAY.</p>
            <h1 id="lp-title"><span>続けたくなる、</span><span>ビタミンC</span></h1>
            <p className={styles.heroLead}>今日も、明日も。<br />自分を大切にする、小さな習慣を。</p>
            <p className={styles.productName}>LIPO PLUS <span>リポソームビタミンCサプリ</span></p>
            <a className={styles.primary} href="#lineup">商品ラインアップを見る</a>
            <a className={styles.quietLink} href="#reasons">LIPO PLUSのこだわりを知る</a>
          </div>
          <div className={styles.heroVisual}>
            <ConceptPhoto file="n01-lemon-water" alt="レモンと水の光に包まれたLIPO PLUS" priority />
            <span className={styles.heroLabel}>VITAMIN C / LIPOSOMAL</span>
          </div>
        </section>

        <div className={styles.facts} aria-label="商品の基本情報">
          <p><span>1包あたり</span><strong>1,500<small>mg</small></strong><span>ビタミンC配合</span></p>
          <p><span>毎日の飲みやすさ</span><strong className={styles.factText}>レモン風味</strong><span>すっきりとした味わい</span></p>
          <p><span>暮らしに合わせて</span><strong className={styles.factText}>粉末タイプ</strong><span>そのままでも、ドリンクにも</span></p>
        </div>

        <section className={styles.intro} aria-labelledby="lp-intro-title">
          <div className={styles.introImage}><ConceptPhoto file="n04-soft-linen" alt="朝の光と白いリネンの上に置かれたLIPO PLUS" /></div>
          <div className={styles.introCopy}>
            <p className={styles.kicker}>MAKE IT YOUR EVERYDAY.</p>
            <h2 id="lp-intro-title">「続けたい」を、<br />「続けたくなる」へ。</h2>
            <p>自分のために始めたことでも、<br />毎日続けるのは、簡単ではありません。</p>
            <p>だからこそ、味も、飲みやすさも。<br />忙しい日にも、自然と手が伸びること。</p>
            <p>LIPO PLUSは、続ける人の気持ちから<br />生まれたビタミンCサプリメントです。</p>
          </div>
        </section>

        <section id="reasons" className={styles.reasonIntro} aria-labelledby="lp-reasons-title">
          <p className={styles.kicker}>WHY LIPO PLUS?</p>
          <h2 id="lp-reasons-title">毎日のための、<br className={styles.mobileBreak} /><em>5つのこだわり。</em></h2>
          <nav className={styles.reasonNav} aria-label="5つのこだわりの目次">{reasons.map(reason => <a key={reason.href} href={reason.href}>{reason.label}<span aria-hidden="true">↓</span></a>)}</nav>
        </section>

        <section className={`${styles.feature} ${styles.vitamin}`} id="vitamin-c" aria-labelledby="lp-vitamin-title">
          <div className={styles.featureCopy}>
            <p className={styles.kicker}>VITAMIN C</p>
            <h2 id="lp-vitamin-title">一包に込めた、<br />ビタミンC。</h2>
            <p className={styles.amount}>1,500<span>mg</span></p>
            <p className={styles.small}>1包（2.5g）あたりのビタミンC配合量</p>
            <p>いつもの食事に、ビタミンCをプラス。<br />LIPO PLUSは、一包に1,500mgの<br />ビタミンCを配合しています。</p>
            <Link href="/products/lipo-plus/#information" className={styles.textLink}>原材料・栄養成分を確認する</Link>
          </div>
          <div className={styles.featurePhoto}><ConceptPhoto file="r01-water-light" alt="やわらかな水面の光とLIPO PLUSのパッケージ" /></div>
        </section>

        <section id="liposome" className={styles.liposome} aria-labelledby="lp-liposome-title">
          <div className={styles.sectionTop}>
            <div><p className={styles.kicker}>LIPOSOMAL TECHNOLOGY</p><h2 id="lp-liposome-title">ビタミンCを包む、<br />リポソームという技術。</h2></div>
            <p>リン脂質の膜でビタミンCを包み込む。<br />LIPO PLUSには、<br />このリポソーム技術を採用しています。</p>
          </div>
          <figure className={styles.diagram}>
            <img src={assetPath("/images/about/liposomal-vitamin-c.png")} alt="ビタミンCをリン脂質のカプセルで包み込む、リポソームの仕組みを表した図" width={1672} height={940} loading="lazy" />
            <figcaption>リポソームの構造を表したイメージです。</figcaption>
          </figure>
          <Link className={styles.textLink} href="/features/">LIPO PLUSのものづくりを知る</Link>
        </section>

        <section className={`${styles.feature} ${styles.taste}`} id="taste" aria-labelledby="lp-taste-title">
          <div className={styles.featurePhoto}><ConceptPhoto file="n05-mint-water" alt="レモンとミントを添えたガラスとLIPO PLUS" /></div>
          <div className={styles.featureCopy}>
            <p className={styles.kicker}>A TASTE YOU LOOK FORWARD TO.</p>
            <h2 id="lp-taste-title">明日も、と思える<br />レモンの風味。</h2>
            <p>口にする時間が、<br />ちょっとした楽しみになるように。</p>
            <p>すっきりとしたレモンの味わい。<br />毎日飲むものだからこそ、<br />美味しさと飲みやすさにこだわりました。</p>
          </div>
        </section>

        <div className={styles.practical}>
          <section id="powder" aria-labelledby="lp-powder-title">
            <div className={styles.practicalImage}><img src={assetPath("/images/products/powder-detail.jpg")} alt="グラスへLIPO PLUSのパウダーを注ぐ様子" width={1920} height={1080} loading="lazy" /></div>
            <p className={styles.kicker}>EASY POWDER</p>
            <h2 id="lp-powder-title">水なしでも、<br />お好みのドリンクにも。</h2>
            <p>粉末のままでも、水に混ぜても。<br />その日の気分や過ごし方に合わせて、<br />自分に合う飲み方を選べます。</p>
          </section>
          <section id="packets" aria-labelledby="lp-packets-title">
            <div className={styles.practicalImage}><ConceptPhoto file="r03-white-glass" alt="透明なガラスと並ぶLIPO PLUSの箱" /></div>
            <p className={styles.kicker}>ONE PACKET, ANYWHERE.</p>
            <h2 id="lp-packets-title">いつもの日にも、<br />出かける日にも。</h2>
            <p>一包ずつの個包装だから、<br />お出かけや旅行にも持ち運びやすく。<br />日常のさまざまな場面に寄り添います。</p>
          </section>
        </div>

        <section id="how-to" className={styles.howTo} aria-labelledby="lp-howto-title">
          <div className={styles.howToPhoto}><ConceptPhoto file="n09-sunbeam-window" alt="窓から差し込む光とグラス、LIPO PLUS" /></div>
          <div className={styles.howToCopy}>
            <p className={styles.kicker}>HOW TO ENJOY</p>
            <h2 id="lp-howto-title">あなたのペースで、<br />毎日のひとつに。</h2>
            <p className={styles.dose}>1日 <strong>1〜2</strong> 包を目安に。</p>
            <ol className={styles.steps}>
              <li><span>そのままで</span><p>粉末のまま、お召し上がりいただけます。</p></li>
              <li><span>ドリンクと</span><p>水やお好みのドリンクに混ぜても楽しめます。</p></li>
            </ol>
            <p className={styles.small}>お手元のパッケージに記載されたお召し上がり方もご確認ください。</p>
            <Link href="/c-lab/how-to-enjoy/" className={styles.textLink}>飲み方について詳しく読む</Link>
          </div>
        </section>

        <AmbassadorPreview />

        <section className={styles.founder} aria-labelledby="lp-founder-title">
          <div className={styles.founderImage}><img src={assetPath(founderContent.photo.src)} alt={founderContent.photo.alt} width={founderContent.photo.width} height={founderContent.photo.height} loading="lazy" /></div>
          <div className={styles.founderCopy}>
            <p className={styles.kicker}>A NOTE FROM OUR FOUNDER</p>
            <h2 id="lp-founder-title">つくる人の想いも、<br />一緒に届けたい。</h2>
            <blockquote>自分にも、大切な人にも、<br />心から勧められるものを。</blockquote>
            <p>「続けたくなる、ビタミンC」<br />その言葉に込めた、ものづくりへの想い。<br />LIPO PLUSの原点を、竹田が綴ります。</p>
            <p className={styles.signature}>CEO 竹田</p>
            <Link href="/about/development-story/" className={styles.textLink}>開発者の想いを読む</Link>
          </div>
        </section>

        <section className={styles.faq} aria-labelledby="lp-faq-title">
          <div><p className={styles.kicker}>QUESTIONS & ANSWERS</p><h2 id="lp-faq-title">はじめる前に、<br />気になること。</h2><Link href="/faq/" className={styles.textLink}>よくある質問をすべて見る</Link></div>
          <div className={styles.questions}>{productQuestions.slice(0, 4).map(item => <details key={item.question}><summary>{item.question}<span aria-hidden="true" /></summary><p>{item.answer}</p></details>)}</div>
        </section>

        <section id="lineup" className={styles.lineup} aria-labelledby="lp-lineup-title">
          <div className={styles.lineupIntro}><p className={styles.kicker}>YOUR FIRST LIPO PLUS</p><h2 id="lp-lineup-title">毎日に、小さなプラスを。</h2><p>はじめての方も、続けたい方も。<br />自分に合うところから、LIPO PLUS。</p></div>
          <div className={styles.lineupGrid}>
            <div className={styles.lineupPhoto}><ConceptPhoto file="n08-water-mirror" alt="静かな水鏡に映るLIPO PLUSのパッケージ" /><p>LIPO PLUS 30本入りのイメージ</p></div>
            <div className={styles.lineupOptions}>{["trial", "10-sticks", "lipo-plus"].map(slug => { const product = products.find(item => item.slug === slug)!; return <Link key={slug} href={`/products/${slug}/`} className={styles.option}><span>{product.occasion}</span><h3>{product.name}</h3><span className={styles.optionLink}>商品詳細を見る</span></Link>; })}<p className={styles.small}>制作中のため、ご注文はできません。<br />商品ページでは内容をご確認いただけます。</p></div>
          </div>
        </section>
      </main>
      <footer className={styles.footer}>
        <Link className={styles.footerLogo} href="/" aria-label="LIPO PLUS トップページ"><BrandLogo color="brown" /></Link>
        <p>続けたくなる、ビタミンC</p>
        <nav aria-label="フッターメニュー"><Link href="/about/">About</Link><Link href="/products/">商品一覧</Link><Link href="/ambassadors/">アンバサダー</Link><Link href="/contact/">お問い合わせ</Link></nav>
        <small>© Tokyo Supplement Labo Inc.</small>
      </footer>
      <div className={styles.mobileCta}><span>LIPO PLUS<small>続けたくなる、ビタミンC</small></span><a href="#lineup">商品を見る</a></div>
    </div>
  );
}
