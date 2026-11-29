"use client";

import { createContext, useContext, useEffect, useState } from "react";
import {
  CartItem,
  MAX_QUANTITY,
  getProduct,
  normalizeCart,
} from "@/lib/catalog";

type CartContextValue = {
  items: CartItem[];
  ready: boolean;
  count: number;
  add: (slug: string, quantity: number) => void;
  update: (slug: string, quantity: number) => void;
  remove: (slug: string) => void;
};
const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "lipo-plus-preview-cart-v1";

export function CommerceProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      setItems(
        normalizeCart(JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "[]")),
      );
    } catch {
      /* Storage is optional for this preview. */
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) {
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      } catch {
        /* Keep the in-memory cart available. */
      }
    }
  }, [items, ready]);

  const add = (slug: string, quantity: number) => {
    if (!getProduct(slug) || !Number.isInteger(quantity) || quantity < 1)
      return;
    setItems((current) => normalizeCart([...current, { slug, quantity }]));
  };
  const update = (slug: string, quantity: number) => {
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QUANTITY)
      return;
    setItems((current) =>
      current.map((item) =>
        item.slug === slug ? { ...item, quantity } : item,
      ),
    );
  };
  return (
    <CartContext.Provider
      value={{
        items,
        ready,
        count: items.reduce((sum, item) => sum + item.quantity, 0),
        add,
        update,
        remove: (slug) =>
          setItems((current) => current.filter((item) => item.slug !== slug)),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("Cart must be used within CommerceProvider");
  return value;
}
