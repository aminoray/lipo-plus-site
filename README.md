# LIPO PLUS — ECデザインプレビュー

Next.js / React / TypeScriptで作る、LIPO PLUSのECサイト刷新用モックアップです。GitHub Pagesへ静的ファイルを公開し、同じURLを見ながら改善できます。

- 共有URL: https://aminoray.github.io/lipo-plus-site/
- リポジトリ: https://github.com/aminoray/lipo-plus-site

## 起動

Node.js 22以上を使用します。

```sh
npm ci
npm run dev
```

開発プレビュー: http://127.0.0.1:3000

```sh
npm run typecheck
npm run build
npm run preview
```

静的出力は `out/`、静的プレビューは http://127.0.0.1:4173 です。`NEXT_PUBLIC_BASE_PATH`を指定してビルドした場合は、そのサブディレクトリ下で配信してください。

## ページ

- `/`: メインビジュアル、ブランド紹介、商品、FAQ
- `/about/`: About — 朝の光のビジュアル、コンセプト、大切にしたいこと、商品への想い、関連ページへの導線（コピー草案）
- `/products/`: 5商品の一覧・カテゴリー切り替え
- `/products/lipo-plus/`: 30本入りの商品詳細
- `/products/10-sticks/`: 10本入りの商品詳細
- `/products/trial/`: 3本お試しの商品詳細
- `/products/gift/`: ギフトの商品詳細
- `/products/shopper/`: ショッパーの商品詳細
- `/cart/` / `/checkout/`: 数量変更・削除・購入手続きのデモ
- `/account/`: ログイン・新規登録後のマイページ・注文履歴・会員情報のデモ
- `/ambassadors/`: 公式掲載情報に基づく5名のアンバサダー紹介・インタビューへのリンク
- `/contact/`: 入力・確認・修正・完了画面までのデモフォーム
- `/guide/`: 販売準備中のお買い物ガイド
- `404.html`: 見つからないページ

メインビジュアルはユーザー提供画像をそのまま利用しています。商品部分の写真はCSSで同じ画像の表示範囲を調整しています。背景のCモチーフはCSSによる装飾であり、成分や作用を説明する科学図ではありません。

正式なロゴはユーザー提供のAI内のアウトラインから抽出しています。Cマークの3パスを除き、LIPO PLUSの8文字のパスと配置を維持しています。背景透過、黒 `#000000`・白 `#FFFFFF`・オレンジ `#F1AB3F` の3版を用意し、ヘッダーとフッターには黒版を使用しています。

## GitHub Pagesへの初回公開

1. 自分のGitHubアカウントに新規リポジトリを作成します（例: `lipo-plus-site`）。無料プランでPagesを利用する場合は公開リポジトリを選びます。公開リポジトリのソースと素材は第三者から閲覧できます。
2. このフォルダをリポジトリのルートとしてコミット・pushします。
3. リポジトリの Settings → Pages → Build and deployment → Source を **GitHub Actions** にします。
4. Actions → **Deploy Next.js to GitHub Pages** を実行します。以後は `main` へのpushで自動更新されます。
5. 成功後、Pagesの表示URLを共有します。通常は `https://<アカウント名>.github.io/<リポジトリ名>/` です。

ワークフローはGitHubから正しい `base_path` を取得するため、リポジトリ名を変更してもコード中のURLを書き換える必要はありません。

## よく編集するファイル

カラーパレットは `app/globals.css` のCSS変数で管理します。ベースは `#FFFFFF`、アクセントは `#F1AB3F`、背景・罫線・装飾は `#F4F1EC` / `#E8E2D8` / `#DAD3C6` / `#CFC7B8`。本文とボタンラベルは読みやすい濃色を使用します。提供された画像内の色は変更していません。

- `app/page.tsx`: トップの構成・コピー
- `app/globals.css`: 色・余白・書体・レスポンシブ表示
- `lib/site-content.ts`: 商品の基本情報、ナビゲーション、FAQ
- `lib/catalog.ts`: 5商品の情報・URL・カートデータの検証
- `lib/ambassadors.ts`: アンバサダーの名前・競技・画像・公開済みインタビューのリンク
- `app/products/[slug]/page.tsx`: 共通の商品詳細・レビュー・雑誌掲載枠
- `app/pages.css`: 追加ページのデザイン・レスポンシブ表示
- `app/about.css`: Aboutの写真・タイポグラフィ・余白・レスポンシブ表示
- `docs/about-image.md`: Aboutの画像生成プロンプト・素材の扱い
- `components/commerce-provider.tsx`: デモカート（タブ内のsessionStorage）
- `components/account-panel.tsx` / `components/contact-form.tsx`: 会員・お問い合わせのデモ
- `public/images/lipo-plus-hero.png`: 提供されたメインビジュアル
- `public/images/ambassadors/`: 提供されたアンバサダーバナー・公式掲載写真
- `public/images/logos/`: 提供AIから抽出した文字ロゴ（黒・白・オレンジのSVG）
- `components/brand-logo.tsx`: ヘッダー・フッター共通の正式ロゴ
- `.github/workflows/deploy.yml`: 自動公開設定

## モックと本番の区別

この版では実際の注文・決済・会員登録・お問い合わせ送信は行いません。Amazon Payは本公開時の導入予定で、現在は未接続です。公開プレビューにはnoindexとrobots.txtを設定していますが、アクセス制限ではありません。

デモカートは商品IDと数量だけを同じタブのsessionStorageに保持します（各商品1〜9点）。会員情報は固定サンプルで、メールアドレスやパスワードの入力・保存はできません。お問い合わせフォームはブラウザ内のメモリだけで動作し、確認・修正の後にデモ完了画面を表示します。入力内容の保存・外部送信は行いません。JavaScriptが動いていない間は確認ボタンを無効にしています。

30本・10本はユーザー指定に基づき、「3方お試し」は暫定的に「3本お試し」と解釈しています。価格、ギフトのセット内容、ショッパーの仕様、摂取目安、送料、返品条件、運営者情報は未確定です。商品写真は共通の参考画像、ギフト・ショッパーはCSSで作った仮イメージです。

Aboutのコンセプトと商品への想いは草案です。朝の光・水のグラスの画像は内蔵画像生成ツールで制作したブランドイメージで、実際の製品写真・摂取方法を示すものではありません。開発背景・技術的な優位性・開発者の経歴などは捏造せず、正式な情報を受けて追記します。レビュー、星評価、雑誌名・掲載号、推薦コメントなど、未確認の実績は掲載していません。

アンバサダーの5名の名前・英語表記・競技・写真は、ユーザー指定の東京サプリメントラボ公式アンバサダーページで2026-11-29に確認した内容です。バナーにはユーザー添付画像を加工せず使用し、個別写真は公式ページのCDNから取得してローカル配信しています。元ページでリンクが公開されている竹田嶺さんのインタビューのみ、外部リンクを設けています。プロフィールの経歴・戦績・推薦コメントは追加していません。

make shop等への移行時には、デザイン・画像・コンテンツを元に、選定したサービスのテンプレートと商品管理に組み直します。Next.jsがそのまま移植できることを前提にはしていません。Amazon Pay対応、必要な契約・審査、定期購入などの対応範囲は選定時に公式仕様を確認します。

## 参考

- 構成: https://buddy-shop.jp/ / https://lypo-c.shop/
- Aboutの構成・世界観: https://buddy-shop.jp/pages/about-us （写真とブランドメッセージを中心に読ませ、最後に関連ページへつなぐ流れを参考。文章・写真は流用していません）
- アンバサダー掲載情報・個別写真（ユーザー指定）: https://tokyo-s-labo.com/blogs/ambassadors
- Next.js static export: https://nextjs.org/docs/app/guides/static-exports
- GitHub Pages Actions: https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages

構成参考のbuddy-shop.jp・lypo-c.shopから文章・画像・ソースは複製していません。アンバサダー写真は上記のユーザー指定元から使用しています。このリポジトリは素材の第三者への再利用許諾を付与するものではありません。
