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

- `/`: メインビジュアル、ブランド紹介、商品、C Lab・お知らせの紹介、FAQ
- `/about/`: About — ブランドコンセプト・大切にしていること・開発者の想いの要約
- `/about/development-story/`: CEO竹田による開発ストーリー全文
- `/features/`: LIPO PLUSの特徴 — 3つのこだわり（品質・飲みやすさ・続ける楽しみ）とリポソームの構造説明
- `/products/`: 5商品の一覧・カテゴリー切り替え
- `/products/lipo-plus/`: 30本入りの商品詳細
- `/products/10-sticks/`: 10本入りの商品詳細
- `/products/trial/`: 3本お試しの商品詳細
- `/products/gift/`: ギフトの商品詳細
- `/products/shopper/`: ショッパーの商品詳細
- `/cart/` / `/checkout/`: 数量変更・削除・購入手続きのデモ
- `/account/`: ログイン・新規登録後のマイページ・注文履歴・会員情報のデモ
- `/ambassadors/`: 公式掲載情報に基づく5名のアンバサダー紹介・インタビューへのリンク
- `/c-lab/`: C Labマガジン一覧・カテゴリー切り替え
- `/c-lab/[slug]/`: 記事本文・目次・参考資料・関連記事（4記事・飲み方ガイドを含む）
- `/news/`: 最新のお知らせ一覧
- `/news/[slug]/`: お知らせ詳細（3件）
- `/contact/`: 入力・確認・修正・完了画面までのデモフォーム
- `/guide/`: 各種ご利用ガイドへの入口
- `/stores/`: 公式掲載の4取扱店舗。エリア・店舗名検索（クリニック情報は準備中）
- `/subscription-guide/`: 定期便ご利用ガイド
- `/policies/shipping/` / `/refund/` / `/privacy/` / `/terms/` / `/legal/`: 各ポリシー・規約・特商法表記（全て `/policies/` 配下）
- `/faq/`: 12件の質問。カテゴリー・キーワード絞り込み
- `/media/`: 美STとPRESSNOWの公式発表に基づく掲載情報
- `/social/`: ユーザー指定のInstagramとLINEの案内
- `404.html`: 見つからないページ

トップはPC用にユーザー提供の文字なし写真 `lipo-plus-hero-clean.png`、横幅600px以下では同写真を内蔵画像生成ツールで縦型に再構成した `lipo-plus-hero-mobile.png` を使います。どちらもHTMLのキャッチコピーとブラウンのSVGロゴを重ねています。商品・Aboutには新たに提供された4枚の商品写真を使用しています。

正式なロゴはユーザー提供のAI内のアウトラインから抽出しています。Cマークの3パスを除き、LIPO PLUSの8文字のパスと配置を維持しています。背景透過、黒 `#000000`・白 `#FFFFFF`・オレンジ `#F1AB3F`・ブラウン `#693e1d` の4版を用意し、ヘッダーとフッターには黒版、トップのヒーローにはブラウン版を使用しています。ヘッダーのロゴは高さ24px、ヘッダーは通常72px・80px以上のスクロールで64pxに縮まり、縦横比は維持しています。

ヒーローのキャッチコピーはDNP秀英明朝を優先したfont-familyを指定していますが、Webフォントは未接続です。ユーザー了承により、未導入端末では游明朝・ヒラギノ明朝などの代替書体で表示します。正確な書体で全端末に表示する際は、正式なWebフォント配信設定を追加してください。ロゴはアウトラインSVGなのでフォントに依存しません。

## GitHub Pagesへの初回公開

1. 自分のGitHubアカウントに新規リポジトリを作成します（例: `lipo-plus-site`）。無料プランでPagesを利用する場合は公開リポジトリを選びます。公開リポジトリのソースと素材は第三者から閲覧できます。
2. このフォルダをリポジトリのルートとしてコミット・pushします。
3. リポジトリの Settings → Pages → Build and deployment → Source を **GitHub Actions** にします。
4. Actions → **Deploy Next.js to GitHub Pages** を実行します。以後は `main` へのpushで自動更新されます。
5. 成功後、Pagesの表示URLを共有します。通常は `https://<アカウント名>.github.io/<リポジトリ名>/` です。

ワークフローはGitHubから正しい `base_path` を取得するため、リポジトリ名を変更してもコード中のURLを書き換える必要はありません。

## よく編集するファイル

カラーパレットは `app/globals.css` のCSS変数で管理します。ベースは `#FFFFFF`、アクセントは `#F1AB3F`、背景・罫線・装飾は `#F4F1EC` / `#E8E2D8` / `#DAD3C6` / `#CFC7B8`。本文は読みやすい濃色を使用し、ボタンはオレンジ・黒・白の枠線と同色文字に統一しています。提供された画像内の色は変更していません。

- `app/page.tsx`: トップの構成・コピー
- `app/globals.css`: 色・余白・書体・レスポンシブ表示
- `app/motion.css` / `components/motion/`: 演出と枠線ボタン。設定・配置は `docs/motion-design.md`
- `lib/voices.ts`: 公式掲載コメントの要約と出典
- `lib/campaigns.ts`: Aboutセクション直下のバナー画像・リンク・表示順・掲載期間
- `components/campaign-banners.tsx` / `components/voice-portrait.tsx`: キャンペーン枠とレビューの顔写真枠。更新方法は `docs/home-content.md`
- `lib/site-content.ts`: 商品の基本情報、トップのFAQ
- `lib/navigation.ts`: 子カテゴリー付きナビゲーション・フッター
- `lib/support-content.ts`: 取扱店舗・ポリシー参考情報・メディア掲載
- `lib/faq-content.ts`: FAQのカテゴリー・回答・関連リンク
- `app/support.css`: 情報ページ、子メニュー、LINEボタンの追加スタイル
- `lib/about-content.ts`: ユーザー提供のAbout本文・段落・強調箇所
- `components/liposome-diagram.tsx`: 提供されたリポソーム説明画像と原寸表示へのリンク
- `lib/product-images.ts` / `components/product-gallery.tsx`: 提供された商品写真と切り替え式ギャラリー
- `components/c-lab-logo.tsx`: 提供AIから抽出したC Labロゴ
- `lib/magazine.ts`: C Labの記事・カテゴリー・参考資料。記事を追加すると静的詳細ページと一覧が生成されます。
- `lib/news.ts`: お知らせ本文とリンク。新しいものを先頭に追加します。
- `app/editorial.css`: C Lab・お知らせ・LINE・ヒーロー文字・ヘッダーロゴの表示
- `components/line-friend-button.tsx`: LINE追加ボタンと未設定時の案内ダイアログ
- `docs/c-lab-image.md`: C Labの食材画像の生成プロンプト
- `lib/catalog.ts`: 5商品の情報・URL・カートデータの検証
- `lib/ambassadors.ts`: アンバサダーの名前・競技・画像・公開済みインタビューのリンク
- `app/products/[slug]/page.tsx`: 共通の商品詳細・レビュー・雑誌掲載枠
- `app/pages.css`: 追加ページのデザイン・レスポンシブ表示
- `app/about.css`: Aboutの写真・タイポグラフィ・余白・レスポンシブ表示
- `docs/about-image.md`: Aboutの画像生成プロンプト・素材の扱い
- `components/commerce-provider.tsx`: デモカート（タブ内のsessionStorage）
- `components/account-panel.tsx` / `components/contact-form.tsx`: 会員・お問い合わせのデモ
- `public/images/lipo-plus-hero-clean.png` / `lipo-plus-hero-mobile.png`: PC用・スマホ用ヒーロー画像
- `public/images/products/`: 提供された商品写真4枚
- `public/images/about/liposomal-vitamin-c.png`: 提供されたリポソームの説明画像
- `docs/mobile-hero-image.md`: 縦型ヒーローの生成方法・最終プロンプト
- `docs/supplied-visuals.md`: 商品写真・説明画像・C Labロゴの使用箇所と出典
- `public/images/ambassadors/`: 提供されたアンバサダーバナー・公式掲載写真
- `public/images/logos/`: 提供AIから抽出したLIPO PLUSの4色ロゴとC Labの2種類のSVG
- `components/brand-logo.tsx`: ヘッダー・フッター共通の正式ロゴ
- `.github/workflows/deploy.yml`: 自動公開設定

## LINEと編集コンテンツ

LINEボタンは全ページ共通のフッター手前とモバイルメニューに配置しています。`lib/site-content.ts` の `site.line.friendUrl` はユーザー了承のダミー（null）です。クリック時は「友だち追加は準備中です」と表示します。正式な友だち追加URLを設定すると外部リンクに切り替わります。実際の友だち追加や通知配信は行いません。

C Labは一般的な栄養情報の短い記事を掲載し、各記事に公的機関の参考資料を記載しています。飲み方の記事は現在の公式商品案内に基づき、目安量と飲み方を紹介しています。食材写真は生成したイメージです。お知らせは、このモックで実際に追加したページの案内です。

## モックと本番の区別

この版では実際の注文・決済・会員登録・お問い合わせ送信は行いません。Amazon Payは本公開時の導入予定で、現在は未接続です。公開プレビューにはnoindexとrobots.txtを設定していますが、アクセス制限ではありません。

デモカートは商品IDと数量だけを同じタブのsessionStorageに保持します（各商品1〜9点）。会員情報は固定サンプルで、メールアドレスやパスワードの入力・保存はできません。お問い合わせフォームはブラウザ内のメモリだけで動作し、確認・修正の後にデモ完了画面を表示します。入力内容の保存・外部送信は行いません。JavaScriptが動いていない間は確認ボタンを無効にしています。

30本・10本はユーザー指定に基づき、「3方お試し」は暫定的に「3本お試し」と解釈しています。30本入りは公式商品ページから原材料・栄養成分・飲み方を掲載し、現行ショップの通常購入・定期便の税込参考価格を表示しています。出典と未確認事項は `docs/product-detail-sources.md` に記載。ほかの入り数の価格、ギフトのセット内容、ショッパーの仕様、新サイトの販売条件は未確定です。運営者情報・現在のショップの配送/返金案内も公式確認済み情報を参照しています。商品写真は共通の参考画像、ギフト・ショッパーはCSSで作った仮イメージです。

トップのWITH YOUR EVERYDAYは上下同じ余白（PC92px・スマホ60px）に統一。日常セクションとページ末尾に、自然光・リネン・木・水をテーマにした生成写真2点を配置しています。画像は `public/images/lifestyle/`、制作プロンプトは `docs/lifestyle-images.md` に保存しています。

AboutのCONCEPT・OUR BELIEF、および特徴ページのOUR APPROACHは2026-11-29にユーザーから提供された本文です（体験の記述も提供文のまま）。リポソーム欄は東京大学生産技術研究所の用語説明を参照した一般的な構造説明で、製品の吸収率・粒径・有効性を示すものではありません。朝の光・水のグラスの画像は内蔵画像生成ツールで制作したブランドイメージで、実際の製品写真・摂取方法を示すものではありません。架空のレビュー、星評価、雑誌名・掲載号、推薦コメントは追加していません。

アンバサダーの5名の名前・英語表記・競技・写真は、ユーザー指定の東京サプリメントラボ公式アンバサダーページで2026-11-29に確認した内容です。バナーにはユーザー添付画像を加工せず使用し、個別写真は公式ページのCDNから取得してローカル配信しています。元ページでリンクが公開されている竹田嶺さんのインタビューのみ、外部リンクを設けています。プロフィールの経歴・戦績・推薦コメントは追加していません。

make shop等への移行時には、デザイン・画像・コンテンツを元に、選定したサービスのテンプレートと商品管理に組み直します。Next.jsがそのまま移植できることを前提にはしていません。Amazon Pay対応、必要な契約・審査、定期購入などの対応範囲は選定時に公式仕様を確認します。

## 参考

- 構成: https://buddy-shop.jp/ / https://lypo-c.shop/
- Aboutの構成・世界観: https://buddy-shop.jp/pages/about-us （写真とブランドメッセージを中心に読ませ、最後に関連ページへつなぐ流れを参考。文章・写真は流用していません）
- アンバサダー掲載情報・個別写真（ユーザー指定）: https://tokyo-s-labo.com/blogs/ambassadors
- Next.js static export: https://nextjs.org/docs/app/guides/static-exports
- GitHub Pages Actions: https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages

構成参考のbuddy-shop.jp・lypo-c.shopから文章・画像・ソースは複製していません。アンバサダー写真は上記のユーザー指定元から使用しています。このリポジトリは素材の第三者への再利用許諾を付与するものではありません。

## 追加ページの確認事項

確認日・出典・本公開前の未確定項目は `docs/information-pages.md` を参照してください。ポリシーの参考情報と新サイトの正式条件は区別しています。利用規約・プライバシーポリシーの原文は現行ショップへリンクしています。

Instagramはユーザー指定の `https://www.instagram.com/lipo_plus_official/?hl=ja`。LINEリンクは引き続きダミーです。LINEボタンは白地・緑の文字と枠・ピル形状で、公式配布のロゴを加工せず使用しています。「LINE登録で1,000円OFFクーポンGET」はユーザー指定の表示で、実際の配布処理はありません。
