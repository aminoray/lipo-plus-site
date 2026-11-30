import { ExternalLinkIcon } from "@/components/external-link-icon";
import Link from "@/components/transition-link";
import { BrandLogo } from "@/components/brand-logo";
import { navigation, policyLinks } from "@/lib/navigation";
export function Footer() {
  const groups = navigation.filter((group) => group.children);
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <Link
          className="footer-logo"
          href="/"
          aria-label="LIPO PLUS トップページ"
        >
          <BrandLogo color="orange" />
        </Link>
        <p>続けたくなる、ビタミンC。</p>
      </div>
      <nav className="footer-directory" aria-label="フッターナビゲーション">
        {groups.map((group) => (
          <div key={group.href}>
            <h2>
              <Link href={group.href}>{group.label}</Link>
            </h2>
            <ul>
              {group.children?.map((item) => (
                <li key={item.href}>
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item.label} <ExternalLinkIcon />
                      <span className="sr-only">（新しいタブで開きます）</span>
                    </a>
                  ) : (
                    <Link href={item.href}>{item.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      <div className="footer-contact-links">
        <Link href="/contact/">お問い合わせ</Link>
        <Link href="/design-test/">デザインテスト</Link>
        <a
          href="https://www.instagram.com/lipo_plus_official/?hl=ja"
          target="_blank"
          rel="noopener noreferrer"
        >
          Instagram <ExternalLinkIcon />
          <span className="sr-only">（新しいタブで開きます）</span>
        </a>
      </div>
      <nav className="footer-policy-links" aria-label="規約・ポリシー">
        {policyLinks.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="footer-bottom">
        <span>© 2026 LIPO PLUS</span>
        <span>DESIGN PREVIEW — NOT FOR SALE</span>
      </div>
    </footer>
  );
}
