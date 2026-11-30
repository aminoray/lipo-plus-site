// Visual direction is independent of the sourced article copy in magazine.ts.
// Add a chapter visual here when adding a new section to an article.
type ChapterVisual = {
  image: string;
  alt: string;
  caption: string;
  position?: string;
};
type MagazineLayout = {
  issue: string;
  titleLines: string[];
  introTitle: string;
  points: { title: string; text: string }[];
  visuals: ChapterVisual[];
};

export const magazineLayouts: Record<string, MagazineLayout> = {
  "how-to-enjoy": {
    issue: "DAILY ROUTINE",
    titleLines: ["LIPO PLUSの飲み方。", "暮らしに合う、", "ひと口を。"],
    introTitle: "いつもの毎日に、自分に合うスタイルで。",
    points: [
      { title: "そのままで", text: "すっきりレモン味を、シンプルに。" },
      { title: "ドリンクと", text: "いつもの一杯と合わせて。" },
      { title: "外出先でも", text: "個包装のひと包を、持ち物に。" },
    ],
    visuals: [
      {
        image: "/images/products/product-with-glass.jpg",
        alt: "LIPO PLUSと水の入ったグラス",
        caption: "最初に、お手元の製品表示を確認。",
      },
      {
        image: "/images/products/stick-in-hand.jpg",
        alt: "箱からLIPO PLUSのスティックを取り出す様子",
        caption: "ひと包ずつ、毎日の暮らしへ。",
        position: "65% center",
      },
      {
        image: "/images/products/powder-detail.jpg",
        alt: "グラスに注ぐLIPO PLUSの粉末",
        caption: "いつもの一杯に合わせる楽しみ。",
      },
      {
        image: "/images/lifestyle/quiet-morning.png",
        alt: "自然光が差し込む穏やかな室内",
        caption: "自分のペースで、無理なく。",
      },
    ],
  },
  "vitamin-c-foods": {
    issue: "FOOD & LIFE",
    titleLines: ["ビタミンCは、", "レモンだけじゃない。"],
    introTitle: "食卓の選択肢を、少し広げてみる。",
    points: [
      { title: "果物にも", text: "キウイやいちごなど、身近な食材に。" },
      { title: "野菜にも", text: "赤パプリカやブロッコリーにも。" },
      { title: "楽しみながら", text: "季節や好みに合わせて組み合わせる。" },
    ],
    visuals: [
      {
        image: "/images/c-lab/foods.png",
        alt: "キウイ、柑橘、赤パプリカ、ブロッコリーが並ぶ食卓",
        caption: "いろいろな食材から、日々の食事を。",
      },
      {
        image: "/images/lifestyle/quiet-morning.png",
        alt: "朝の光と落ち着いたダイニング",
        caption: "食べる時間も、大切にしたい時間。",
      },
    ],
  },
  "vitamin-c-basics": {
    issue: "VITAMIN C BASICS",
    titleLines: ["ビタミンCって、", "どんなビタミン？"],
    introTitle: "名前は知っている。その一歩先へ。",
    points: [
      { title: "水に溶ける", text: "水溶性ビタミンのひとつ。" },
      { title: "体ではつくれない", text: "人の体内では合成できない栄養素。" },
      { title: "食品から", text: "果物や野菜など、日々の食事に。" },
    ],
    visuals: [
      {
        image: "/images/about/morning-light.png",
        alt: "朝の光の中に置かれた水のグラス",
        caption: "まずは、ビタミンCの性質を知るところから。",
      },
      {
        image: "/images/c-lab/foods.png",
        alt: "食卓に並ぶ果物と野菜",
        caption: "毎日の食事に目を向けてみる。",
      },
    ],
  },
  "storage-and-cooking": {
    issue: "KITCHEN NOTES",
    titleLines: ["保存や調理で変わる？", "ビタミンCと", "食卓の関係。"],
    introTitle: "知っておきたい、台所の小さな工夫。",
    points: [
      { title: "保存", text: "長く保存すると、量が減る場合も。" },
      { title: "調理", text: "水や熱の影響を受ける性質。" },
      { title: "食べ方", text: "食材に合う方法で、おいしく。" },
    ],
    visuals: [
      {
        image: "/images/c-lab/foods.png",
        alt: "台所で使う果物と野菜のイメージ",
        caption: "食材の選び方の、その先へ。",
      },
      {
        image: "/images/lifestyle/quiet-morning.png",
        alt: "光が差し込むダイニングのイメージ",
        caption: "おいしく楽しむことも、忘れずに。",
      },
    ],
  },
};
