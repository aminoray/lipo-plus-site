import { assetPath } from "@/lib/site-content";

export function BrandLogo({
  color = "black",
}: {
  color?: "black" | "white" | "orange" | "brown";
}) {
  return (
    <img
      className="brand-logo"
      src={assetPath(`/images/logos/lipo-plus-${color}.svg`)}
      alt="LIPO PLUS"
      width={1686}
      height={245}
    />
  );
}
