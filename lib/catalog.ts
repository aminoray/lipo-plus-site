import { lipoPlusReference } from "@/lib/product-detail";

export type Product = {
  slug: string;
  name: string;
  label: string;
  category: "supplement" | "gift" | "accessory";
  quantity: string;
  introduction: string;
  occasion: string;
  referencePrice?: number;
};

export const products: Product[] = [
  {
    slug: "lipo-plus",
    referencePrice: lipoPlusReference.regularPrice,
    name: "LIPO PLUS 30本入り",
    label: "30 STICKS",
    category: "supplement",
    quantity: "30本入り",
    introduction:
      "毎日に、小さなプラスを。いつもの暮らしに取り入れたい、30本入り。",
    occasion: "日々の習慣に",
  },
  {
    slug: "10-sticks",
    name: "LIPO PLUS 10本入り",
    label: "10 STICKS",
    category: "supplement",
    quantity: "10本入り",
    introduction: "自分のペースで、少しずつ。LIPO PLUSを始める、10本入り。",
    occasion: "自分のペースで",
  },
  {
    slug: "trial",
    name: "LIPO PLUS 3本お試し",
    label: "3 STICKS / TRIAL",
    category: "supplement",
    quantity: "3本入り",
    introduction:
      "はじめまして、LIPO PLUS。まずは試してみたい方のための3本セット。",
    occasion: "はじめての方に",
  },
  {
    slug: "gift",
    name: "LIPO PLUS ギフト",
    label: "A LITTLE GIFT",
    category: "gift",
    quantity: "セット内容は準備中",
    introduction:
      "大切な人に、自分を大切にする時間を。想いを添えて贈るLIPO PLUS。",
    occasion: "大切な人への贈りものに",
  },
  {
    slug: "shopper",
    name: "LIPO PLUS ショッパー",
    label: "SHOPPING BAG",
    category: "accessory",
    quantity: "サイズ・仕様は準備中",
    introduction:
      "手渡す瞬間まで、心を込めて。贈りものに添える、LIPO PLUSのショッパー。",
    occasion: "贈りものに添えて",
  },
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export type CartItem = { slug: string; quantity: number };
export const MAX_QUANTITY = 9;

export function normalizeCart(value: unknown): CartItem[] {
  if (!Array.isArray(value)) return [];
  const quantities = new Map<string, number>();
  for (const item of value) {
    if (
      !item ||
      typeof item !== "object" ||
      typeof item.slug !== "string" ||
      !getProduct(item.slug) ||
      !Number.isInteger(item.quantity) ||
      item.quantity < 1
    )
      continue;
    quantities.set(
      item.slug,
      Math.min(MAX_QUANTITY, (quantities.get(item.slug) ?? 0) + item.quantity),
    );
  }
  return [...quantities].map(([slug, quantity]) => ({ slug, quantity }));
}
