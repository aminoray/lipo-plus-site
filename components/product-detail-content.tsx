import { ExternalLinkIcon } from "@/components/external-link-icon";
import Link from "@/components/transition-link";
import { ProductFaq } from "@/components/product-faq";
import { LiposomeDiagram } from "@/components/liposome-diagram";
import { productImages } from "@/lib/product-images";
import { assetPath } from "@/lib/site-content";
import { lipoPlusReference as detail, formatYen } from "@/lib/product-detail";

export function ProductHighlights() {
  return (
    <dl className="product-highlights">
      <div>
        <dt>1包あたりのビタミンC</dt>
        <dd>
          1,500<span>mg</span>
        </dd>
      </div>
      <div>
        <dt>1箱の入り数</dt>
        <dd>
          30<span>包</span>
        </dd>
      </div>
      <div>
        <dt>味わい・形状</dt>
        <dd className="highlight-flavor">
          レモン味<span>粉末タイプ</span>
        </dd>
      </div>
    </dl>
  );
}

export function ProductDetailContent() {
  const stories = [
    {
      label: "VITAMIN C",
      title: (
        <>
          毎日のビタミンCを、
          <br />
          ひと包みに。
        </>
      ),
      text: "1包2.5gにビタミンCを1,500mg配合。30包入りの箱から、今日の分をひとつ。自分のための習慣を、暮らしの中へ。",
      photo: productImages.flatlay,
    },
    {
      label: "TASTE & TEXTURE",
      title: (
        <>
          すっきり、レモンの味わい。
          <br />
          飲み方も、自分らしく。
        </>
      ),
      text: "さらりとした粉末タイプ。そのままでも、ドリンクに混ぜても楽しめます。気分や過ごし方に合わせて、取り入れやすい方法で。",
      photo: productImages.powder,
    },
    {
      label: "ALWAYS WITH YOU",
      title: (
        <>
          いつもの習慣を、
          <br />
          どこへでも。
        </>
      ),
      text: "1包ずつのスティック包装だから、必要な分を持ち運べます。忙しい朝や外出、旅先にも。日々の小さな時間に寄り添うかたちです。",
      photo: productImages.hand,
    },
  ];
  return (
    <>
      <section
        className="product-story-section"
        id="features"
        aria-labelledby="features-title"
      >
        <header className="product-story-heading">
          <span className="eyebrow">WHY LIPO PLUS</span>
          <h2 id="features-title">続けたくなる理由。</h2>
        </header>
        {stories.map((story, index) => (
          <div className="product-story-row" key={story.label}>
            <div className="product-story-image">
              <img
                src={assetPath(story.photo.src)}
                alt={story.photo.alt}
                width="1920"
                height="1080"
                loading="lazy"
              />
            </div>
            <div className="product-story-copy">
              <span className="product-chapter-label">
                <span>0{index + 1}</span>
                <span className="eyebrow">{story.label}</span>
              </span>
              <h3>{story.title}</h3>
              <p>{story.text}</p>
            </div>
          </div>
        ))}
      </section>

      <section
        className="product-liposome-section"
        id="technology"
        aria-labelledby="technology-title"
      >
        <header className="product-story-heading">
          <span className="eyebrow">LIPOSOMAL VITAMIN C</span>
          <h2 id="technology-title">
            ビタミンCを包む、
            <br className="mobile-break" />
            リポソームという仕組み。
          </h2>
          <p>リン脂質の膜で成分を包み込む構造を、イラストでご紹介します。</p>
        </header>
        <LiposomeDiagram />
        <Link className="text-link" href="/features/#liposome-title">
          リポソームについて詳しく読む
        </Link>
      </section>

      <section
        className="product-howto-section"
        id="how-to"
        aria-labelledby="howto-title"
      >
        <header className="product-story-heading">
          <span className="eyebrow">HOW TO ENJOY</span>
          <h2 id="howto-title">あなたに合う、飲み方で。</h2>
          <p>1日1〜2包を目安にお召し上がりください。</p>
        </header>
        <div className="product-howto-grid">
          <div>
            <span className="eyebrow">ON ITS OWN</span>
            <h3>そのまま、手軽に。</h3>
            <p>粉末のままお召し上がりいただけます。</p>
          </div>
          <div>
            <span className="eyebrow">WITH YOUR DRINK</span>
            <h3>ドリンクと一緒に。</h3>
            <p>水やお好みのドリンクに混ぜても。</p>
          </div>
        </div>
        <Link className="button button-outline" href="/c-lab/how-to-enjoy/">
          C Labで飲み方を読む
        </Link>
      </section>

      <section
        className="product-information product-full-spec"
        id="information"
        aria-labelledby="information-title"
      >
        <span className="eyebrow">INGREDIENTS & NUTRITION</span>
        <h2 id="information-title">原材料・栄養成分</h2>
        <dl>
          <div>
            <dt>商品名</dt>
            <dd>LIPO PLUS リポソームビタミンC 1500mg</dd>
          </div>
          <div>
            <dt>名称</dt>
            <dd>ビタミンC含有食品</dd>
          </div>
          <div>
            <dt>内容量</dt>
            <dd>75g（2.5g × 30包）</dd>
          </div>
          <div>
            <dt>味・形状</dt>
            <dd>レモン味・粉末タイプ</dd>
          </div>
          <div>
            <dt>原材料名</dt>
            <dd>{detail.ingredients}</dd>
          </div>
          <div>
            <dt>販売元</dt>
            <dd>株式会社東京サプリメントラボ</dd>
          </div>
        </dl>
        <table className="nutrition-table">
          <caption>栄養成分表示（1包2.5gあたり）</caption>
          <tbody>
            {detail.nutrition.map((item) => (
              <tr key={item.label}>
                <th scope="row">{item.label}</th>
                <td>{item.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="product-fact-source">
          出典：
          <a href={detail.productUrl} target="_blank" rel="noopener noreferrer">
            公式商品ページ（30包入り）
            <ExternalLinkIcon />
          </a>{" "}
          ／ 確認日：2026.11.30
          <br />
          お手元の商品パッケージの表示もご確認ください。
        </p>
      </section>

      <section
        className="product-buying-section"
        id="purchase-guide"
        aria-labelledby="buying-title"
      >
        <header className="product-story-heading">
          <span className="eyebrow">FIND YOUR ROUTINE</span>
          <h2 id="buying-title">暮らしに合わせた、選び方。</h2>
          <p>現行公式ショップの通常購入・定期便をご紹介します。</p>
        </header>
        <div className="product-buying-grid">
          <article>
            <span className="eyebrow">ONE TIME</span>
            <h3>必要なときに、1箱ずつ。</h3>
            <p>30包入り・通常購入</p>
            <p className="reference-price">
              {formatYen(detail.regularPrice)}
              <span>（税込）</span>
            </p>
            <a
              href={detail.productUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-outline"
            >
              公式ショップで確認
              <ExternalLinkIcon />
              <span className="sr-only">（新しいタブ）</span>
            </a>
          </article>
          <article>
            <span className="eyebrow">SUBSCRIPTION</span>
            <h3>続ける習慣に、定期便。</h3>
            <p>30包入り・定期購入</p>
            <p className="reference-price">
              {formatYen(detail.subscriptionPrice)}
              <span>（税込）</span>
            </p>
            <Link href="/subscription-guide/" className="button button-outline">
              定期便のガイドを見る
            </Link>
          </article>
        </div>
        <p className="product-fact-source">
          参考価格は2026.11.30時点。最新の価格・送料・定期便の条件は
          <a
            href={detail.subscriptionUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            現行公式ショップ
            <ExternalLinkIcon />
          </a>
          をご確認ください。このプレビューでの注文・決済はできません。
        </p>
      </section>

      <section
        className="product-faq-section"
        id="product-faq"
        aria-labelledby="product-faq-title"
      >
        <header className="product-story-heading">
          <span className="eyebrow">QUESTIONS & ANSWERS</span>
          <h2 id="product-faq-title">
            商品について、
            <br className="mobile-break" />
            よくあるご質問。
          </h2>
        </header>
        <ProductFaq />
        <div className="product-help-links">
          <Link href="/policies/shipping/">配送について</Link>
          <Link href="/policies/refund/">返品・交換について</Link>
          <Link href="/faq/">よくある質問一覧</Link>
        </div>
        <a href="#purchase" className="button button-solid">
          商品を選ぶ
        </a>
      </section>
    </>
  );
}
