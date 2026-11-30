# 開発者の想い・開発ストーリー

AboutのCONCEPT・OUR BELIEFの後に「開発者の想い」の要約と詳細ページへのボタンを配置し、`/about/development-story/` に遷移します。About目次・共通メニューのAbout子階層・フッターにも導線があります。3つの商品特徴とリポソーム説明は、独立した `/features/` に移しています。

## 原稿の扱い

2026-11-30、ユーザー指定のPage「LIPO PLUS 開発者の想いとAbout用要約」の原稿に差し替えました。「専用ページ用本文」を開発ストーリーに全7章で掲載し、「Aboutページ用要約」をAboutの紹介に使用しています。原稿の文言・段落・強調・NIH参考リンクを保ち、「仮原稿」表示を解除しています。署名は原稿どおり「CEO 竹田」です。

`lib/founder-content.ts` の `introduction`、`chapters`、`headline`、`teaserHeadline`、`teaser` が原稿の管理箇所です。`chapters` から目次を生成します。`components/story-paragraph.tsx` で段落・強調・引用・参考リンクを表示しています。

## 写真

ユーザー提供の「1111111 2.PNG」をbuilt-in image_genで編集。依頼に従い、限界突破の商品を取り除き、LIPO PLUSだけを持つ構図にし、背景とTシャツの東京サプリメントラボのロゴをLIPO PLUSに置き換えました。`public/images/about/takeda-lipo-plus.png` をAbout紹介と開発ストーリーの両方で使用し、縦横比3:2を保って全体を表示します。編集前の原本は変更していません。

## デザイン

白を基調に既存のオレンジ・ブラウン・ニュートラルを使用。PCは目次＋横幅660pxの本文、スマホは1列で本文15px・行間2.15。見出しは意味の区切りで改行。本文中の引用を控えめな背景と線で区切り、末尾にAboutへ戻る導線を配置しています。
