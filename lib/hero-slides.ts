import { site } from "@/lib/site-content";
import { productImages } from "@/lib/product-images";

// The first slide is the adopted direction D visual. Add or replace photos here.
export const heroSlides = [
  {
    src: site.heroImage,
    alt: "明るい自然光の中に置かれたLIPO PLUSのパッケージ",
    label: "LIPO PLUSのパッケージ",
    width: 1672,
    height: 940,
    position: "80% 65%",
    mobilePosition: "90% center",
  },
  {
    ...productImages.glass,
    label: "暮らしの中のLIPO PLUS",
    width: 1920,
    height: 1080,
    position: "center 60%",
    mobilePosition: "64% center",
  },
  {
    ...productImages.powder,
    label: "LIPO PLUSのスティックとパウダー",
    width: 1920,
    height: 1080,
    position: "center 48%",
    mobilePosition: "66% center",
  },
];
