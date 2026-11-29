"use client";

import Link from "@/components/transition-link";
import { useCart } from "@/components/commerce-provider";
import { getProduct, MAX_QUANTITY } from "@/lib/catalog";
import { ProductVisual } from "@/components/catalog";
import { formatYen } from "@/lib/product-detail";

export function ShoppingSteps({ active }: { active: "cart" | "checkout" }) {
  return (
    <ol className="shopping-steps" aria-label="購入の流れ">
      <li>
        <Link href="/products/">商品を選ぶ</Link>
      </li>
      <li aria-current={active === "cart" ? "step" : undefined}>
        <Link href="/cart/">カート</Link>
      </li>
      <li aria-current={active === "checkout" ? "step" : undefined}>
        ご購入手続き
      </li>
    </ol>
  );
}

export function CartContent({ checkout = false }: { checkout?: boolean }) {
  const cart = useCart();
  if (!cart.ready)
    return (
      <p className="empty-state" role="status">
        カートを確認しています。
      </p>
    );
  if (!cart.items.length)
    return (
      <div className="empty-state">
        <span className="eyebrow">YOUR BAG</span>
        <h2>カートは空です。</h2>
        <p>あなたの毎日に合うLIPO PLUSを選んでみませんか。</p>
        <Link href="/products/" className="button button-solid">
          商品一覧を見る
        </Link>
      </div>
    );
  return (
    <div className="cart-layout">
      <div className="cart-items">
        {cart.items.map((item) => {
          const product = getProduct(item.slug)!;
          return (
            <article className="cart-item" key={item.slug}>
              <Link
                href={`/products/${item.slug}/`}
                aria-label={`${product.name}の商品詳細`}
              >
                <ProductVisual product={product} />
              </Link>
              <div>
                <Link href={`/products/${item.slug}/`}>
                  <h2>{product.name}</h2>
                </Link>
                <p className="quiet-note">
                  {product.referencePrice
                    ? `公式ショップ参考価格 ${formatYen(product.referencePrice)}（税込・1箱）`
                    : "価格は準備中"}
                </p>
                {checkout ? (
                  <p>数量：{item.quantity}</p>
                ) : (
                  <div className="cart-item-actions">
                    <label htmlFor={`quantity-${item.slug}`}>数量</label>
                    <select
                      id={`quantity-${item.slug}`}
                      value={item.quantity}
                      onChange={(event) =>
                        cart.update(item.slug, Number(event.target.value))
                      }
                    >
                      {Array.from({ length: MAX_QUANTITY }, (_, index) => (
                        <option key={index + 1}>{index + 1}</option>
                      ))}
                    </select>
                    <button
                      className="text-button"
                      onClick={() => cart.remove(item.slug)}
                      aria-label={`${product.name}をカートから削除`}
                    >
                      削除
                    </button>
                  </div>
                )}
              </div>
            </article>
          );
        })}
        <Link href="/products/" className="text-link">
          商品選びを続ける
        </Link>
      </div>
      <aside className="cart-summary">
        <span className="eyebrow">
          {checkout ? "PAYMENT PREVIEW" : "ORDER SUMMARY"}
        </span>
        <h2>{checkout ? "お支払いについて" : "ご注文内容"}</h2>
        <dl>
          <div>
            <dt>商品点数</dt>
            <dd>{cart.count}点</dd>
          </div>
          <div>
            <dt>お支払い総額</dt>
            <dd>本公開時に確定</dd>
          </div>
          <div>
            <dt>送料</dt>
            <dd>準備中</dd>
          </div>
        </dl>
        {checkout ? (
          <>
            <div className="payment-placeholder">
              <span>Amazon Pay</span>
              <p>導入予定のお支払い方法</p>
            </div>
            <p>
              このプレビューでは、Amazonへのログインやお支払いはできません。お届け先の入力も不要です。
            </p>
            <button className="button button-unavailable" disabled>
              お支払いは本公開後にご利用いただけます
            </button>
            <Link href="/cart/" className="text-link">
              カートの内容を変更する
            </Link>
          </>
        ) : (
          <>
            <Link className="button button-solid" href="/checkout/">
              購入手続きへ（デモ）
            </Link>
            <p className="quiet-note">注文や決済は発生しません。</p>
          </>
        )}
      </aside>
    </div>
  );
}
