"use client";

import { ExternalLinkIcon } from "@/components/external-link-icon";

import Link from "@/components/transition-link";
import { useId, useState } from "react";
import { MAX_QUANTITY, Product, products } from "@/lib/catalog";
import { useCart } from "@/components/commerce-provider";
import { formatYen, lipoPlusReference as detail } from "@/lib/product-detail";

export function PurchasePanel({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [plan, setPlan] = useState("one-time");
  const planId = useId();
  const cart = useCart();
  const hasSubscription = product.slug === "lipo-plus";
  const subscription = hasSubscription && plan === "subscription";
  const price = subscription
    ? detail.subscriptionPrice
    : product.referencePrice;
  const existing =
    cart.items.find((item) => item.slug === product.slug)?.quantity ?? 0;
  const remaining = MAX_QUANTITY - existing;
  return (
    <div className="purchase-panel">
      {product.category === "supplement" && (
        <div className="purchase-pack-picker">
          <p className="purchase-field-label">入り数を選ぶ</p>
          <div className="pack-options" aria-label="入り数を選ぶ">
            {products
              .filter((item) => item.category === "supplement")
              .map((item) => (
                <Link
                  key={item.slug}
                  href={`/products/${item.slug}/`}
                  aria-current={item.slug === product.slug ? "page" : undefined}
                >
                  {item.quantity}
                </Link>
              ))}
          </div>
        </div>
      )}
      {hasSubscription && (
        <fieldset className="purchase-plans">
          <legend>購入方法を選ぶ</legend>
          <div className="purchase-plan-options">
            {[
              {
                value: "one-time",
                title: "通常購入",
                caption: "必要なときに、1箱ずつ",
              },
              {
                value: "subscription",
                title: "定期便",
                caption: "毎日の習慣に",
              },
            ].map((item) => (
              <label
                key={item.value}
                className={plan === item.value ? "is-selected" : ""}
              >
                <input
                  type="radio"
                  name={planId}
                  value={item.value}
                  checked={plan === item.value}
                  onChange={() => {
                    setPlan(item.value);
                    setAdded(false);
                  }}
                  aria-controls={`${planId}-details`}
                />
                <span>
                  <strong>{item.title}</strong>
                  <small>{item.caption}</small>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <div className="purchase-plan-details" id={`${planId}-details`}>
        <div className="purchase-price" aria-live="polite" aria-atomic="true">
          <div>
            <p className="purchase-current-plan">
              {subscription
                ? "定期便・30本入り 1箱"
                : `${product.quantity.includes("準備中") ? product.name : product.quantity}・通常購入`}
            </p>
            <span>{price ? "公式ショップ参考価格" : "販売価格"}</span>
          </div>
          <strong>
            {price ? formatYen(price) : "準備中"}
            {price && <small>（税込）</small>}
          </strong>
        </div>
        {subscription ? (
          <div className="subscription-selection">
            <p>
              無理なく続けたい方へ。お届け間隔や変更・解約の条件は、ご利用ガイドからご確認いただけます。
            </p>
            <Link className="button button-solid" href="/subscription-guide/">
              定期便のガイドを見る
            </Link>
            <a
              className="text-link"
              href={detail.subscriptionUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              公式ショップで条件を確認 <ExternalLinkIcon />
              <span className="sr-only">（新しいタブ）</span>
            </a>
            <p className="quiet-note">
              定期便は参考表示です。このプレビューではお申し込みできません。
            </p>
          </div>
        ) : (
          <>
            <div className="quantity-row">
              <label htmlFor="product-quantity">数量</label>
              <select
                id="product-quantity"
                value={Math.min(quantity, Math.max(1, remaining))}
                disabled={!remaining}
                onChange={(event) => {
                  setQuantity(Number(event.target.value));
                  setAdded(false);
                }}
              >
                {Array.from({ length: Math.max(1, remaining) }, (_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {i + 1}
                  </option>
                ))}
              </select>
            </div>
            <button
              className="button button-solid"
              disabled={!cart.ready || !remaining}
              onClick={() => {
                cart.add(product.slug, Math.min(quantity, remaining));
                setAdded(true);
              }}
            >
              {remaining
                ? "カートに入れる（デモ）"
                : "カートの上限に達しました"}
            </button>
            <p className="cart-feedback" role="status">
              {added
                ? "デモカートに追加しました。"
                : remaining
                  ? "数量を選んで購入の流れを確認できます。"
                  : "同じ商品は9点まで追加できます。"}
            </p>
            {existing > 0 && (
              <Link className="button button-outline" href="/cart/">
                カートを見る（{cart.count}）
              </Link>
            )}
            <p className="quiet-note">
              プレビューのため、ご注文・お支払いは発生しません。
            </p>
          </>
        )}
        {price && (
          <p className="purchase-price-note">
            2026.11.30時点の参考価格です。送料・最新の販売条件は現行公式ショップをご確認ください。
          </p>
        )}
      </div>
    </div>
  );
}

export function PurchaseDetails({ product }: { product: Product }) {
  return (
    <div className="purchase-accordions" aria-label="ご購入前のご案内">
      <details>
        <summary>
          送料・お届け・返品について
          <span aria-hidden="true" />
        </summary>
        <div>
          <p>
            送料・発送時期・返品の条件は、各ご案内ページからご確認いただけます。
          </p>
          <Link href="/policies/shipping/">配送ポリシー</Link>
          <Link href="/policies/refund/">返金ポリシー</Link>
        </div>
      </details>
      {product.slug === "lipo-plus" && (
        <details>
          <summary>
            定期便について
            <span aria-hidden="true" />
          </summary>
          <div>
            <p>
              お届け間隔やお届け先の変更、休止・解約については定期便のご利用ガイドをご覧ください。
            </p>
            <Link href="/subscription-guide/">定期便ご利用ガイド</Link>
          </div>
        </details>
      )}
      <details>
        <summary>
          {product.category === "supplement" ? "原材料・商品情報" : "商品仕様"}
          <span aria-hidden="true" />
        </summary>
        <div>
          {product.slug === "lipo-plus" ? (
            <>
              <p>内容量：75g（2.5g × 30包）</p>
              <p>原材料：{detail.ingredients}</p>
            </>
          ) : (
            <p>商品ごとの仕様は、ページ下部の商品情報をご確認ください。</p>
          )}
          <a href="#information">詳しい商品情報を見る</a>
        </div>
      </details>
    </div>
  );
}
