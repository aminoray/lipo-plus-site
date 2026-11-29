import { assetPath } from "@/lib/site-content";

export function CLabLogo({ compact = false }: { compact?: boolean }) {
  return (
    <img
      className="clab-logo"
      src={assetPath(`/images/logos/c-lab-${compact ? "mark" : "logo"}.svg`)}
      alt="C Lab"
      width="830"
      height={compact ? 374 : 489}
    />
  );
}
