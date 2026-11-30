// Names, activities, photos and order verified on the user-specified official
// page on 2026-11-30. Mark Sekiya is excluded at the user's request.
export const ambassadorSource = "https://tokyo-s-labo.co.jp/athletes";

type Ambassador = {
  id: string;
  name: string;
  englishName: string;
  discipline: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  interviewUrl?: string;
};

export const ambassadors: Ambassador[] = [
  {
    id: "kano-ishida",
    name: "石田 協",
    englishName: "Kano Ishida",
    discipline: "K1キックボクサー",
    image: "/images/ambassadors/kano-ishida.jpg",
    imageWidth: 920,
    imageHeight: 920,
  },
  {
    id: "fuka-nemoto",
    name: "根本 風花",
    englishName: "Fuka Nemoto",
    discipline: "プロスキーヤー",
    image: "/images/ambassadors/fuka-nemoto.jpg",
    imageWidth: 1080,
    imageHeight: 1080,
  },
  {
    id: "yoshiki-imai",
    name: "今井 芳樹",
    englishName: "Yoshiki Imai",
    discipline: "HYROX athlete / トレーナー育成講師",
    image: "/images/ambassadors/yoshiki-imai.jpg",
    imageWidth: 1080,
    imageHeight: 1248,
  },
  {
    id: "kazuki-ohtaki",
    name: "大瀧 一貴",
    englishName: "Kazuki Ohtaki",
    discipline: "パーソナルトレーナー / HYROX",
    image: "/images/ambassadors/kazuki-ohtaki.jpg",
    imageWidth: 1023,
    imageHeight: 1023,
  },
  {
    id: "momoko-kobori",
    name: "小堀 桃子",
    englishName: "Momoko Kobori",
    discipline: "プロテニスプレーヤー",
    image: "/images/ambassadors/momoko-kobori.jpg",
    imageWidth: 940,
    imageHeight: 942,
  },
  {
    id: "hirai-yamane",
    name: "山根 飛来",
    englishName: "Hirai Yamane",
    discipline: "HYROX / フィットネス",
    image: "/images/ambassadors/hirai-yamane.jpg",
    imageWidth: 709,
    imageHeight: 709,
  },
  {
    id: "ako-iwamoto",
    name: "岩本 憧子",
    englishName: "Ako Iwamoto",
    discipline: "スキー",
    image: "/images/ambassadors/ako-iwamoto.jpg",
    imageWidth: 1065,
    imageHeight: 1065,
  },
  {
    id: "shota-kato",
    name: "加藤 翔大",
    englishName: "Shota Kato",
    discipline: "格闘家",
    image: "/images/ambassadors/shota-kato.jpg",
    imageWidth: 693,
    imageHeight: 693,
  },
];
