import type { Metadata } from "next";
import { PageHeading } from "@/components/page-heading";
import { AccountPanel } from "@/components/account-panel";

export const metadata: Metadata = { title: "会員ページ" };
export default function Account() {
  return (
    <main id="main" className="inner-page section-shell">
      <PageHeading
        label="MY LIPO PLUS"
        title="会員ページ"
        description="あなたとLIPO PLUSをつなぐ、いつもの場所。"
      />
      <AccountPanel />
    </main>
  );
}
