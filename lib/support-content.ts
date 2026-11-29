const shopPage = (name: string) =>
  `https://tokyo-s-labo.com/pages/${encodeURIComponent(name)}`;
export const officialSources = {
  company: "https://tokyo-s-labo.co.jp/company",
  stores: "https://tokyo-s-labo.co.jp/b2b",
  product: "https://tokyo-s-labo.com/products/lipo-plus-c-1500",
  subscription:
    "https://tokyo-s-labo.com/products/lipo-plus-c-1500-subscription-1",
  shipping: shopPage("送料ポリシー"),
  refund: shopPage("返金ポリシー"),
  privacy: shopPage("個人情報保護ポリシー"),
  terms: shopPage("オンラインショップご利用規約"),
  legal: shopPage("特定商法取引に関する内容"),
};

export type SupportSection = {
  id: string;
  title: string;
  paragraphs?: string[];
  items?: string[];
  rows?: { label: string; value: string }[];
};
export type Policy = {
  slug: string;
  title: string;
  label: string;
  description: string;
  sections: SupportSection[];
  source: string;
};

// These pages distinguish the existing shop's reference information from
// the new store's unconfirmed conditions. They are not final sales terms.
export const policies: Policy[] = [
  {
    slug: "shipping",
    title: "配送ポリシー",
    label: "SHIPPING",
    source: officialSources.shipping,
    description: "お届けするまでのことを、わかりやすく。",
    sections: [
      {
        id: "area",
        title: "お届けできる地域",
        paragraphs: [
          "現在の公式ショップでは、日本国内への配送を案内しています。新しいオンラインストアの対応地域は、本公開時にご案内します。",
        ],
      },
      {
        id: "fees",
        title: "送料のご案内",
        paragraphs: [
          "現在の公式ショップの配送ポリシーに記載されている通常送料です。キャンペーンなどにより変わる場合があります。",
        ],
        rows: [
          { label: "沖縄県以外", value: "500円" },
          { label: "沖縄県", value: "1,000円" },
          { label: "送料無料の条件", value: "1回の商品合計金額が10,000円以上" },
        ],
      },
      {
        id: "delivery",
        title: "発送・お届け日について",
        paragraphs: [
          "新しいオンラインストアの発送目安、お届け日時の指定、配送会社は準備中です。天候や配送状況によって、お届けが遅れる場合があります。",
        ],
      },
      {
        id: "change",
        title: "お届け先の変更について",
        paragraphs: [
          "ご注文後のお届け先変更や長期不在時の対応は、新サイトの運用に合わせてご案内します。現在の公式ショップでのご注文については、ご注文先へお問い合わせください。",
        ],
      },
    ],
  },
  {
    slug: "refund",
    title: "返金ポリシー",
    label: "RETURNS & REFUNDS",
    source: officialSources.refund,
    description: "返品・交換をご希望のときに。",
    sections: [
      {
        id: "contact",
        title: "破損・不良・誤配送があった場合",
        paragraphs: [
          "現在の公式ショップの返金ポリシーでは、商品到着から7日以内に連絡いただいた破損・不良・誤配送について、交換・返金の対応を案内しています。返送前に、ご注文先へ状況をご連絡ください。",
        ],
      },
      {
        id: "conditions",
        title: "返品・交換の条件",
        paragraphs: [
          "現在の返金ポリシーでは、使用済み・開封済み、お客様が汚損・破損した商品、お客様都合の返品・交換などは対象外とされています。詳しい条件は公式ショップの原文をご確認ください。",
        ],
      },
      {
        id: "cost",
        title: "返送にかかる送料",
        paragraphs: [
          "現在の返金ポリシーでは、破損・汚損・初期不良・誤配送の場合の返送料は販売元が負担すると案内されています。",
        ],
      },
      {
        id: "new-store",
        title: "新しいオンラインストアについて",
        paragraphs: [
          "新サイトでの返品期限、対象条件、返金方法・時期は確認中です。正式な内容が整い次第、このページでご案内します。",
        ],
      },
    ],
  },
  {
    slug: "privacy",
    title: "プライバシーポリシー",
    label: "PRIVACY POLICY",
    source: officialSources.privacy,
    description: "個人情報のお取り扱いについて。",
    sections: [
      {
        id: "operator",
        title: "運営者",
        paragraphs: [
          "LIPO PLUSの販売元は株式会社東京サプリメントラボです。現在の公式ショップに適用される個人情報保護ポリシーは、ページ下部のリンクから全文をご確認いただけます。",
        ],
      },
      {
        id: "preview",
        title: "このデザインプレビューについて",
        paragraphs: [
          "このサイトには実際の会員登録・注文・決済・お問い合わせ送信機能を接続していません。デモフォームに入力した内容は送信されません。実際の個人情報の入力はお控えください。",
        ],
      },
      {
        id: "storage",
        title: "カート情報の一時保存",
        paragraphs: [
          "プレビューのカートでは、商品と数量をブラウザのセッションストレージに一時保存します。氏名・住所・決済情報はカート情報に含めていません。",
        ],
      },
      {
        id: "publication",
        title: "新サイトの方針について",
        paragraphs: [
          "取得する情報、利用目的、委託先・外部サービス、Cookie等の利用、開示・訂正・削除のお手続きと窓口は、導入するサービスに合わせて整備し、本公開前に掲載します。",
        ],
      },
    ],
  },
  {
    slug: "terms",
    title: "利用規約",
    label: "TERMS OF USE",
    source: officialSources.terms,
    description: "オンラインストアのご利用にあたって。",
    sections: [
      {
        id: "preview",
        title: "現在のサイトについて",
        paragraphs: [
          "こちらは新しいLIPO PLUSオンラインストアのデザインプレビューです。商品のご注文、会員登録、お支払いはできません。デモの操作によって購入契約が成立することはありません。",
        ],
      },
      {
        id: "existing",
        title: "現在の公式ショップのご利用規約",
        paragraphs: [
          "現在の公式ショップでは、会員登録、売買契約、お支払い、禁止事項などに関する利用条件を公開しています。現在の公式ショップでのご購入には、そちらのご利用規約をご確認ください。",
        ],
      },
      {
        id: "new-store",
        title: "新サイトの利用条件",
        paragraphs: [
          "新しいオンラインストアの会員サービス、注文の成立時期、お支払い方法、定期便、返品・キャンセルなどの利用条件は、販売開始に向けて整備しています。",
        ],
      },
      {
        id: "notice",
        title: "正式な規約のご案内",
        paragraphs: [
          "正式な利用規約と適用開始日は、本公開前にこのページへ掲載します。現在のプレビューは、新サイトの販売条件を確定するものではありません。",
        ],
      },
    ],
  },
  {
    slug: "legal",
    title: "特定商取引法に基づく表記",
    label: "LEGAL INFORMATION",
    source: officialSources.legal,
    description: "販売事業者とお取引に関する情報。",
    sections: [
      {
        id: "operator",
        title: "販売事業者",
        rows: [
          { label: "販売業者", value: "株式会社東京サプリメントラボ" },
          { label: "運営統括責任者", value: "竹田 嶺" },
          {
            label: "所在地",
            value: "〒151-0053 東京都渋谷区代々木1丁目54番5号 J-house代々木204",
          },
          { label: "電話番号", value: "03-6824-4963" },
          { label: "メールアドレス", value: "info@tokyo-s-labo.co.jp" },
        ],
      },
      {
        id: "price",
        title: "販売価格・その他の費用",
        paragraphs: [
          "新サイトの販売価格は各商品ページに、送料・手数料はご注文手続き時に表示する予定です。現在は準備中のため、ご注文を承っていません。",
        ],
      },
      {
        id: "payment",
        title: "お支払い方法・時期",
        paragraphs: [
          "Amazon Payの導入を予定しています。利用可能な決済方法とお支払い時期は、導入サービスの確定後に掲載します。",
        ],
      },
      {
        id: "delivery",
        title: "商品の引き渡し時期",
        paragraphs: [
          "新サイトの発送日数、予約商品の取り扱い、配送条件は準備中です。",
        ],
      },
      {
        id: "returns",
        title: "返品・キャンセル・定期便",
        paragraphs: [
          "新サイトでの返品・キャンセル条件、および定期便の料金・お届け間隔・変更や解約の期限と方法は、販売開始前にご案内します。",
        ],
      },
    ],
  },
];

export const subscriptionSections: SupportSection[] = [
  {
    id: "about",
    title: "暮らしに合わせて、続けるために。",
    paragraphs: [
      "毎日の習慣を支える定期便。新しいオンラインストアでは、お届けのペースや各種お手続きを確認しやすいご案内を準備しています。",
    ],
  },
  {
    id: "order",
    title: "お申し込み・お届け",
    rows: [
      { label: "対象商品・価格", value: "本公開時にご案内します。" },
      { label: "送料・お届け間隔", value: "新サイトの販売条件を確認中です。" },
      { label: "お支払い", value: "定期便に対応する決済方法は準備中です。" },
    ],
  },
  {
    id: "manage",
    title: "変更・スキップ・休止",
    paragraphs: [
      "お届け先や数量の変更、スキップ・休止の可否、受付期限とお手続き方法は、導入する定期便サービスに合わせて掲載します。現在の会員ページはデモのため、お手続きはできません。",
    ],
  },
  {
    id: "cancel",
    title: "解約について",
    paragraphs: [
      "新サイトの最低購入回数、解約期限、連絡方法は確認中です。お申し込み前に確認できるよう、本公開時にはこのページと購入画面でご案内します。",
    ],
  },
  {
    id: "existing",
    title: "現在ご利用中の定期便",
    paragraphs: [
      "現在の公式ショップでお申し込み済みの定期便は、ご契約先の案内に沿ってお手続きください。このプレビューサイトから既存のご契約を変更することはできません。",
    ],
  },
];

export const stores = [
  {
    name: "BEYOND 錦糸町ANNEX店",
    region: "東京都",
    city: "墨田区",
    address: "〒130-0003 東京都墨田区横川4-12-3 ミニヨン横川1F",
    url: "https://beyond-kinshichou.com/",
  },
  {
    name: "BEYOND 自由が丘店",
    region: "東京都",
    city: "目黒区",
    address: "〒152-0035 東京都目黒区自由が丘2丁目14−20 不二ビル1F",
    url: "https://beyond-jiyugaoka.com/",
  },
  {
    name: "BEYOND 浦和店",
    region: "埼玉県",
    city: "さいたま市",
    address: "〒330-0063 埼玉県さいたま市浦和区高砂3-6-16 BEIS浦和4F",
    url: "https://beyond-urawa.com/",
  },
  {
    name: "BEYOND 浦和ANNEX店",
    region: "埼玉県",
    city: "さいたま市",
    address: "〒330-0063 埼玉県さいたま市浦和区高砂2-9-5 さくら草ビル1F",
    url: "https://beyond-urawa.com/",
  },
];

export const mediaEntries = [
  {
    name: "PRESSNOW",
    category: "プレスリリース掲載",
    date: "2026-08-11",
    title: "夏に楽しむ、LIPO PLUSの飲み方。",
    description:
      "PRESSNOWでの掲載を、東京サプリメントラボの公式ニュースでご紹介しています。",
    url: "https://tokyo-s-labo.co.jp/news/mtz3fq2p5-j",
    publication: "https://pressnow.jp/2026/08/10/tokyo-s-labo/",
  },
  {
    name: "美ST",
    category: "雑誌掲載",
    date: "2026-07-30",
    title: "美容雑誌「美ST」9月号に掲載。",
    description:
      "LIPO PLUSが「美ST」9月号で紹介されました。掲載のお知らせは公式ニュースからご覧いただけます。",
    url: "https://tokyo-s-labo.co.jp/news/4o1end_oy",
  },
];
