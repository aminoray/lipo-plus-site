"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site-content";
import { usePathname } from "next/navigation";
import { useCart } from "@/components/commerce-provider";
import { BrandLogo } from "@/components/brand-logo";
import { LineFriendButton } from "@/components/line-friend-button";

export function BagIcon() {
  return (
    <svg
      width="18"
      height="20"
      viewBox="0 0 20 22"
      fill="none"
      aria-hidden="true"
    >
      <path d="M3 7h14l1 13H2L3 7Z" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M6.5 8V5a3.5 3.5 0 0 1 7 0v3"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  );
}

export function Header() {
  const pathname = usePathname();
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (document.querySelector("dialog[open]")) return;
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth > 1100) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <>
      <div className="preview-banner">
        <span>DESIGN PREVIEW</span>
        <span>こちらは制作中のサイトです。ご注文はできません。</span>
      </div>
      <header className="site-header">
        <Link
          className="wordmark"
          href="/"
          aria-label="LIPO PLUS トップページ"
          onClick={() => setOpen(false)}
        >
          <BrandLogo />
        </Link>
        <nav aria-label="メインナビゲーション" className="desktop-nav">
          {site.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={
                pathname.startsWith(item.href.replace(/\/$/, ""))
                  ? "page"
                  : undefined
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <Link
            href="/account/"
            className="header-icon-link"
            aria-label="会員ページ"
            onClick={() => setOpen(false)}
          >
            <svg
              width="20"
              height="22"
              viewBox="0 0 22 24"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="11"
                cy="7"
                r="4"
                stroke="currentColor"
                strokeWidth="1.2"
              />
              <path
                d="M3 22v-2a8 8 0 0 1 16 0v2"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>
            <span>会員ページ</span>
          </Link>
          <Link
            href="/cart/"
            className="header-icon-link"
            aria-label={`カート（${count}点）`}
            onClick={() => setOpen(false)}
          >
            <BagIcon />
            <span className="cart-count" aria-hidden="true">
              {count}
            </span>
          </Link>
        </div>
        <button
          className="menu-toggle"
          ref={toggle}
          aria-label={open ? "メニューを閉じる" : "メニューを開く"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
        >
          <span className={open ? "menu-lines is-open" : "menu-lines"} />
        </button>
        <nav
          id="mobile-navigation"
          className="mobile-nav"
          aria-label="モバイルナビゲーション"
          hidden={!open}
        >
          {site.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={
                pathname.startsWith(item.href.replace(/\/$/, ""))
                  ? "page"
                  : undefined
              }
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/account/" onClick={() => setOpen(false)}>
            会員ページ
          </Link>
          <Link href="/cart/" onClick={() => setOpen(false)}>
            カート（{count}）
          </Link>
          <LineFriendButton />
        </nav>
      </header>
    </>
  );
}
