import type { Metadata } from "next";
import Link from "@/components/transition-link";
import { PageHeading } from "@/components/page-heading";
import { policyLinks } from "@/lib/navigation";
import { DrawArrow } from "@/components/motion/draw-arrow";
export const metadata: Metadata = { title: "お買い物ガイド" };
const guides = [
  {
    title: "配送ポリシー",
    description: "送料とお届けについて。",
    href: "/policies/shipping/",
  },
  {
    title: "定期便ご利用ガイド",
    description: "お届けのペースやお手続きについて。",
    href: "/subscription-guide/",
  },
  {
    title: "返金ポリシー",
    description: "返品・交換をご希望のときに。",
    href: "/policies/refund/",
  },
  {
    title: "よくある質問",
    description: "商品やお買い物に関する疑問に。",
    href: "/faq/",
  },
  {
    title: "会員ページ",
    description: "会員サービスのご案内。",
    href: "/account/",
  },
  {
    title: "LIPO PLUSの飲み方",
    description: "暮らしに合わせた、取り入れ方。",
    href: "/c-lab/how-to-enjoy/",
  },
];
export default function Guide() {
  return (
    <main id="main" className="inner-page support-page section-shell">
      <PageHeading
        label="SHOPPING GUIDE"
        title="お買い物ガイド"
        description="はじめての方も、いつもの方も。気になることはこちらから。"
      />
      <p className="support-notice">
        新しいオンラインストアを準備しています。現在はデザインプレビューのため、ご注文・お支払いはできません。
      </p>
      <div className="guide-link-grid">
        {guides.map((guide) => (
          <Link href={guide.href} key={guide.href}>
            <h2>{guide.title}</h2>
            <p>{guide.description}</p>
            <DrawArrow />
          </Link>
        ))}
      </div>
      <section className="support-section">
        <h2>お支払いについて</h2>
        <p>
          Amazon
          Payの導入を予定しています。利用可能な決済方法や定期便での対応は、本公開時にご案内します。
        </p>
      </section>
      <section className="support-section">
        <h2>ご利用に関する情報</h2>
        <div className="guide-policy-links">
          {policyLinks.map((item) => (
            <Link key={item.href} href={item.href} className="text-link">
              {item.label} →
            </Link>
          ))}
        </div>
      </section>
      <Link href="/contact/" className="button button-outline">
        お問い合わせ
      </Link>
    </main>
  );
}
