export const designTestRound = "02";

export const designTests = [
  {
    slug: "classic",
    letter: "A",
    title: "既存デザイン",
    description: "現在のサイトをベースにした、落ち着いた写真と明朝体の案。",
    points: ["現在の写真", "明朝体を中心に", "直線的なレイアウト"],
    image: "/images/lipo-plus-hero-clean.png",
    logo: "brown",
    note: "現行サイトのデザインを比較用に抜粋しています。",
  },
  {
    slug: "soft",
    letter: "B",
    title: "明るく、やわらかく",
    description: "明るい写真と淡い暖色。1行のゴシックコピーと、その下に同じ幅のロゴを揃えた案。",
    points: ["明るい写真", "1行のゴシック", "コピーと同幅のロゴ"],
    image: "/images/design-test/hero-light.png",
    logo: "orange",
    note: "ヒーローのキャッチコピーは細いゴシック体の1行表示。下のLIPO PLUSロゴも同じ幅に揃えています。",
  },
  {
    slug: "minimal",
    letter: "C",
    title: "白く、すっきりと",
    description: "白い余白を広くとり、写真と言葉を分けて見せるシンプルな案。",
    points: ["白い背景", "余白を広めに", "写真と文字を分離"],
    image: "/images/design-test/hero-light.png",
    logo: "orange",
    note: "Bと同じ写真・1行のゴシックコピーを使い、写真の配置と余白を変えています。ロゴはコピーと同じ幅です。",
  },
  {
    slug: "light-gothic",
    letter: "D",
    title: "細いゴシックと余白",
    description: "選んだ9枚のヒーロー画像を反映。光・水・ガラスの透明感と、細いゴシックで見せる案。",
    points: ["選定した9枚の画像", "コピー入りビジュアル", "スマートフォンにも対応"],
    image: "/images/design-test/hero-light.png",
    logo: "orange",
    note: "01・04・05・06・08・09・修正A・修正C・修正Dの9枚を切り替えて比較できます。PCはコピー入りの画像全体、スマートフォンは商品と読みやすい文字を組み合わせています。",
  },
  {
    slug: "giftee-inspired",
    letter: "E",
    title: "円と光の世界観",
    description: "gifteeの余白と円の使い方を参考に。横書きのコピーとやわらかな光で印象をつくる案。",
    points: ["gifteeを参考に", "大きな円と横書き", "淡いオレンジの光"],
    image: "/images/design-test/hero-light.png",
    logo: "orange",
    note: "gifteeの円・非対称の構成を参考に、LIPO PLUSの色と細めの文字で組み立てています。",
  },
  {
    slug: "lypo-inspired",
    letter: "F",
    title: "写真で伝える透明感",
    description: "Lypo-Cの大きなビジュアルと商品への導線を参考に。白と写真で透明感を出した案。",
    points: ["Lypo-Cを参考に", "画面いっぱいの写真", "商品を一覧で紹介"],
    image: "/images/design-test/hero-light.png",
    logo: "orange",
    note: "Lypo-Cの写真・コンセプト・商品一覧の見せ方を参考にした案です。キャッチコピーは1行のゴシック体で、その下に同じ幅のロゴを配置しています。",
  },
] as const;

export type DesignTest = (typeof designTests)[number];
export type DesignTestSlug = DesignTest["slug"];
export const designTestPath = (slug: string) => `/design-test/${slug}/`;

export const hasSingleLineHero = (slug: DesignTestSlug) =>
  ["soft", "minimal", "light-gothic", "lypo-inspired"].includes(slug);
