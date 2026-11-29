export type Campaign = {
  id: string;
  enabled: boolean;
  // ISO 8601 with timezone. The end time is exclusive.
  startsAt?: string;
  endsAt?: string;
  layout: "editorial" | "image";
  title: string;
  label?: string;
  description?: string;
  linkLabel?: string;
  href: string;
  image: {
    src: string;
    mobileSrc?: string;
    alt: string;
    width: number;
    height: number;
  };
};

// Array order is display order. Replace these evergreen banners with campaigns.
export const campaigns: Campaign[] = [
  {
    id: "first-three",
    enabled: true,
    layout: "editorial",
    label: "FIRST LIPO PLUS",
    title: "はじめては、3本から。",
    description: "あなたのペースで、続けたくなる習慣を見つけて。",
    linkLabel: "3本お試しを見る",
    href: "/products/trial/",
    image: {
      src: "/images/products/product-with-glass.jpg",
      alt: "ガラスの器とLIPO PLUS。商品共通のイメージ写真。",
      width: 1920,
      height: 1080,
    },
  },
  {
    id: "c-lab-reading",
    enabled: true,
    layout: "editorial",
    label: "C LAB JOURNAL",
    title: "知ることも、日々のプラスに。",
    description: "ビタミンCと暮らしの、小さな読みもの。",
    linkLabel: "C Labを読む",
    href: "/c-lab/",
    image: {
      src: "/images/lifestyle/quiet-morning.png",
      alt: "自然光が差し込む、リネンと木のある暮らしの風景",
      width: 1536,
      height: 1024,
    },
  },
];

function timestamp(value?: string) {
  if (!value) return undefined;
  if (!/(Z|[+-]\d{2}:\d{2})$/.test(value)) return NaN;
  return Date.parse(value);
}

export function isCampaignVisible(campaign: Campaign, now: number | null) {
  if (!campaign.enabled) return false;
  const start = timestamp(campaign.startsAt);
  const end = timestamp(campaign.endsAt);
  if (Number.isNaN(start) || Number.isNaN(end)) return false;
  if (start !== undefined && end !== undefined && end <= start) return false;
  // Static HTML shows undated banners only until the visitor clock is available.
  if (now === null) return start === undefined && end === undefined;
  return (
    (start === undefined || now >= start) && (end === undefined || now < end)
  );
}

export function nextCampaignChange(items: Campaign[], now: number) {
  const boundaries = items
    .filter((item) => item.enabled)
    .flatMap((item) => [timestamp(item.startsAt), timestamp(item.endsAt)])
    .filter(
      (time): time is number =>
        typeof time === "number" && Number.isFinite(time) && time > now,
    );
  return boundaries.length ? Math.min(...boundaries) : null;
}
