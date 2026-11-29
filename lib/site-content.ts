export const site = {
  name: "LIPO PLUS",
  tagline: "続けたくなる、ビタミンC。",
  description:
    "毎日に、小さなプラスを。LIPO PLUS（リポプラス）の新しいオンラインストアを検討するデザインプレビューです。",
  heroImage: "/images/lipo-plus-hero-clean.png",
  mobileHeroImage: "/images/lipo-plus-hero-mobile.png",
  // Replace with the confirmed official friend-add URL when available.
  line: { friendUrl: null as string | null },
  product: {
    name: "LIPO PLUS",
    japaneseName: "リポプラス",
    category: "リポソームビタミンCサプリ",
    image: "/images/products/product-with-glass.jpg",
    // Confirmed only from the supplied package image. No serving-size claims.
    packageLabel: "1500mg",
    price: null,
    checkoutUrl: null,
  },
  navigation: [
    { label: "About", href: "/about/" },
    { label: "商品一覧", href: "/products/" },
    { label: "アンバサダー", href: "/ambassadors/" },
    { label: "C Lab", href: "/c-lab/" },
    { label: "お知らせ", href: "/news/" },
    { label: "お問い合わせ", href: "/contact/" },
  ],
  faq: [
    {
      question: "LIPO PLUSは、どんな商品ですか？",
      answer:
        "リポソームビタミンCサプリです。原材料、内容量、お召し上がり方などの詳しい情報は、正式な商品情報に基づき順次掲載します。",
    },
    {
      question: "どこで購入できますか？",
      answer:
        "このページは新しいオンラインストアのデザインプレビューです。現在、このサイトからのご注文は承っていません。販売情報は公開準備が整い次第ご案内します。",
    },
    {
      question: "お支払い方法は何が使えますか？",
      answer:
        "新しいオンラインストアではAmazon Payの導入を予定しています。利用できるお支払い方法は、本公開時にあらためてご案内します。",
    },
    {
      question: "送料やお届け日について知りたいです。",
      answer:
        "配送エリア、送料、お届け日数は現在準備中です。正式な販売条件を確認のうえ、お買い物ガイドに掲載します。",
    },
  ],
};

export function assetPath(path: string) {
  return `${(process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "")}${path}`;
}
