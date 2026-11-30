# Aboutと特徴ページの役割

2026-11-30、Aboutの内容を整理する依頼に対応。

| ページ          | URL                         | 主な内容                                                   |
| --------------- | --------------------------- | ---------------------------------------------------------- |
| About           | `/about/`                   | CONCEPT・OUR BELIEF・開発者の想いの要約                    |
| 開発ストーリー  | `/about/development-story/` | CEO竹田の原稿全文。既存URLと本文を維持                     |
| LIPO PLUSの特徴 | `/features/`                | OUR APPROACHの導入・特徴01〜03・リポソームの説明と提供画像 |

Aboutから移した原稿は `lib/features-content.ts` で管理し、文言と指定された見出しの改行を維持しています。コンセプト・信念は `lib/about-content.ts`、開発ストーリーは `lib/founder-content.ts` に分けています。

ヘッダーとモバイルメニューの「About」「商品一覧」に特徴ページを追加。共通データから生成するフッターにも反映されます。About末尾の紹介カード、商品一覧、商品詳細のリポソームリンク、FAQからも特徴ページへ遷移できます。特徴ページ末尾には商品一覧・飲み方・Aboutへのリンクがあります。

旧 `/about/#approach-title`、`#principle-01`〜`#principle-03`、`#liposome-title` は `AboutLegacyAnchors` で新しい同名アンカーへ置換遷移します。GitHub Pagesの静的配信で動作し、JavaScript無効時は特徴ページへの紹介カードの位置に移動します。
