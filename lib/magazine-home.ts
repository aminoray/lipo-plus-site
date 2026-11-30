import type { Campaign } from "@/lib/campaigns";

// The first article is the cover story; the following two are smaller picks.
export const magazineFeaturedSlugs = [
  "vitamin-c-foods",
  "how-to-enjoy",
  "vitamin-c-basics",
];
export type MagazineBannerPlacement =
  | "before-feature"
  | "after-feature"
  | "after-articles"
  | "sidebar-top"
  | "sidebar-bottom";
export type MagazineBanner = Campaign & { placement: MagazineBannerPlacement };

// Add, reorder or disable banners here. Image-only artwork supports mobileSrc.
export const magazineBanners: MagazineBanner[] = [
  {
    id: "sidebar-lipo-plus",
    enabled: true,
    placement: "sidebar-top",
    layout: "editorial",
    label: "LIPO PLUS",
    title: "続けたくなる、\nビタミンC。",
    description: "あなたの毎日に合う、はじめ方を。",
    linkLabel: "商品を見る",
    href: "/products/",
    image: {
      src: "/images/products/product-with-glass.jpg",
      alt: "ガラスの器とLIPO PLUSのパッケージ",
      width: 1920,
      height: 1080,
    },
  },
  {
    id: "wide-brand-story",
    enabled: true,
    placement: "after-feature",
    layout: "editorial",
    label: "LIPO PLUS JOURNAL",
    title: "毎日の中に、自分を大切にする時間を。",
    linkLabel: "LIPO PLUSの想いを読む",
    href: "/about/",
    image: {
      src: "/images/lifestyle/quiet-morning.png",
      alt: "朝の光が差し込む、木のテーブルとリネンの椅子",
      width: 1536,
      height: 1024,
    },
  },
  {
    id: "wide-how-to",
    enabled: true,
    placement: "after-articles",
    layout: "editorial",
    label: "HOW TO ENJOY",
    title: "自分のペースで、ひと口を。",
    linkLabel: "LIPO PLUSの飲み方を見る",
    href: "/c-lab/how-to-enjoy/",
    image: {
      src: "/images/products/powder-detail.jpg",
      alt: "LIPO PLUSのスティックから注ぐ白いパウダー",
      width: 1920,
      height: 1080,
    },
  },
];
