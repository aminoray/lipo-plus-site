# C Labのマガジン構成

白・オレンジ・明朝体を保ち、注目記事／新着記事と右サイドバーを配置。800px以下はサイドバーが記事の後に回り、600px以下では1列になります。カテゴリー選択は上のメニューとサイドバーで連動し、新着記事一覧を絞り込みます。

## 注目記事

`lib/magazine-home.ts` の `magazineFeaturedSlugs` に `lib/magazine.ts` の記事slugを指定します。先頭が大きな記事、残りが小さな記事です。

## バナー

`lib/magazine-home.ts` の `magazineBanners` で画像、リンク先、テキスト、表示場所を管理します。

- `before-feature`: 注目記事の前、全幅。
- `after-feature`: 注目記事と新着記事の間、メイン欄の横長枠。
- `after-articles`: 新着記事一覧の後、メイン欄の横長枠。
- `sidebar-top` / `sidebar-bottom`: 右サイドバーの上／下。

`enabled: false` で非表示。`layout: "editorial"` は写真とHTMLテキストの組み合わせ、`layout: "image"` は完成したバナー画像全体をリンクとして表示します。後者は画像の縦横比を維持するため、細長いバナーも切れません。`image.mobileSrc` にスマホ用画像も指定できます。

任意で `startsAt` / `endsAt` に日時とタイムゾーンを設定可能（例 `2026-12-01T00:00:00+09:00`）。開始時刻を含み、終了時刻を含みません。判定は閲覧端末の時刻です。

画像を `public/images/` に保存し、設定を更新してGitHubに反映します。管理画面・CMSは未接続です。参考にしたのはOS LABと美STの情報配置で、他社の記事・画像は転載していません。
