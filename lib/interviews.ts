// Sample copy only. Replace the questions/answers with the approved transcript.
// Keep isDraft true until the interviewee has confirmed the final text.
export type AmbassadorInterview = {
  slug: string;
  isDraft: boolean;
  name: string;
  englishName: string;
  speakerName: string;
  activity: string;
  image: string;
  titleLines: string[];
  introduction: string;
  profile: string;
  chapters: {
    id: string;
    label: string;
    title: string;
    exchanges: { question: string; answer: string[] }[];
  }[];
  message: string;
};

export const ambassadorInterviews: AmbassadorInterview[] = [
  {
    slug: "rei-takeda",
    isDraft: true,
    name: "竹田 嶺",
    englishName: "REI TAKEDA",
    speakerName: "竹田さん",
    activity: "スキー / 東京サプリメントラボ代表",
    image: "/images/about/takeda-lipo-plus.png",
    titleLines: ["好きなことを、", "これからも楽しむために。"],
    introduction:
      "スポーツも、仕事も、自分らしく。毎日を楽しむために大切にしていることや、暮らしの中の小さな習慣について、竹田嶺さんに伺うインタビューのサンプルです。",
    profile:
      "新潟県妙高市出身。スキーを続けながら、株式会社東京サプリメントラボの代表として活動。仕事もスポーツも楽しむ暮らしについてお話を伺います。",
    chapters: [
      {
        id: "everyday",
        label: "毎日のこと",
        title: "自分らしい毎日は、小さな習慣から。",
        exchanges: [
          {
            question: "普段の暮らしで、大切にしていることを教えてください。",
            answer: [
              "仕事をする時間も、好きなことを楽しむ時間も、どちらも大切にしたいと思っています。そのために、まずは毎日の暮らしを丁寧にすることを意識しています。",
              "特別なことを増やすというより、食事や休む時間など、自分にとって基本になることを見直す。そんな小さな積み重ねから始めたいですね。",
            ],
          },
          {
            question:
              "忙しい日も、その気持ちを忘れないための工夫はありますか？",
            answer: [
              "全部を完璧にしようとしないことです。予定が多い日もありますし、思いどおりにいかないこともあります。その日の自分にできることを、ひとつ選ぶくらいがちょうどいいと思っています。",
            ],
          },
        ],
      },
      {
        id: "routine",
        label: "続ける工夫",
        title: "頑張りすぎず、暮らしになじませる。",
        exchanges: [
          {
            question: "新しい習慣を始めるときは、どんなことを考えますか？",
            answer: [
              "今の生活の中で、自然にできるかどうかを考えます。無理に予定を増やすより、いつもしていることと一緒にできると、忘れにくい気がします。",
              "目に入る場所に置く、持ち物を前の日に用意する。そうした小さな工夫も、自分に合った形を探しているところです。",
            ],
          },
          {
            question:
              "「続けたい」と思えるものには、どんな共通点がありますか？",
            answer: [
              "自分の暮らしに合っていることと、取り入れる時間を楽しめることですね。義務のように感じるよりも、今日も自分を大切にできたと思える。その感覚を大事にしたいです。",
            ],
          },
        ],
      },
      {
        id: "looking-ahead",
        label: "これからのこと",
        title: "これからの自分にも、楽しみを残して。",
        exchanges: [
          {
            question: "これからも大切にしていきたい時間はありますか？",
            answer: [
              "好きな場所に出かけたり、大切な人と過ごしたりする時間ですね。目の前の仕事に向き合いながら、日常の楽しみも見つけていきたいです。",
            ],
          },
          {
            question:
              "最後に、自分らしい習慣を探している方へメッセージをお願いします。",
            answer: [
              "誰かと同じでなくてもいいので、まずは自分に合う小さなことから始めてみてほしいです。今日の自分を大切にする時間が、明日の楽しみにつながったらうれしいですね。",
            ],
          },
        ],
      },
    ],
    message: "今日の自分を大切にする時間を、少しずつ。",
  },
];
