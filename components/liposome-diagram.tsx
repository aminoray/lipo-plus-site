import { assetPath } from "@/lib/site-content";

export function LiposomeDiagram() {
  const image = assetPath("/images/about/liposomal-vitamin-c.png");
  return (
    <figure className="liposome-figure">
      <a
        href={image}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="リポソームビタミンCの説明画像を拡大して見る（新しいタブ）"
      >
        <img
          src={image}
          alt="リポソームビタミンCとは。ビタミンCをリン脂質でできたカプセルに包み込む構造を示したイラスト。"
          width="1672"
          height="941"
          loading="lazy"
        />
      </a>
      <figcaption>
        リポソームビタミンCのイメージ{" "}
        <a href={image} target="_blank" rel="noopener noreferrer">
          画像を拡大して見る<span className="sr-only">（新しいタブ）</span>
        </a>
      </figcaption>
    </figure>
  );
}
