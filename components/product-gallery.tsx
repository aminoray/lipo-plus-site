"use client";

import { ExternalLinkIcon } from "@/components/external-link-icon";

import { useId, useState } from "react";
import { productGalleryImages } from "@/lib/product-images";
import { assetPath } from "@/lib/site-content";

export function ProductGallery() {
  const [selected, setSelected] = useState(0);
  const image = productGalleryImages[selected];
  const imageId = useId();
  return (
    <div className="product-gallery">
      <figure>
        <a
          href={assetPath(image.src)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${image.caption}の画像を拡大して見る（新しいタブ）`}
          className="external-image-link"
        >
          <img
            id={imageId}
            className="product-gallery-main"
            src={assetPath(image.src)}
            alt={image.alt}
            width="1920"
            height="1080"
            fetchPriority="high"
          />
          <ExternalLinkIcon className="external-image-link-icon" />
        </a>
        <figcaption>
          <span aria-live="polite">{image.caption}</span>
          <a
            href={assetPath(image.src)}
            target="_blank"
            rel="noopener noreferrer"
          >
            画像を拡大
            <ExternalLinkIcon />
            <span className="sr-only">（新しいタブ）</span>
          </a>
        </figcaption>
      </figure>
      <div
        className="product-gallery-thumbnails"
        role="group"
        aria-label="商品写真を選ぶ"
      >
        {productGalleryImages.map((item, index) => (
          <button
            type="button"
            key={item.src}
            aria-label={item.caption}
            aria-pressed={selected === index}
            aria-controls={imageId}
            onClick={() => setSelected(index)}
          >
            <img
              src={assetPath(item.src)}
              alt=""
              width="1920"
              height="1080"
              loading="lazy"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
