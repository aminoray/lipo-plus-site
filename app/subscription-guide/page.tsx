import type { Metadata } from "next";
import { SupportDocument } from "@/components/support-document";
import { officialSources, subscriptionSections } from "@/lib/support-content";
export const metadata: Metadata = { title: "定期便ご利用ガイド" };
export default function SubscriptionGuidePage() {
  return (
    <SupportDocument
      title="定期便ご利用ガイド"
      label="SUBSCRIPTION GUIDE"
      description="毎日の習慣を、あなたのペースで。"
      sections={subscriptionSections}
      source={officialSources.subscription}
      sourceLabel="現在の公式ショップの定期便を見る"
      notice="新しいオンラインストアの定期便は準備中です。現在のご契約を確認・変更するためのページではありません。"
    />
  );
}
