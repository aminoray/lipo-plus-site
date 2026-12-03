export type NavigationLink = {
  label: string;
  href: string;
  external?: boolean;
};
export type NavigationGroup = NavigationLink & { children?: NavigationLink[] };

export const navigation: NavigationGroup[] = [
  {
    label: "About",
    href: "/about/",
    children: [
      { label: "はじめてのLIPO PLUS", href: "/lp/" },
      { label: "コンセプト・私たちの想い", href: "/about/" },
      { label: "開発者の想い", href: "/about/development-story/" },
      { label: "LIPO PLUSの特徴", href: "/features/" },
      { label: "オフィシャルアンバサダー", href: "/ambassadors/" },
      { label: "お取扱いクリニック・店舗情報", href: "/stores/" },
      {
        label: "会社概要",
        href: "https://tokyo-s-labo.co.jp/company",
        external: true,
      },
    ],
  },
  {
    label: "商品一覧",
    href: "/products/",
    children: [
      { label: "すべての商品", href: "/products/" },
      { label: "LIPO PLUSの特徴", href: "/features/" },
      { label: "30本入り", href: "/products/lipo-plus/" },
      { label: "10本入り", href: "/products/10-sticks/" },
      { label: "3本お試し", href: "/products/trial/" },
      { label: "ギフト", href: "/products/gift/" },
      { label: "ショッパー", href: "/products/shopper/" },
    ],
  },
  {
    label: "C Lab",
    href: "/c-lab/",
    children: [
      { label: "マガジン一覧", href: "/c-lab/" },
      { label: "LIPO PLUSの飲み方", href: "/c-lab/how-to-enjoy/" },
      { label: "ビタミンCの基礎知識", href: "/c-lab/vitamin-c-basics/" },
    ],
  },
  {
    label: "お知らせ",
    href: "/news/",
    children: [
      { label: "最新のお知らせ", href: "/news/" },
      { label: "メディア掲載", href: "/media/" },
      { label: "SNSアカウント", href: "/social/" },
    ],
  },
  {
    label: "ご利用ガイド",
    href: "/guide/",
    children: [
      { label: "お買い物ガイド", href: "/guide/" },
      { label: "定期便ご利用ガイド", href: "/subscription-guide/" },
      { label: "配送ポリシー", href: "/policies/shipping/" },
      { label: "返金ポリシー", href: "/policies/refund/" },
      { label: "よくある質問", href: "/faq/" },
      { label: "会員ページ", href: "/account/" },
    ],
  },
  { label: "お問い合わせ", href: "/contact/" },
];

export const policyLinks: NavigationLink[] = [
  { label: "プライバシーポリシー", href: "/policies/privacy/" },
  { label: "利用規約", href: "/policies/terms/" },
  { label: "特定商取引法に基づく表記", href: "/policies/legal/" },
];
