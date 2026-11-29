"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site-content";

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
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth > 760) setOpen(false);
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
          LIPO PLUS<span>EVERYDAY, A LITTLE PLUS.</span>
        </Link>
        <nav aria-label="メインナビゲーション" className="desktop-nav">
          {site.navigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href="/products/lipo-plus/" className="header-shop" aria-label="商品を見る">
          <BagIcon />
          <span>商品を見る</span>
        </Link>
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
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/products/lipo-plus/" onClick={() => setOpen(false)}>
            商品詳細を見る
          </Link>
        </nav>
      </header>
    </>
  );
}
