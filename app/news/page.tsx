import type { Metadata } from "next";
import { PageHeading } from "@/components/page-heading";
import { NewsList } from "@/components/news-list";

export const metadata: Metadata = {
  title: "最新のお知らせ",
  description: "LIPO PLUSからの最新のお知らせをお届けします。",
};
export default function NewsPage() {
  return (
    <main id="main" className="news-page inner-page section-shell">
      <PageHeading
        label="NEWS"
        title="最新のお知らせ"
        description="LIPO PLUSの新しいこと、これからのこと。"
      />
      <NewsList />
    </main>
  );
}
