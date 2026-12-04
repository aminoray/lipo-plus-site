import type { DesignTestSlug } from "./design-tests";

const commonPalette = [
  { role: "背景", hex: "#FFFFFF" },
  { role: "本文", hex: "#555555" },
  { role: "強調・ロゴ", hex: "#F1AB3F" },
  { role: "面", hex: "#F4F1EC" },
  { role: "区切り線", hex: "#E8E2D8" },
];
const serif = "游明朝 → ヒラギノ明朝 ProN → Noto Serif JP → serif";
const sans = "ヒラギノ Sans → ヒラギノ角ゴ ProN → 游ゴシック → メイリオ → sans-serif";

type Direction = {
  concept: string;
  palette: readonly { role: string; hex: string }[];
  typography: { name: string; family: string; weight: string; size: string; className: string };
  body: string;
  features: readonly { title: string; text: string }[];
  reference?: { label: string; href: string };
};

export const designDirections: Partial<Record<DesignTestSlug, Direction>> = {
  classic: {
    concept: "落ち着きと、余韻を。",
    palette: [
      { role: "背景", hex: "#FFFFFF" }, { role: "本文", hex: "#382F26" },
      { role: "ヒーロー文字", hex: "#693E1D" }, { role: "アクセント", hex: "#F1AB3F" },
      { role: "区切り線", hex: "#E8E2D8" },
    ],
    typography: { name: "明朝体 / Regular", family: serif, weight: "400", size: "PC 20–34px / スマホ 20–23px", className: "serif" },
    body: "ゴシック体 400 / PC 14px・スマホ 13px / 行間 2.1–2.15",
    features: [
      { title: "落ち着いた写真", text: "現在のグレートーンのメイン写真を使用。写真の中の光と陰影を主役に。" },
      { title: "直線と余白", text: "写真は角丸なし。セクションの上下に約95px、スマホでは約65pxの余白。" },
      { title: "スマホは縦の写真", text: "縦型のヒーロー写真に切り替え、見出しとロゴを上部に配置。" },
    ],
  },
  soft: {
    concept: "明るく、やわらかく。",
    palette: commonPalette,
    typography: { name: "ゴシック体 / Light・1行", family: sans, weight: "300", size: "PC 18–36px / スマホ 17–26px", className: "sans" },
    body: "ゴシック体 400 / PC 14px・スマホ 13px / 行間 2.1–2.15",
    features: [
      { title: "朝のような明るさ", text: "明るく調整した商品写真。白と淡い暖色の背景に、オレンジのロゴ・見出しを添える。" },
      { title: "丸みのあるレイアウト", text: "ヒーローの角丸は14px。Aboutの写真は有機的な丸形、背景には淡い光のグラデーション。" },
      { title: "スマホは上から読む", text: "コピーはゴシック体で1行表示。その文字幅に下のロゴ幅を揃え、商品写真を下段に配置。" },
    ],
  },
  minimal: {
    concept: "白い余白に、言葉を。",
    palette: commonPalette,
    typography: { name: "ゴシック体 / Light・1行", family: sans, weight: "300", size: "PC 17–32px / スマホ 17–26px", className: "sans" },
    body: "ゴシック体 400 / PC 14px・スマホ 13px / 行間 2.1–2.15",
    features: [
      { title: "白を広く使う", text: "メインの文字はグレー。オレンジをロゴと小さなアクセントに絞る。" },
      { title: "写真と言葉を分ける", text: "PCでは左にコピーとロゴ、右に選んだ9枚の商品写真。余白を広くとり、下の操作部で1枚ずつ比較できる。" },
      { title: "端正なスマホ表示", text: "スマホではコピーとロゴを上に、正方形の商品写真を下に配置。文字と商品の両方を見やすくする。" },
    ],
  },
  "light-gothic": {
    concept: "軽やかに、暮らしに馴染む。",
    palette: commonPalette,
    typography: { name: "ゴシック体 / Light・1行", family: sans, weight: "300", size: "PCは画像内コピー / スマホ 17–26px", className: "sans" },
    body: "ゴシック体 400 / PC 14px・スマホ 13px / 行間 2.1–2.15",
    features: [
      { title: "細いゴシックのコピー", text: "見出しもゴシック体300に統一。本文は400を維持して、軽さと読みやすさを両立。" },
      { title: "9枚の光と透明感", text: "PCではコピーとロゴを含む横長の画像を全体表示。9枚をゆっくり切り替え、下のラインや矢印でも選べる。" },
      { title: "小さくても読みやすく", text: "スマホの左右余白は24px。コピーとロゴを上に配置し、商品側を正方形で大きく見せる。" },
    ],
  },
  "giftee-inspired": {
    concept: "やわらかな光を、日常に。",
    palette: commonPalette,
    typography: { name: "ゴシック体 / Light・横書き", family: sans, weight: "300", size: "PC 17–32px / スマホ 17–26px", className: "sans" },
    body: "ゴシック体 400 / PC 14px・スマホ 13px / 行間 2.1–2.15",
    features: [
      { title: "大きな円と淡い光", text: "#F1AB3Fの透明度を変えた円形グラデーション。白・グレーを基本に、あたたかさを添える。" },
      { title: "非対称の構図", text: "円の光を背景に、左に丸みのある大きな商品写真、右にコピー。選んだ9枚を切り替えて見せる。" },
      { title: "写真を楽しむスクロール", text: "暮らしの3枚のギャラリーと、読みものへつながる2枚の写真を追加。スマホでは余白を残し、1枚ずつ見せる。" },
    ],
    reference: { label: "giftee 採用サイト", href: "https://careers.giftee.co.jp/" },
  },
  "lypo-inspired": {
    concept: "透明感と、商品の存在感。",
    palette: commonPalette,
    typography: { name: "ゴシック体 / Light・1行", family: sans, weight: "300", size: "PCは画像内コピー / スマホ 17–26px", className: "sans" },
    body: "ゴシック体 400 / PC 14px・スマホ 13px / 行間 2.1–2.15",
    features: [
      { title: "画面いっぱいの写真", text: "選んだ9枚を、コピーとロゴも含めて大きく見せる。ヒーローの外側余白と角丸をなくし、写真の広がりを活かす。" },
      { title: "商品へ自然につなぐ", text: "ヒーローの次に3種類の商品を紹介。中央揃えのコンセプトからキャンペーンへつなぐ。" },
      { title: "白を活かすスマホ表示", text: "コピーと商品を縦に配置。商品一覧は3列、キャンペーンは1列で、写真を切らずに見せる。" },
    ],
    reference: { label: "Lypo-C 公式オンラインショップ", href: "https://lypo-c.shop/" },
  },
};
