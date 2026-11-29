import { assetPath, site } from "@/lib/site-content";

export function ProductPhoto({ className = "" }: { className?: string }) {
  return (
    <div className={`product-photo ${className}`}>
      <img
        src={assetPath(site.product.image)}
        alt="LIPO PLUSの白とゴールドのパッケージ"
        width="1366"
        height="768"
        loading="lazy"
      />
    </div>
  );
}
