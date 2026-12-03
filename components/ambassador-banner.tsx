import Link from "next/link";
import { assetPath } from "@/lib/site-content";
import styles from "./ambassador-banner.module.css";

export function AmbassadorBanner({ variant }: { variant?: string }) {
  return (
    <section
      id="ambassadors"
      className={styles.section}
      aria-label="オフィシャルアンバサダー"
    >
      <Link
        href="/ambassadors/"
        className={`${styles.banner} ${variant === "giftee-inspired" ? styles.rounded : ""}`}
        aria-label="LIPO PLUSのオフィシャルアンバサダーを見る"
      >
        <img
          src={assetPath("/images/ambassadors/hero.png")}
          alt="LIPO PLUS アンバサダー"
          width={2095}
          height={750}
          loading="lazy"
          decoding="async"
        />
        <span className={styles.caption}>
          アンバサダーを見る <span aria-hidden="true">→</span>
        </span>
      </Link>
    </section>
  );
}
