// Short summaries of comments published on the official product page.
// No invented names, ratings, endorsements or health outcomes.
export const voiceSource =
  "https://tokyo-s-labo.co.jp/products/lipo-plus-c-1500";
export type Voice = {
  name: string;
  date: string;
  title: string;
  summary: string;
  // Add only an approved photo of this reviewer under public/images/voices/.
  portrait?: { src: string; alt?: string; position?: string };
};
export const voices: Voice[] = [
  {
    name: "はるか",
    date: "2026-08-29",
    title: "味と飲みやすさを、続けるきっかけに。",
    summary:
      "丁寧な梱包と飲みやすい味を評価。価格がもう少し手頃だとうれしい、という声も。",
  },
  {
    name: "Shun",
    date: "2026-08-20",
    title: "仕事や運動の合間にも。",
    summary:
      "個包装で出張にも持ち運びやすく、味を気に入って日々の習慣にしているとのこと。",
  },
  {
    name: "riko",
    date: "2026-08-09",
    title: "冷たい水と、気軽な一杯。",
    summary: "外出時に携帯し、帰宅後は冷たい水に混ぜて楽しんでいるという声。",
  },
  {
    name: "tomomi",
    date: "2026-07-23",
    title: "続けやすさと、価格のこと。",
    summary:
      "味と個包装の便利さに満足する一方、価格や包装量を抑えてほしいという意見。",
  },
];
