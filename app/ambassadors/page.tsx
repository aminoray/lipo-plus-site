import type { Metadata } from "next";
import Link from "next/link";
import { PageHeading } from "@/components/page-heading";

export const metadata: Metadata = { title: "オフィシャルアンバサダー" };
export default function Ambassadors() {
  return (
    <main id="main" className="inner-page section-shell">
      <PageHeading
        label="OFFICIAL AMBASSADORS"
        title="挑む日々の、そのそばに。"
        description="人と、LIPO PLUS。アスリートの素顔や、日々の想いを伝えていく場所。"
      />
      <section className="ambassador-feature">
        <div className="portrait-placeholder">
          <span className="eyebrow">PEOPLE & LIPO PLUS</span>
          <span className="portrait-type" aria-hidden="true">
            Beyond
            <br />
            the everyday.
          </span>
          <span className="quiet-note">紹介写真を準備中</span>
        </div>
        <div className="ambassador-story">
          <span className="eyebrow">MEET OUR AMBASSADORS</span>
          <h2>
            オフィシャル
            <br />
            アンバサダー
          </h2>
          <p>
            一人ひとりの挑戦。
            <br />
            自分と向き合う日々。
            <br />
            その人らしい物語を、ここから。
          </p>
          <div className="story-pending">
            <h3>紹介コンテンツを準備中です。</h3>
            <p>
              お名前、競技・活動、プロフィール、LIPO
              PLUSとのエピソードを掲載する予定です。
            </p>
          </div>
        </div>
      </section>
      <div className="ambassador-topics">
        <section>
          <span className="eyebrow">PROFILE</span>
          <h2>その人を知る。</h2>
          <p>アスリートやアンバサダーの活動・プロフィールをご紹介します。</p>
        </section>
        <section>
          <span className="eyebrow">INTERVIEW</span>
          <h2>想いに触れる。</h2>
          <p>大切にしていること、挑戦の背景をインタビューでお届けします。</p>
        </section>
        <section>
          <span className="eyebrow">DAILY ROUTINE</span>
          <h2>日常をのぞく。</h2>
          <p>
            愛用シーンや暮らしとの関わりを、本人の言葉と写真でお伝えします。
          </p>
        </section>
      </div>
      <p className="prototype-note">
        紹介者・契約関係・愛用の事実は未確認のため、実名・写真・推薦コメントは掲載していません。正式な情報と掲載許可の確認後に更新します。
      </p>
      <section className="inner-closing">
        <span className="eyebrow">OUR PHILOSOPHY</span>
        <h2>LIPO PLUSが大切にしたいこと。</h2>
        <Link className="button button-outline" href="/about/">
          ブランドの想いを読む
        </Link>
      </section>
    </main>
  );
}
