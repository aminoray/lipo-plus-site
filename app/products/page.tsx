import type { Metadata } from "next";
import { PageHeading } from "@/components/page-heading";
import { Catalog } from "@/components/catalog";

export const metadata: Metadata = { title: "商品一覧" };
export default function Products() {
  return (
    <main id="main" className="inner-page section-shell">
      <PageHeading
        label="PRODUCT LINEUP"
        title="あなたの毎日に、LIPO PLUS。"
        description="自分のために。大切な人のために。あなたらしい、はじめ方を。"
      />
      <Catalog />
      <p className="prototype-note">
        価格・販売条件は準備中です。画像は共通の参考画像または仮イメージで、各商品の正式なパッケージではありません。
      </p>
    </main>
  );
}
