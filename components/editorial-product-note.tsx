import Link from "@/components/transition-link";
import { assetPath } from "@/lib/site-content";
export function EditorialProductNote() {
  return (
    <aside className="story-product-note" aria-label="LIPO PLUSの商品紹介">
      <img
        src={assetPath("/images/products/product-with-glass.jpg")}
        alt="LIPO PLUSとグラス"
        width={1920}
        height={1080}
        loading="lazy"
      />
      <div>
        <span className="story-kicker">A LITTLE PLUS, EVERY DAY</span>
        <h2>続けたくなる、ビタミンC。</h2>
        <p>
          今の私も、これからの私も、大切に。
          <br />
          LIPO PLUSを、あなたの毎日に。
        </p>
        <Link href="/products/" className="button button-outline">
          商品を見る
        </Link>
      </div>
    </aside>
  );
}
