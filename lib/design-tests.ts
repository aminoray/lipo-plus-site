export const designTestRound = "01";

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
    description: "明るい写真と淡い暖色。グレーの文字に、オレンジを添えた案。",
    points: ["明るい写真", "淡い暖色と丸み", "グレー＋オレンジ"],
    image: "/images/design-test/hero-light.png",
    logo: "orange",
    note: "今回の下書き。キャッチコピーは明朝体、その他の文字は細めです。",
  },
  {
    slug: "minimal",
    letter: "C",
    title: "白く、すっきりと",
    description: "白い余白を広くとり、写真と言葉を分けて見せるシンプルな案。",
    points: ["白い背景", "余白を広めに", "写真と文字を分離"],
    image: "/images/design-test/hero-light.png",
    logo: "orange",
    note: "Bと同じ写真・文字色を使い、レイアウトと余白を変えています。",
  },
] as const;

export type DesignTest = (typeof designTests)[number];
export type DesignTestSlug = DesignTest["slug"];
export const designTestPath = (slug: string) => `/design-test/${slug}/`;
