import { site } from "@/lib/site-content";
export const faqCategories = [
  "すべて",
  "商品・飲み方",
  "ご注文・お届け",
  "定期便・会員",
  "その他",
];
export const faqs = [
  {
    category: "商品・飲み方",
    question: "LIPO PLUSは、どんな商品ですか？",
    answer:
      "粉末タイプのリポソームビタミンCサプリメントです。現在の公式商品案内では、すっきりとしたレモン味とご紹介しています。",
    href: "/products/lipo-plus/",
    label: "商品を見る",
  },
  {
    category: "商品・飲み方",
    question: "どのように飲めばよいですか？",
    answer:
      "そのまま、または水やお好みのドリンクに混ぜてお召し上がりいただけます。現在の公式商品案内の目安は1日1〜2包です。お手元の製品に記載されたお召し上がり方をご確認ください。",
    href: "/c-lab/how-to-enjoy/",
    label: "C Labで飲み方を見る",
  },
  {
    category: "商品・飲み方",
    question: "リポソームとは何ですか？",
    answer:
      "リン脂質がつくる膜で、内側の成分を包む小さなカプセル状の構造です。「LIPO PLUSの特徴」ページで図とともにご紹介しています。",
    href: "/features/#liposome-title",
    label: "リポソームについて",
  },
  {
    category: "ご注文・お届け",
    ...site.faq[1],
    href: "/stores/",
    label: "取扱店舗を見る",
  },
  {
    category: "ご注文・お届け",
    ...site.faq[2],
    href: "/guide/",
    label: "お買い物ガイドへ",
  },
  {
    category: "ご注文・お届け",
    ...site.faq[3],
    href: "/policies/shipping/",
    label: "配送ポリシーへ",
  },
  {
    category: "ご注文・お届け",
    question: "返品・交換はできますか？",
    answer:
      "新サイトの返品・交換条件は準備中です。現在の公式ショップの案内は、返金ポリシーページからご確認いただけます。すでに購入された商品のご相談は、ご注文先へお問い合わせください。",
    href: "/policies/refund/",
    label: "返金ポリシーへ",
  },
  {
    category: "定期便・会員",
    question: "定期便の内容を知りたいです。",
    answer:
      "新しいオンラインストアの定期便は準備中です。対象商品、料金、お届け間隔、変更・解約方法は、定期便ご利用ガイドでご案内します。",
    href: "/subscription-guide/",
    label: "定期便ご利用ガイドへ",
  },
  {
    category: "定期便・会員",
    question: "このサイトで定期便を解約できますか？",
    answer:
      "このサイトはデザインプレビューのため、ご契約の変更や解約はできません。現在ご利用中の定期便については、ご契約先の公式ショップへお問い合わせください。",
    href: "/subscription-guide/#existing",
    label: "現在ご利用中の方へ",
  },
  {
    category: "定期便・会員",
    question: "会員登録はできますか？",
    answer:
      "会員ページはデモです。登録・ログイン・注文履歴の連携はまだ行っていません。本公開時に、会員サービスをご案内します。",
    href: "/account/",
    label: "会員ページを見る",
  },
  {
    category: "その他",
    question: "公式SNSはありますか？",
    answer:
      "公式Instagramは「@lipo_plus_official」です。LINEの友だち追加リンクは準備中です。",
    href: "/social/",
    label: "SNSアカウント一覧へ",
  },
  {
    category: "その他",
    question: "商品の取り扱いや取材について相談したいです。",
    answer:
      "お取り扱いを希望される法人の方は店舗情報ページの法人窓口からご相談いただけます。取材・掲載のご案内は、メディア掲載ページをご覧ください。",
    href: "/stores/",
    label: "お取り扱いのご相談へ",
  },
];
