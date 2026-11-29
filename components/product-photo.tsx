import { assetPath, site } from "@/lib/site-content";

export function ProductPhoto({ className = "" }: { className?: string }) {
  return (
    <div className={`product-photo ${className}`}>
      <img
        src={assetPath(site.product.image)}
        alt="ガラスの器とともに並ぶLIPO PLUSのパッケージ"
        width="1920"
        height="1080"
        loading="lazy"
      />
    </div>
  );
}
