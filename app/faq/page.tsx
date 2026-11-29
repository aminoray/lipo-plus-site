import type { Metadata } from "next";
import Link from "@/components/transition-link";
import { PageHeading } from "@/components/page-heading";
import { FaqBrowser } from "@/components/faq-browser";
export const metadata: Metadata = {
  title: "よくある質問",
  description: "LIPO PLUSの商品・飲み方、ご注文、定期便などのよくある質問。",
};
export default function FaqPage() {
  return (
    <main id="main" className="inner-page faq-page section-shell">
      <PageHeading
        label="QUESTIONS & ANSWERS"
        title="よくある質問"
        description="気になることを、ひとつずつ。"
      />
      <FaqBrowser />
      <aside className="support-callout">
        <div>
          <h2>お探しの答えが見つからないときは。</h2>
          <p>お問い合わせページもご覧ください。</p>
        </div>
        <Link className="button button-outline" href="/contact/">
          お問い合わせ
        </Link>
      </aside>
    </main>
  );
}
