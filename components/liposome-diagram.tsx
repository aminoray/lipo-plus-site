import { ExternalLinkIcon } from "@/components/external-link-icon";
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
        className="external-image-link"
      >
        <img
          src={image}
          alt="リポソームビタミンCとは。ビタミンCをリン脂質でできたカプセルに包み込む構造を示したイラスト。"
          width="1672"
          height="941"
          loading="lazy"
        />
        <ExternalLinkIcon className="external-image-link-icon" />
      </a>
      <figcaption>
        リポソームビタミンCのイメージ{" "}
        <a href={image} target="_blank" rel="noopener noreferrer">
          画像を拡大して見る
          <ExternalLinkIcon />
          <span className="sr-only">（新しいタブ）</span>
        </a>
      </figcaption>
    </figure>
  );
}
