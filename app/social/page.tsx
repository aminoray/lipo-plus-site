import { ExternalLinkIcon } from "@/components/external-link-icon";
import type { Metadata } from "next";
import { PageHeading } from "@/components/page-heading";
import { LineFriendButton } from "@/components/line-friend-button";
import { assetPath } from "@/lib/site-content";
export const metadata: Metadata = {
  title: "SNSアカウント",
  description: "LIPO PLUSのInstagramとLINE公式アカウントのご案内。",
};
export default function SocialPage() {
  return (
    <main id="main" className="inner-page social-page section-shell">
      <PageHeading
        label="STAY CONNECTED"
        title="SNSアカウント"
        description="日々の小さなプラスを、もっと身近に。"
      />
      <section className="social-instagram">
        <img
          src={assetPath("/images/products/product-with-glass.jpg")}
          alt="水のグラスとLIPO PLUS"
          width={1920}
          height={1080}
        />
        <div>
          <span className="eyebrow">INSTAGRAM</span>
          <h2>LIPO PLUSの日々。</h2>
          <p>
            商品のお知らせや、ブランドの世界観を
            <br />
            公式Instagramでお届けします。
          </p>
          <a
            href="https://www.instagram.com/lipo_plus_official/?hl=ja"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            @lipo_plus_official <ExternalLinkIcon />
            <span className="sr-only">（新しいタブで開きます）</span>
          </a>
        </div>
      </section>
      <section className="social-line">
        <div>
          <span className="eyebrow">LINE</span>
          <h2>
            LINE登録で
            <br />
            1,000円OFFクーポンGET
          </h2>
          <p>友だち追加のリンクはただいま準備中です。</p>
        </div>
        <LineFriendButton />
      </section>
    </main>
  );
}
