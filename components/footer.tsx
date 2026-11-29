import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <Link
          className="footer-logo"
          href="/"
          aria-label="LIPO PLUS トップページ"
        >
          <BrandLogo />
        </Link>
        <p>続けたくなる、ビタミンC。</p>
      </div>
      <div className="footer-links">
        <Link href="/about/">About</Link>
        <Link href="/products/">商品一覧</Link>
        <Link href="/ambassadors/">アンバサダー</Link>
        <Link href="/c-lab/">C Lab</Link>
        <Link href="/news/">お知らせ</Link>
        <Link href="/account/">会員ページ</Link>
        <Link href="/contact/">お問い合わせ</Link>
        <Link href="/#faq">よくあるご質問</Link>
        <Link href="/guide/">お買い物ガイド</Link>
      </div>
      <div className="footer-bottom">
        <span>© 2026 LIPO PLUS</span>
        <span>DESIGN PREVIEW — NOT FOR SALE</span>
      </div>
    </footer>
  );
}
