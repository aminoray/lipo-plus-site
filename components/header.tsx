"use client";

import { ExternalLinkIcon } from "@/components/external-link-icon";

import Link from "@/components/transition-link";
import { useEffect, useRef, useState } from "react";
import { navigation, policyLinks, type NavigationLink } from "@/lib/navigation";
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
  const [compact, setCompact] = useState(false);
  const [group, setGroup] = useState<string | null>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const groupToggles = useRef<Record<string, HTMLButtonElement | null>>({});
  const closeMenus = () => {
    setOpen(false);
    setGroup(null);
  };

  useEffect(() => {
    const update = () => setCompact(window.scrollY >= 80);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    setOpen(false);
    setGroup(null);
  }, [pathname]);

  useEffect(() => {
    if (!open && !group) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (document.querySelector("dialog[open]")) return;
      if (event.key === "Escape") {
        if (group) {
          groupToggles.current[
            `${open ? "mobile" : "desktop"}-${group}`
          ]?.focus();
          setGroup(null);
        } else {
          setOpen(false);
          toggle.current?.focus();
        }
      }
    };
    const onResize = () => {
      if (window.innerWidth > 1100) setOpen(false);
      setGroup(null);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) closeMenus();
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open, group]);

  const navLink = (item: NavigationLink) =>
    item.external ? (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={closeMenus}
      >
        {item.label} <ExternalLinkIcon />
        <span className="sr-only">（新しいタブで開きます）</span>
      </a>
    ) : (
      <Link
        href={item.href}
        aria-current={
          pathname.replace(/\/$/, "") === item.href.replace(/\/$/, "")
            ? "page"
            : undefined
        }
        onClick={closeMenus}
      >
        {item.label}
      </Link>
    );

  const navItems = (surface: "desktop" | "mobile") =>
    navigation.map((item) => (
      <li
        className="nav-group"
        key={item.href}
        onBlur={(event) => {
          if (
            event.relatedTarget &&
            !event.currentTarget.contains(event.relatedTarget as Node)
          )
            setGroup((current) => (current === item.label ? null : current));
        }}
      >
        <div className="nav-group-heading">
          {navLink(item)}
          {item.children && (
            <button
              type="button"
              className="nav-expand"
              ref={(el) => {
                groupToggles.current[`${surface}-${item.label}`] = el;
              }}
              aria-label={`${item.label}の子メニュー${group === item.label ? "を閉じる" : "を開く"}`}
              aria-expanded={group === item.label}
              aria-controls={`${surface}-submenu-${item.label}`}
              onClick={() => setGroup(group === item.label ? null : item.label)}
            >
              <span aria-hidden="true" />
            </button>
          )}
        </div>
        {item.children && (
          <ul
            className="nav-submenu"
            id={`${surface}-submenu-${item.label}`}
            hidden={group !== item.label}
          >
            {item.children.map((child) => (
              <li key={child.href}>{navLink(child)}</li>
            ))}
          </ul>
        )}
      </li>
    ));

  return (
    <>
      <div className="preview-banner">
        <span>DESIGN PREVIEW</span>
        <span>こちらは制作中のサイトです。ご注文はできません。</span>
      </div>
      <div className="header-reserve">
        <header
          className={`site-header${compact ? " is-compact" : ""}`}
          ref={header}
        >
          <Link
            className="wordmark"
            href="/"
            aria-label="LIPO PLUS トップページ"
            onClick={closeMenus}
          >
            <BrandLogo color="orange" />
          </Link>
          <nav aria-label="メインナビゲーション" className="desktop-nav">
            <ul className="navigation-list">{navItems("desktop")}</ul>
          </nav>
          <div className="header-actions">
            <Link
              href="/account/"
              className="header-icon-link"
              aria-label="会員ページ"
              onClick={closeMenus}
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
              onClick={closeMenus}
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
            onClick={() => {
              setOpen(!open);
              setGroup(null);
            }}
          >
            <span className={open ? "menu-lines is-open" : "menu-lines"} />
          </button>
          <nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="モバイルナビゲーション"
            hidden={!open}
          >
            <ul className="navigation-list">{navItems("mobile")}</ul>
            <Link href="/account/" onClick={closeMenus}>
              会員ページ
            </Link>
            <Link href="/cart/" onClick={closeMenus}>
              カート（{count}）
            </Link>
            <LineFriendButton />
            <div className="mobile-policy-links">
              {policyLinks.map((item) => (
                <div key={item.href}>{navLink(item)}</div>
              ))}
            </div>
          </nav>
        </header>
      </div>
    </>
  );
}
