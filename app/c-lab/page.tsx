import type { Metadata } from "next";
import Link from "@/components/transition-link";
import { magazineArticles, formatEditorialDate } from "@/lib/magazine";
import { MagazineVisual } from "@/components/magazine-card";
import { MagazineBrowser } from "@/components/magazine-browser";
import { CLabLogo } from "@/components/c-lab-logo";

export const metadata: Metadata = {
  title: "C Lab",
  description:
    "ビタミンCを、もっと身近に。基礎知識から食と暮らしのヒントまで、LIPO PLUSのマガジン。",
};
export default function MagazinePage() {
  const featured = magazineArticles[0];
  return (
    <main id="main" className="magazine-page section-shell">
      <nav className="breadcrumbs" aria-label="パンくず">
        <Link href="/">HOME</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">C Lab</span>
      </nav>
      <header className="magazine-heading">
        <h1 className="clab-wordmark">
          <CLabLogo />
        </h1>
        <div>
          <h2>ビタミンCを、もっと身近に。</h2>
          <p>
            知ることから、暮らしに小さなプラスを。
            <br />
            ビタミンCの豆知識と、毎日を楽しむヒント。
          </p>
        </div>
      </header>
      <article className="magazine-feature">
        <Link href={`/c-lab/${featured.slug}/`}>
          <MagazineVisual article={featured} priority />
          <div className="magazine-feature-copy">
            <span className="eyebrow">PICK UP</span>
            <div className="editorial-meta">
              <span>{featured.category}</span>
              <time dateTime={featured.date}>
                {formatEditorialDate(featured.date)}
              </time>
            </div>
            <h2>
              {(featured.featureTitleLines ?? [featured.title]).map((line) => (
                <span className="feature-title-line" key={line}>
                  {line}
                </span>
              ))}
            </h2>
            <p>{featured.description}</p>
            <span className="text-link">記事を読む</span>
          </div>
        </Link>
      </article>
      <MagazineBrowser />
      <p className="editorial-note">
        C Labでは、ビタミンCの豆知識やLIPO
        PLUSの飲み方をお届けしています。参考資料は各記事に掲載しています。
      </p>
    </main>
  );
}
