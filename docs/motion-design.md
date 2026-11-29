# Motion and button design

2026-11-29実装。Next.jsの静的エクスポートとApp Routerを維持し、GSAP 3.15.1 / Swiper 14.5.0を使用。

## 配置と設定

| 演出 | 配置・動作 | 主な実装 |
| --- | --- | --- |
| Fade up | 説明文・画像。15%表示、下24px、0.6秒、ease-out、1回 | motion-effects.tsx / motion.css |
| Stagger | 商品・記事・ガイド・アンバサダーのカード。セクション内DOM順に0.1秒ずつ、0.5秒 | motion-effects.tsx |
| Parallax | About冒頭の背景のみ。−30〜30px、GSAP ScrollTrigger。上下32pxずつ余白、768px未満は無効 | motion-effects.tsx |
| Count up | 店舗ページの「このページでご紹介している取扱店舗」。配列件数から実値を取得、1.5秒。単位固定、完成幅確保 | count-up.tsx / stores/page.tsx |
| Marquee | 店舗ページのBEYOND各店ロゴ。20秒、同幅の2組、複製はaria-hidden/inert・リンクなし。ロゴ領域hover/リンクfocus/ボタンで停止 | logo-marquee.tsx |
| Split text | ヒーローのキャッチコピー、ページ見出し、記事見出し。fonts.ready後、GSAP SplitText、自動再分割。0.6秒/文字・0.04秒間隔 | split-reveal.tsx |
| Typewriter | トップ末尾のキャッチコピー。Intl.Segmenterの書記素単位で80ms、1回。全文用の非表示領域で高さ確保 | typewriter.tsx |
| Hover lift | クリックできる商品・記事・ガイド・関連ページカード。−6px、影、0.2秒。focusでも適用 | motion.css |
| Shine | オレンジの主要ボタン。表示時1回・hover時1回、0.7秒。疑似要素はクリック対象外 | motion-effects.tsx / motion.css |
| Sticky header | 通常72px、scrollYが80px以上で64px、0.2秒。常に72pxの外枠、ロゴ24px、アンカー上余白84px | header.tsx / motion.css |
| Reading progress | 全ページ上端の3pxバー。スクロール可能量0を保護、ResizeObserverと画像loadで再計算 | reading-progress.tsx |
| Ken Burns | トップ写真のみ、10秒で1→1.08、その位置で停止。枠を固定しPC/スマホで拡大中心を変更 | motion.css |
| Accordion | トップFAQ・FAQページ。native details/summary、実測高さ250ms、閉じるアニメーション完了後openを解除 | animated-faq-item.tsx |
| Slider | トップと30本商品ページ。1/2/3枚（768/1024px）、間隔24px、400ms、矢印・ドット・タッチ・領域内キーボード操作、自動再生なし | review-slider.tsx |
| Page transition | 同一サイトの別ページ。オレンジの帯0.3秒→Next Router→表示コミット後0.3秒。修飾キー・別タブ・戻る/進むは維持 | page-transition.tsx / transition-link.tsx |
| Line drawing | ガイドカードのSVG矢印。getTotalLengthで初期長を計測、15%表示で1.2秒・1回 | draw-arrow.tsx / motion-effects.tsx |

## ボタン

白抜き・細い1px枠・ピル形状。主要ボタンは`#F1AB3F`、通常は`#111111`、白版は`#FFFFFF`。枠・文字・丸印をcurrentColorで統一。ホバーで枠をわずかに強め、丸印が4px動く。白版は`.button-white`、オレンジ版は`.button-solid`または`.button-orange`。既存クラスとの互換性のためsolidという名前を維持するが、背景の塗りはない。フィルター・会員メニュー・スライダーの操作も枠線基調に統一。

LINEは指定済みの白地/LINEグリーン/公式ロゴを維持。無効なボタンはグレーの枠と文字。リンク、サムネイル、メニューアイコンなどは、それぞれの操作を示す形を維持。

## データと出典

- 件数は`lib/support-content.ts`のstores配列から取得。総導入数・売上・利用者数を示すものではない。
- マーキーは同一BEYONDブランドの4店舗を店名付きで紹介。4社の導入実績としては表示しない。黒ロゴは公式配布画像を無加工で保存: https://beyond-jiyugaoka.com/wp-content/themes/beyond2022/img/logo.svg 。取扱い確認元: https://tokyo-s-labo.co.jp/b2b
- お客様の声は https://tokyo-s-labo.co.jp/products/lipo-plus-c-1500 に掲載された4コメントの短い要約。`lib/voices.ts`で管理。購入者コメントと編集した見出しを区別するため「要約」と表示し、元ページへリンク。星評価・健康効果・架空の実績は追加していない。確認日2026-11-29。

## フォールバックとアクセシビリティ

`prefers-reduced-motion: reduce`を尊重。フェードや移動は停止して本文を表示、カウントは完成値、タイプは全文、ヘッダー高さは即時変更、カルーセル切替は0秒、マーキーは静止し全店舗を折り返す。スマホのパララックスは無効。

JavaScript前のHTMLに本文・完成数値・全文見出しを保持。IO非対応時は通常表示。文字演出は読み上げ用の全文を別に保持し、分割された文字はaria-hidden。複製ロゴはinertでフォーカス対象外。ページ遷移の補助演出が使えない場合はNext Linkが通常どおり動作し、遷移待ちが完了しなければ通常ナビゲーションへ戻る。

## 公式リファレンス

- https://gsap.com/docs/v3/Plugins/SplitText/
- https://gsap.com/docs/v3/Plugins/ScrollTrigger/
- https://swiperjs.com/react
- https://swiperjs.com/swiper-api
- https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API
