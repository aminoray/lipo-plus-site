// Facts checked against the user-specified official 30-packet product page.
export const lipoPlusReference = {
  checkedAt: "2026-11-30",
  productUrl: "https://tokyo-s-labo.com/products/lipo-plus-c-1500",
  subscriptionUrl:
    "https://tokyo-s-labo.com/products/lipo-plus-c-1500-subscription-1",
  regularPrice: 9720,
  subscriptionPrice: 7500,
  ingredients:
    "還元麦芽糖水飴（国内製造）、デキストリン、植物性油脂／ビタミンC、香料、植物レシチン、安定剤（加工デンプン）、甘味料（ステビア）、クエン酸、植物性ステロール、ビタミンP、微粒二酸化ケイ素",
  nutrition: [
    { label: "エネルギー", value: "9.04kcal" },
    { label: "たんぱく質", value: "0g" },
    { label: "脂質", value: "0.05g" },
    { label: "炭水化物", value: "2.4g" },
    { label: "食塩相当量", value: "0g" },
    { label: "ビタミンC", value: "1,500mg" },
  ],
};

export const productQuestions = [
  {
    category: "飲み方について",
    question: "一日の目安量を教えてください。",
    answer:
      "公式商品ページでの目安は1日1〜2包です。お手元の商品に記載されたお召し上がり方もご確認ください。",
  },
  {
    category: "飲み方について",
    question: "水がないときも飲めますか？",
    answer:
      "粉末のままお召し上がりいただけます。水やお好みのドリンクに混ぜる方法もご案内しています。",
  },
  {
    category: "商品について",
    question: "どのような味ですか？",
    answer: "レモンの風味がある、すっきりとした味わいです。",
  },
  {
    category: "商品について",
    question: "保存方法と賞味期限は？",
    answer:
      "保存方法と賞味期限は、お届けする商品のパッケージ表示をご確認ください。",
  },
  {
    category: "ご購入について",
    question: "返品・交換や定期便について知りたいです。",
    answer:
      "配送・返金ポリシーと定期便ご利用ガイドに、現行ショップの案内へのリンクをまとめています。ご購入済みの商品については、ご注文先へお問い合わせください。",
  },
];

export const formatYen = (value: number) => `¥${value.toLocaleString("ja-JP")}`;
