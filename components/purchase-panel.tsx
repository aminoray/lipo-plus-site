"use client";

import Link from "@/components/transition-link";
import { useState } from "react";
import { MAX_QUANTITY, Product, products } from "@/lib/catalog";
import { useCart } from "@/components/commerce-provider";
import { formatYen } from "@/lib/product-detail";

export function PurchasePanel({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const cart = useCart();
  const existing =
    cart.items.find((item) => item.slug === product.slug)?.quantity ?? 0;
  const remaining = MAX_QUANTITY - existing;
  return (
    <div className="purchase-panel">
      <div className="purchase-price">
        <span>
          {product.referencePrice ? "公式ショップ参考価格（税込）" : "販売価格"}
        </span>
        <strong>
          {product.referencePrice
            ? formatYen(product.referencePrice)
            : "準備中"}
        </strong>
      </div>
      {product.category === "supplement" && (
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
      )}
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
        {remaining ? "カートに入れる（デモ）" : "カートの上限に達しました"}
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
      <Link className="text-link" href="/guide/">
        送料・お支払いについて
      </Link>
    </div>
  );
}
