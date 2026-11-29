export type MagazineArticle = {
  slug: string;
  title: string;
  featureTitleLines?: string[];
  category: string;
  date: string;
  description: string;
  image?: string;
  imageAlt?: string;
  coverText?: string;
  sections: { heading: string; paragraphs: string[] }[];
  takeaway: string;
  sources: { label: string; url: string }[];
};

export const magazineArticles: MagazineArticle[] = [
  {
    slug: "how-to-enjoy",
    title: "LIPO PLUSの飲み方。暮らしに合う、ひと口を。",
    featureTitleLines: ["LIPO PLUSの飲み方。", "暮らしに合う、ひと口を。"],
    category: "飲み方ガイド",
    date: "2026-11-29",
    description:
      "そのままでも、ドリンクに混ぜても。毎日に取り入れやすい、LIPO PLUSの基本の飲み方をご紹介します。",
    image: "/images/products/powder-detail.jpg",
    imageAlt: "LIPO PLUSのスティックからグラスに注ぐ粉末",
    sections: [
      {
        heading: "まずは、お召し上がりの目安を。",
        paragraphs: [
          "現在の公式商品案内では、1日1〜2包を目安にお召し上がりいただくよう案内しています。お手元の製品の表示を確認し、記載された目安量と注意事項に従ってお召し上がりください。",
        ],
      },
      {
        heading: "そのまま、すっきりレモン味を。",
        paragraphs: [
          "LIPO PLUSは粉末タイプ。水に溶かさず、そのままお召し上がりいただけます。すっきりしたレモン味を楽しめる、シンプルな取り入れ方です。",
        ],
      },
      {
        heading: "水や、お好みのドリンクと一緒に。",
        paragraphs: [
          "水やお好みのドリンクに混ぜて飲むこともできます。いつもの一杯と合わせて、自分に合う飲み方を見つけてみてください。",
        ],
      },
      {
        heading: "毎日の習慣に、持ち歩けるひと包。",
        paragraphs: [
          "1包ずつの個包装なので、外出や旅行にも持っていきやすい形です。日々の食事を大切にしながら、暮らしの中に取り入れてみてください。",
        ],
      },
    ],
    takeaway:
      "そのままでも、ドリンクに混ぜても。お手元の製品表示を確かめて、自分に合う飲み方で。",
    sources: [
      {
        label:
          "東京サプリメントラボ公式ショップ｜LIPO PLUS 商品案内・お召し上がりかた",
        url: "https://tokyo-s-labo.com/products/lipo-plus-c-1500",
      },
    ],
  },
  {
    slug: "vitamin-c-foods",
    title: "ビタミンCは、レモンだけじゃない。",
    featureTitleLines: ["ビタミンCは、", "レモンだけじゃない。"],
    category: "食と暮らし",
    date: "2026-11-29",
    description:
      "果物にも、野菜にも。いつもの食卓から、ビタミンCとの接点を見つけてみませんか。",
    image: "/images/c-lab/foods.png",
    imageAlt: "白い食卓に並ぶキウイ、柑橘、赤パプリカ、ブロッコリーのイメージ",
    sections: [
      {
        heading: "果物だけでなく、野菜にも。",
        paragraphs: [
          "ビタミンCと聞いて、レモンやオレンジを思い浮かべる方も多いはず。実は、キウイやいちご、赤パプリカ、ブロッコリーなどにも含まれています。",
          "果物だけに目を向けず、いつもの野菜まで選択肢を広げると、食卓で出会える機会も増えていきます。",
        ],
      },
      {
        heading: "ひとつに決めず、いろいろ楽しむ。",
        paragraphs: [
          "朝食に果物を添えたり、副菜に野菜を取り入れたり。食材をひとつに絞るより、季節や好みに合わせて組み合わせると、食事の楽しみも広がります。",
          "食材ごとに含まれる栄養素は異なります。毎日の食事全体のバランスを大切にしながら、無理なく楽しめる選び方を見つけてみてください。",
        ],
      },
    ],
    takeaway: "今日の買い物では、いつもと違う果物や野菜をひとつ選んでみる。",
    sources: [
      {
        label: "米国国立衛生研究所（NIH）｜Vitamin C — Consumer",
        url: "https://ods.od.nih.gov/factsheets/VitaminC-consumer/",
      },
    ],
  },
  {
    slug: "vitamin-c-basics",
    title: "ビタミンCって、どんなビタミン？",
    category: "基礎知識",
    date: "2026-11-29",
    description:
      "名前はよく知っているけれど、どんな栄養素？まずは、基本からゆっくりと。",
    image: "/images/about/morning-light.png",
    imageAlt: "朝の光が差し込む、白いカーテンと水のグラス",
    sections: [
      {
        heading: "水に溶ける、ビタミンのひとつ。",
        paragraphs: [
          "ビタミンCは、水に溶ける性質を持つ「水溶性ビタミン」のひとつです。アスコルビン酸とも呼ばれ、体内でコラーゲンをつくる過程などに関わっています。",
        ],
      },
      {
        heading: "人の体では、つくれないから。",
        paragraphs: [
          "人は、体内でビタミンCをつくることができません。そのため、果物や野菜などの食品から取り入れる必要があります。",
          "栄養を知ることは、日々の食事を見直す小さなきっかけに。C Labでは、身近な食材や暮らしの話題から、ビタミンCについて少しずつひもといていきます。",
        ],
      },
    ],
    takeaway:
      "ビタミンCは、体内でつくれない水溶性ビタミン。まずは毎日の食事に目を向けて。",
    sources: [
      {
        label: "国立研究開発法人 医薬基盤・健康・栄養研究所｜ビタミンC",
        url: "https://hfnet.nibn.go.jp/vitamin/detail179/",
      },
    ],
  },
  {
    slug: "storage-and-cooking",
    title: "保存や調理で変わる？ビタミンCと食卓の関係。",
    category: "毎日のヒント",
    date: "2026-11-29",
    description:
      "食材の選び方の、その先へ。保存と調理のちょっとした豆知識をお届けします。",
    coverText: "台所の、\n小さな工夫。",
    sections: [
      {
        heading: "食材に含まれる量は、一定ではない。",
        paragraphs: [
          "食品のビタミンCは、長く保存したり調理したりすることで減る場合があります。水に溶けやすく、熱の影響を受けるという性質が、その理由のひとつです。",
        ],
      },
      {
        heading: "食べ方を、ひとつに決めなくていい。",
        paragraphs: [
          "蒸す、電子レンジを使うといった調理方法は、調理中のビタミンCの損失を抑える助けになる場合があります。ただし、食材や調理条件によって変わります。",
          "栄養だけを気にして食事が窮屈になってしまわないように。食材に合った方法で安全に調理し、おいしく食べきれる量を選ぶことも大切にしたいですね。",
        ],
      },
    ],
    takeaway:
      "保存や調理によって栄養は変わるもの。食材に合った食べ方で、おいしく楽しむ。",
    sources: [
      {
        label: "厚生労働省 eJIM｜ビタミンC",
        url: "https://www.ejim.mhlw.go.jp/pro/overseas/c03/16.html",
      },
      {
        label: "米国国立衛生研究所（NIH）｜Vitamin C — Consumer",
        url: "https://ods.od.nih.gov/factsheets/VitaminC-consumer/",
      },
    ],
  },
];

export const formatEditorialDate = (date: string) => date.replaceAll("-", ".");
