# 提供された写真・C Labロゴ

2026-11-29にユーザーから提供された素材です。商品写真・リポソーム説明画像はファイルを加工せず使用しています。表示枠に合わせたトリミングのみCSSで調整しています。

| 元ファイル                  | サイト内のファイル                              | 使用箇所                                                          |
| --------------------------- | ----------------------------------------------- | ----------------------------------------------------------------- |
| 3のコピー.jpg               | `public/images/products/product-with-glass.jpg` | トップの商品紹介、商品一覧、商品ギャラリー、Aboutの関連リンク     |
| 86.jpg                      | `public/images/products/powder-detail.jpg`      | トップのブランド紹介、About、商品ギャラリー                       |
| 3のコピー2.jpg              | `public/images/products/product-flatlay.jpg`    | About、商品ギャラリー                                             |
| 97.jpg                      | `public/images/products/stick-in-hand.jpg`      | About、商品ギャラリー                                             |
| リポソームビタミンCとは.png | `public/images/about/liposomal-vitamin-c.png`   | 特徴ページ・商品ページのリポソーム説明。画像全体を表示し、原寸で開けるリンクを追加 |

商品ギャラリーはサプリメントの詳細ページに配置しています。10本入り・3本お試しには共通写真である旨を表示しています。ギフト・ショッパーの仕様を示す写真としては使用していません。

## C Labロゴ

ユーザー提供の `Cラボ.ai` は3つのアートボードを持つPDF互換AIでした。アウトラインのパスを直接抽出し、元の形状と配置を保ったまま、正方形アートボードの余白を取り除いています。フォントへの置き換えや引き伸ばしはしていません。

- `public/images/logos/c-lab-logo.svg`: 2ページ目、BY LIPO PLUS付きの16パス。トップとマガジン一覧に使用。
- `public/images/logos/c-lab-mark.svg`: 3ページ目、ロゴ単体の6パス。記事見出しと小さな表示に使用。
- 色: 元データのレンダリングで確認したオレンジ `#F1AB3F`。
- 背景: 透明。

## アンバサダー写真（2026-11-30更新）

ユーザー指定の公式ページ `https://tokyo-s-labo.co.jp/athletes` の氏名・英字表記・競技名・掲載順を使用。掲載対象は `lib/ambassadors.ts` の8名で管理しています。

同ページの画像配信URL（`/_next/image`、幅1080・品質75）から取得した写真を、`public/images/ambassadors/` に保存しています。以下の元画像パスは `https://tokyo-s-labo.co.jp/images/athletes/` 配下です。

| 氏名 | 元画像 | 保存ファイル |
| --- | --- | --- |
| 石田 協 | `kano.jpg` | `kano-ishida.jpg` |
| 根本 風花 | `nemoto.jpg` | `fuka-nemoto.jpg` |
| 今井 芳樹 | `yoshiki_imai.jpg` | `yoshiki-imai.jpg` |
| 大瀧 一貴 | `kazuki_ohtaki.jpg` | `kazuki-ohtaki.jpg` |
| 小堀 桃子 | `kobori_momoko.jpg` | `momoko-kobori.jpg` |
| 山根 飛来 | `hirai_yamane.jpg` | `hirai-yamane.jpg` |
| 岩本 憧子 | `ako.JPG` | `ako-iwamoto.jpg` |
| 加藤 翔大 | `shota_kato.jpg` | `shota-kato.jpg` |

各写真は正方形の枠内に全体を収め、切り抜きや引き伸ばしを行いません。既存の4名をまとめたメインバナーは継続使用し、Aboutの関連リンクでも元の縦横比で全体を表示します。
