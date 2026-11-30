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
    description: "キャッチコピーも細いゴシックに。横長の写真と軽やかな文字で、日常に馴染む案。",
    points: ["細いゴシック", "横長の写真", "整ったグリッド"],
    image: "/images/design-test/hero-light.png",
    logo: "orange",
    note: "1行のゴシックコピーと同じ幅のロゴを、その下に配置。軽い文字と横長の写真のバランスをご覧ください。",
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
