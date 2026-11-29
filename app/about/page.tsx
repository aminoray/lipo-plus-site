import type { Metadata } from "next";
import Link from "next/link";
import { PageHeading } from "@/components/page-heading";
import { ProductPhoto } from "@/components/product-photo";

export const metadata: Metadata = { title: "LIPO PLUSについて" };
export default function About() {
  return (
    <main id="main" className="inner-page about-page section-shell">
      <PageHeading label="ABOUT LIPO PLUS" title="毎日に、小さなプラスを。" />
      <div className="about-opening">
        <div className="about-statement">
          <span className="eyebrow">OUR CONCEPT</span>
          <h2>
            続けることが、
            <br />
            自分を大切にする
            <br />
            時間になる。
          </h2>
          <p>
            忙しさの中で、つい後回しになる自分のこと。
            <br />
            だからこそ、ほんの少し立ち止まって、
            <br />
            自分と向き合うきっかけを。
          </p>
          <p>
            LIPO PLUSが目指すのは、
            <br />
            特別な日のためだけではなく、
            <br />
            何気ない毎日に寄り添うビタミンCです。
          </p>
        </div>
        <div className="about-art">
          <ProductPhoto />
          <span className="about-art-caption">
            EVERYDAY,
            <br />A LITTLE PLUS.
          </span>
        </div>
      </div>
      <section className="development-story">
        <div>
          <span className="eyebrow">OUR THOUGHTS</span>
          <h2>
            開発に込めたい、
            <br />
            私たちの想い。
          </h2>
        </div>
        <div className="story-copy">
          <p className="story-lead">
            「続けたい」と思えることを、
            <br />
            いちばん身近な価値に。
          </p>
          <p>
            自分のために選ぶものだから、暮らしに無理なくなじむものであってほしい。手に取るときも、日々の中に置いておくときも、少し気持ちが前を向くように。
          </p>
          <p>
            そんな存在を目指して、LIPO
            PLUSの想いを一つひとつ言葉にしていきます。
          </p>
          <div className="story-pending">
            <h3>開発ストーリー</h3>
            <p>
              開発のきっかけ、製品づくりで大切にしてきたこと、開発者のメッセージを、正式な情報とともにお届けする予定です。
            </p>
          </div>
        </div>
      </section>
      <p className="prototype-note">
        このページのコンセプト・開発への想いはコピーの草案です。実際の開発背景・製品仕様を確認して更新します。
      </p>
      <section className="inner-closing">
        <span className="eyebrow">FIND YOUR LITTLE PLUS</span>
        <h2>あなたらしい、はじめ方を。</h2>
        <Link className="button button-solid" href="/products/">
          商品一覧を見る
        </Link>
      </section>
    </main>
  );
}
