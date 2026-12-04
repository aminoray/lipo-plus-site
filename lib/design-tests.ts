import { copyDesigns } from "./copy-designs";

export const designTestRound = "03";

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
    points: ["選定した9枚の画像", "余白を広めに", "写真と文字を分離"],
    image: "/images/design-test/hero-light.png",
    logo: "orange",
    note: "選んだ9枚を、商品に寄った写真と独立したコピーで比較できます。PCでは左右に分け、スマートフォンでは上から順に読める構成です。",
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
    description: "円とやわらかな光を背景に、選んだ9枚を大きく表示。暮らしの写真を増やして、見て楽しめる案。",
    points: ["選定した9枚の画像", "円と丸みのある写真", "暮らしの写真を5点追加"],
    image: "/images/design-test/hero-light.png",
    logo: "orange",
    note: "選んだ9枚のスライドに加え、暮らしを感じる3枚のギャラリーと、読みものへつながる2枚の写真を追加。円と丸みのある構図で、写真を楽しみながら読み進められます。",
  },
  {
    slug: "lypo-inspired",
    letter: "F",
    title: "写真で伝える透明感",
    description: "Lypo-Cの大きなビジュアルと商品への導線を参考に。白と写真で透明感を出した案。",
    points: ["選定した9枚の画像", "画面いっぱいの写真", "商品を一覧で紹介"],
    image: "/images/design-test/hero-light.png",
    logo: "orange",
    note: "選んだ9枚を画面いっぱいの横長写真で比較できます。PCでは画像内のコピーとロゴを見せ、スマートフォンでは商品を大きく、文字を上に配置しています。",
  },
  ...copyDesigns,
] as const;

export type DesignTest = (typeof designTests)[number];
export type DesignTestSlug = DesignTest["slug"];
export const designTestPath = (slug: string) => `/design-test/${slug}/`;

export const hasSingleLineHero = (slug: DesignTestSlug) =>
  ["soft", "minimal", "light-gothic", "lypo-inspired"].includes(slug);

export const hasCampaignHero = (slug: DesignTestSlug) =>
  ["minimal", "light-gothic", "giftee-inspired", "lypo-inspired"].includes(slug);
