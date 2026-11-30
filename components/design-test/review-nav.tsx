import Link from "next/link";
import { designTests, designTestPath, type DesignTestSlug } from "@/lib/design-tests";

export function ReviewNav({ current }: { current: DesignTestSlug }) {
  return <div className="dt-review-nav">
    <Link href="/design-test/" className="dt-review-home">← デザインテスト</Link>
    <nav aria-label="比較するデザイン">
      {designTests.map((design) => <Link key={design.slug} href={`${designTestPath(design.slug)}#main`} aria-label={`${design.letter}：${design.title}`} aria-current={current === design.slug ? "page" : undefined}>{design.letter}<span>{design.title}</span></Link>)}
    </nav>
    <Link className="dt-review-feedback" href={`/design-test/?design=${current}#feedback`}>感想を書く</Link>
  </div>;
}
