import { site } from "@/lib/site-content";
import { productImages } from "@/lib/product-images";

export const heroTiming = { hold: 8000, fade: 1200 } as const;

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
    src: "/images/lifestyle/sunlit-terrace.png",
    alt: "木漏れ日の落ちるテラスに置かれた水のグラスと白いリネン",
    label: "自然光のある暮らし",
    width: 1536,
    height: 1024,
    position: "center 65%",
    mobilePosition: "48% center",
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
