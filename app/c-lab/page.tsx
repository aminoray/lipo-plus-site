import type { Metadata } from "next";
import Link from "@/components/transition-link";
import { MagazineBrowser } from "@/components/magazine-browser";
import { CLabLogo } from "@/components/c-lab-logo";
import "./magazine.css";

export const metadata: Metadata = {
  title: "C Lab",
  description:
    "ビタミンCを、もっと身近に。基礎知識から食と暮らしのヒントまで、LIPO PLUSのマガジン。",
};
export default function MagazinePage() {
  return (
    <main id="main" className="magazine-page clab-page section-shell">
      <nav className="breadcrumbs" aria-label="パンくず">
        <Link href="/">HOME</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">C Lab</span>
      </nav>
      <header className="clab-masthead">
        <h1 className="clab-wordmark">
          <CLabLogo />
        </h1>
        <p>ビタミンCを、もっと身近に。</p>
        <span>食と暮らしを楽しむ、LIPO PLUSのWebマガジン。</span>
      </header>
      <MagazineBrowser />
      <p className="editorial-note">
        C Labでは、ビタミンCの豆知識やLIPO
        PLUSの飲み方をお届けしています。参考資料は各記事に掲載しています。
      </p>
    </main>
  );
}
