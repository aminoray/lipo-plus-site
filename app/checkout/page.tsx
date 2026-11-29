import type { Metadata } from "next";
import { PageHeading } from "@/components/page-heading";
import { CartContent, ShoppingSteps } from "@/components/cart-content";

export const metadata: Metadata = { title: "購入手続きのプレビュー" };
export default function Checkout() {
  return (
    <main id="main" className="inner-page section-shell">
      <PageHeading
        label="CHECKOUT PREVIEW"
        title="ご購入手続き"
        description="購入手続きのデモ画面です。注文・決済は発生しません。"
      />
      <ShoppingSteps active="checkout" />
      <CartContent checkout />
    </main>
  );
}
