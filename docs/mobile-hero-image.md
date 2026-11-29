# スマホ用ヒーロー画像

- 作成日: 2026-11-29
- 方法: 内蔵 image_gen ツールによる画像編集（CLI/APIは不使用）
- 編集元: ユーザー提供の文字なし商品写真 `public/images/lipo-plus-hero-clean.png`
- 保存先: `public/images/lipo-plus-hero-mobile.png`
- サイズ: 1024 × 1536 px（2:3）
- 用途: 横幅600px以下のスマホ用トップヒーロー。上部にHTMLのコピーとSVGロゴを重ねます。
- PC版は元の横型写真を継続して使います。

## 最終プロンプト

Use case: precise-object-edit.
Asset type: portrait mobile ecommerce website hero photograph, 2:3 aspect ratio.
Input image: the provided text-free LIPO PLUS product photograph is the edit target.
Primary request: recompose this same photograph into a vertical portrait hero image for a smartphone screen. Preserve the actual product box, its exact package design and lettering, proportions, angle, orange/gold and white colors, realistic paper texture, and photographic identity. Change only the canvas and framing and extend the existing studio background as needed.
Composition: portrait 2:3, preferably 1024 by 1536. One complete package, centered horizontally very slightly to the right, occupying about 57% of canvas width and 45% of canvas height. Its top begins around 40% of canvas height and its base is around 85% down. Leave the upper 35% as clean quiet negative space for website typography that will be added in HTML later. Show the entire package and its grounded soft shadow, with comfortable space on both sides and at the bottom.
Scene and lighting: maintain the source's softly lit warm gray-white seamless studio backdrop, pale tabletop, subtle gradient, natural soft shadows and restrained premium feeling. Preserve the source photo's lighting direction and exposure.
Invariants: do not redesign, redraw, simplify, alter, or invent any package text, marks or artwork; keep LIPO PLUS and 1500mg and the Japanese package lettering faithful to the source. No extra objects, no people, no decorative graphics.
No added headline, logo overlay, caption, border, button, or watermark anywhere outside the existing package. This is a clean background photograph only.
