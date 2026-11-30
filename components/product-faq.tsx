"use client";
import { useState } from "react";
import { AnimatedFaqItem } from "@/components/motion/animated-faq-item";
import { productQuestions } from "@/lib/product-detail";

const categories = ["飲み方について", "商品について", "ご購入について"];
export function ProductFaq() {
  const [category, setCategory] = useState(categories[0]);
  return (
    <>
      <div
        className="faq-categories product-faq-categories"
        role="group"
        aria-label="質問のカテゴリー"
      >
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={category === item}
            aria-controls="product-faq-answers"
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <div
        className="faq-list"
        id="product-faq-answers"
        role="region"
        aria-label={category}
      >
        {productQuestions
          .filter((item) => item.category === category)
          .map((item) => (
            <AnimatedFaqItem key={item.question} question={item.question}>
              <p>{item.answer}</p>
            </AnimatedFaqItem>
          ))}
      </div>
    </>
  );
}
