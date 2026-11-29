import Link from "next/link";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <Link className="footer-logo" href="/">
          LIPO PLUS
        </Link>
        <p>続けたくなる、ビタミンC。</p>
      </div>
      <div className="footer-links">
        <Link href="/#about">LIPO PLUSについて</Link>
        <Link href="/products/lipo-plus/">商品紹介</Link>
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
