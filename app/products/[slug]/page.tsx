import type { Metadata } from "next";
import Link from "@/components/transition-link";
import { notFound } from "next/navigation";
import { getProduct, products } from "@/lib/catalog";
import { ProductCard, ProductVisual } from "@/components/catalog";
import { PurchasePanel, PurchaseDetails } from "@/components/purchase-panel";
import { ProductGallery } from "@/components/product-gallery";
import { ReviewSlider } from "@/components/motion/review-slider";
import {
  ProductHighlights,
  ProductDetailContent,
} from "@/components/product-detail-content";

export const dynamicParams = false;
export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const product = getProduct((await params).slug);
  return { title: product?.name ?? "商品が見つかりません" };
}
export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  return (
    <main id="main" className="product-page section-shell">
      <nav className="breadcrumbs" aria-label="パンくず">
        <Link href="/">HOME</Link>
        <span>/</span>
        <Link href="/products/">商品一覧</Link>
        <span>/</span>
        <span aria-current="page">
          {product.quantity.includes("準備中")
            ? product.name
            : product.quantity}
        </span>
      </nav>
      <div className="product-detail-grid">
        <div className="detail-visual-wrapper">
          {product.category === "supplement" ? (
            <>
              <ProductGallery />
              {product.slug === "lipo-plus" && <ProductHighlights />}
              {product.slug !== "lipo-plus" && (
                <p className="quiet-note image-caption">
                  商品写真はLIPO
                  PLUSの共通イメージです。入り数ごとのパッケージではありません。
                </p>
              )}
            </>
          ) : (
            <>
              <ProductVisual product={product} />
              <p className="quiet-note image-caption">
                画像は参考イメージです。正式な写真に順次差し替えます。
              </p>
            </>
          )}
        </div>
        <section className="detail-copy" id="purchase">
          <span className="eyebrow">{product.label}</span>
          <h1>LIPO PLUS</h1>
          <p className="product-subtitle">
            {product.category === "supplement"
              ? "リポソームビタミンC"
              : product.name.replace("LIPO PLUS ", "")}
          </p>
          <p className="detail-description">{product.introduction}</p>
          <PurchasePanel key={product.slug} product={product} />
          <PurchaseDetails product={product} />
        </section>
      </div>
      <nav className="product-section-nav" aria-label="商品ページ内メニュー">
        {product.slug === "lipo-plus" && (
          <>
            <a href="#features">商品の特徴</a>
            <a href="#technology">リポソーム</a>
            <a href="#how-to">飲み方</a>
          </>
        )}
        <a href="#information">商品情報</a>
        {product.slug === "lipo-plus" && (
          <a href="#purchase-guide">購入プラン</a>
        )}
        <a href="#reviews">レビュー</a>
        <a href="#press">雑誌掲載</a>
        {product.slug === "lipo-plus" && <a href="#product-faq">FAQ</a>}
      </nav>
      {product.slug === "lipo-plus" ? (
        <ProductDetailContent />
      ) : (
        <>
          <section className="product-information" id="information">
            <span className="eyebrow">PRODUCT INFORMATION</span>
            <h2>商品情報</h2>
            <dl>
              <div>
                <dt>商品名</dt>
                <dd>{product.name}</dd>
              </div>
              <div>
                <dt>{product.category === "supplement" ? "入り数" : "仕様"}</dt>
                <dd>{product.quantity}</dd>
              </div>
              {product.category === "supplement" ? (
                <>
                  <div>
                    <dt>商品カテゴリー</dt>
                    <dd>リポソームビタミンCサプリ</dd>
                  </div>
                  <div>
                    <dt>原材料・栄養成分・お召し上がり方</dt>
                    <dd>
                      <Link
                        className="text-link"
                        href="/products/lipo-plus/#information"
                      >
                        LIPO PLUSの原材料・栄養成分はこちら
                      </Link>
                      。入り数ごとの仕様は確認中です。
                      <Link className="text-link" href="/c-lab/how-to-enjoy/">
                        飲み方はこちら
                      </Link>
                    </dd>
                  </div>
                </>
              ) : (
                <div>
                  <dt>素材・サイズ・セット内容</dt>
                  <dd>正式な商品情報を確認のうえ掲載予定</dd>
                </div>
              )}
              <div>
                <dt>価格・送料・販売条件</dt>
                <dd>準備中</dd>
              </div>
            </dl>
          </section>
        </>
      )}
      <section
        className={`product-editorial-section${product.slug === "lipo-plus" ? " has-voices" : ""}`}
        id="reviews"
      >
        <div>
          <span className="eyebrow">CUSTOMER VOICES</span>
          <h2>お客さまの声</h2>
        </div>
        {product.slug === "lipo-plus" ? (
          <ReviewSlider />
        ) : (
          <div className="editorial-empty">
            <span className="empty-quote" aria-hidden="true">
              “
            </span>
            <h3>あなたの声を、これから。</h3>
            <p>
              レビューはまだ掲載していません。
              <br />
              実際にお寄せいただいたお声を、順次ご紹介します。
            </p>
            <span className="quiet-note">
              評価・レビュー投稿機能は本公開時にご案内します。
            </span>
          </div>
        )}
      </section>
      <section className="product-editorial-section" id="press">
        <div>
          <span className="eyebrow">IN THE PRESS</span>
          <h2>メディア掲載</h2>
        </div>
        <div className="product-press-note">
          <h3>LIPO PLUSが「美ST」9月号に掲載。</h3>
          <p>雑誌・Webメディアでのブランド掲載情報をご紹介します。</p>
          <Link href="/media/" className="text-link">
            メディア掲載一覧へ →
          </Link>
        </div>
      </section>
      <section className="related-products">
        <span className="eyebrow">ALSO DISCOVER</span>
        <h2>こちらもご覧ください。</h2>
        <div className="catalog-grid">
          {products
            .filter((item) => item.slug !== product.slug)
            .slice(0, 3)
            .map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
        </div>
      </section>
      <div className="back-home">
        <Link className="button button-outline" href="/products/">
          商品一覧に戻る
        </Link>
      </div>
    </main>
  );
}
