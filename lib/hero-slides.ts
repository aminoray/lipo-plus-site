export const heroTiming = { hold: 8000, fade: 1200 } as const;

// Selected on 2026-12-03, in the user's order. Desktop artwork includes the
// tagline and wordmark; mobile pairs the carton with readable live text.
const selectedConcepts = [
  {
    id: "n01-lemon-water",
    concept: "01",
    label: "レモンと水",
    alt: "光が透けるレモンと水に囲まれたLIPO PLUSのパッケージ",
  },
  {
    id: "n04-soft-linen",
    concept: "04",
    label: "リネンの朝",
    alt: "朝の光が差し込む白いリネンに置かれたLIPO PLUS",
  },
  {
    id: "n05-mint-water",
    concept: "05",
    label: "ミントの清涼感",
    alt: "ミントとレモンの入った透明なカラフェとLIPO PLUS",
  },
  {
    id: "n06-citrus-shadows",
    concept: "06",
    label: "透けるレモンの影",
    alt: "レモンを透過する黄色い光とLIPO PLUSのパッケージ",
  },
  {
    id: "n08-water-mirror",
    concept: "08",
    label: "静かな水鏡",
    alt: "淡いブルーの水面に映るLIPO PLUSのパッケージ",
  },
  {
    id: "n09-sunbeam-window",
    concept: "09",
    label: "窓から差し込む光",
    alt: "明るい窓辺に置かれた水のグラスとLIPO PLUS",
  },
  {
    id: "r01-water-light",
    concept: "修正A",
    label: "水面の光",
    alt: "透明なガラスと水面の光に包まれたLIPO PLUS",
  },
  {
    id: "r03-white-glass",
    concept: "修正C",
    label: "白とガラス",
    alt: "白い背景に透明なガラスとともに並ぶLIPO PLUS",
  },
  {
    id: "r04-airy-blue",
    concept: "修正D",
    label: "淡いブルー",
    alt: "明るい淡いブルーの空に浮かぶLIPO PLUSのパッケージ",
  },
] as const;

export const heroSlides = selectedConcepts.map((slide) => ({
  ...slide,
  src: `/images/hero-concepts/${slide.id}.webp`,
  width: 1942,
  height: 809,
  position: "center",
  // Square mobile windows exclude the baked-in copy while retaining the carton.
  mobilePosition:
    slide.id === "n06-citrus-shadows" ? "1% center" : "95% center",
}));
