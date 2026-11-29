"use client";

import Link from "@/components/transition-link";
import { useState } from "react";

export function AccountPanel() {
  const [mode, setMode] = useState<"login" | "register" | "member">("login");
  const [section, setSection] = useState<"overview" | "orders" | "profile">(
    "overview",
  );

  if (mode === "member")
    return (
      <div className="member-layout">
        <nav className="member-navigation" aria-label="会員メニュー">
          {(
            [
              { id: "overview", label: "マイページ" },
              { id: "orders", label: "ご注文履歴" },
              { id: "profile", label: "会員情報" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              aria-pressed={section === item.id}
              onClick={() => setSection(item.id)}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => {
              setMode("login");
              setSection("overview");
            }}
          >
            デモを終了する
          </button>
        </nav>
        <section className="member-content" aria-live="polite">
          <span className="eyebrow">MEMBER PREVIEW</span>
          {section === "overview" ? (
            <>
              <h2>こんにちは、ゲストさま。</h2>
              <p>あなたの毎日に、小さなプラスを。</p>
              <div className="member-shortcuts">
                <button onClick={() => setSection("orders")}>
                  <span>ORDER HISTORY</span>
                  <strong>ご注文履歴を確認する</strong>
                </button>
                <button onClick={() => setSection("profile")}>
                  <span>YOUR PROFILE</span>
                  <strong>会員情報を確認する</strong>
                </button>
              </div>
              <Link className="text-link" href="/products/">
                商品一覧を見る
              </Link>
            </>
          ) : section === "orders" ? (
            <>
              <h2>ご注文履歴</h2>
              <div className="empty-state compact">
                <p>ご注文履歴はありません。</p>
                <p className="quiet-note">
                  デモカートの内容は、実際の注文として記録されません。
                </p>
                <Link href="/products/" className="button button-outline">
                  商品を選ぶ
                </Link>
              </div>
            </>
          ) : (
            <>
              <h2>会員情報</h2>
              <dl className="profile-details">
                <div>
                  <dt>お名前</dt>
                  <dd>プレビュー ゲスト</dd>
                </div>
                <div>
                  <dt>メールアドレス</dt>
                  <dd>preview@example.com</dd>
                </div>
                <div>
                  <dt>お届け先</dt>
                  <dd>未登録</dd>
                </div>
              </dl>
              <p>
                サンプル情報を表示しています。個人情報の登録・変更はできません。
              </p>
            </>
          )}
          <p className="prototype-note">
            デモ表示です。ログイン・会員登録は行われていません。
          </p>
        </section>
      </div>
    );

  return (
    <div className="account-entry">
      <section className="account-form">
        <div className="filter-list" aria-label="会員ページの表示">
          <button
            aria-pressed={mode === "login"}
            onClick={() => setMode("login")}
          >
            ログイン
          </button>
          <button
            aria-pressed={mode === "register"}
            onClick={() => setMode("register")}
          >
            新規会員登録
          </button>
        </div>
        <h2>
          {mode === "login"
            ? "おかえりなさい。"
            : "LIPO PLUSを、あなたの毎日に。"}
        </h2>
        <p>
          {mode === "login"
            ? "会員ページの使い心地を、デモでご確認いただけます。"
            : "会員登録後の画面を、サンプル情報で体験できます。"}
        </p>
        <div className="sample-fields">
          {mode === "register" && (
            <label>
              お名前
              <input value="プレビュー ゲスト" readOnly autoComplete="off" />
            </label>
          )}
          <label>
            メールアドレス
            <input value="preview@example.com" readOnly autoComplete="off" />
          </label>
          <label>
            パスワード
            <input
              type="password"
              value="preview-only"
              readOnly
              autoComplete="off"
            />
          </label>
        </div>
        <button
          className="button button-solid"
          onClick={() => setMode("member")}
        >
          {mode === "login"
            ? "ログインする（デモ）"
            : "会員登録後の画面を見る（デモ）"}
        </button>
        <p className="quiet-note">
          表示は固定のサンプルです。実際のメールアドレスやパスワードは入力できません。
        </p>
      </section>
      <aside className="account-message">
        <span className="eyebrow">A LITTLE PLUS, FOR YOU.</span>
        <span className="large-plus" aria-hidden="true">
          +
        </span>
        <h2>
          続ける時間を、
          <br />
          もっと心地よく。
        </h2>
        <p>
          ご注文履歴や会員情報を、
          <br />
          ひとつの場所で。
        </p>
        <Link href="/about/" className="text-link">
          LIPO PLUSの想いを読む
        </Link>
      </aside>
    </div>
  );
}
