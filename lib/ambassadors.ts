// Names, activities and photos verified on the user-specified official page
// on 2026-11-29. Only Rei Takeda has a published interview link in that listing.
export const ambassadorSource = "https://tokyo-s-labo.com/blogs/ambassadors";

type Ambassador = {
  id: string;
  name: string;
  englishName: string;
  discipline: string;
  image: string;
  imageHeight: number;
  interviewUrl?: string;
};

export const ambassadors: Ambassador[] = [
  {
    id: "hirai-yamane",
    name: "山根 飛来",
    englishName: "Hirai Yamane",
    discipline: "HYROX / フィットネス",
    image: "/images/ambassadors/hirai-yamane.png",
    imageHeight: 563,
  },
  {
    id: "yoshiki-imai",
    name: "今井 芳樹",
    englishName: "Yoshiki Imai",
    discipline: "HYROX athlete",
    image: "/images/ambassadors/yoshiki-imai.png",
    imageHeight: 563,
  },
  {
    id: "momoko-kobori",
    name: "小堀 桃子",
    englishName: "Momoko Kobori",
    discipline: "プロテニスプレーヤー",
    image: "/images/ambassadors/momoko-kobori.png",
    imageHeight: 563,
  },
  {
    id: "ako-iwamoto",
    name: "岩本 憧子",
    englishName: "Ako Iwamoto",
    discipline: "スキー",
    image: "/images/ambassadors/ako-iwamoto.png",
    imageHeight: 563,
  },
  {
    id: "rei-takeda",
    name: "竹田 嶺",
    englishName: "Rei Takeda",
    discipline: "スキー",
    image: "/images/ambassadors/rei-takeda.jpg",
    imageHeight: 667,
    interviewUrl: `${ambassadorSource}/${encodeURIComponent("lipo-plusアンバサダーインタビュー-竹田嶺-ビタミンcを続ける理由")}`,
  },
];
