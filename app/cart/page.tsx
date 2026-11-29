import type { Metadata } from "next";
import { PageHeading } from "@/components/page-heading";
import { CartContent, ShoppingSteps } from "@/components/cart-content";

export const metadata: Metadata = { title: "カート" };
export default function Cart() {
  return (
    <main id="main" className="inner-page section-shell">
      <PageHeading
        label="YOUR SHOPPING BAG"
        title="カート"
        description="あなたの毎日に、小さなプラスを。"
      />
      <ShoppingSteps active="cart" />
      <CartContent />
    </main>
  );
}
