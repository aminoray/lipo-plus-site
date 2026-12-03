import Link from "next/link";
import { ambassadors } from "@/lib/ambassadors";
import { assetPath } from "@/lib/site-content";
import styles from "./ambassador-preview.module.css";

export function AmbassadorPreview({
  variant = "light-gothic",
}: {
  variant?: string;
}) {
  return (
    <section
      id="ambassadors"
      className={`${styles.section} ${variant === "giftee-inspired" ? styles.rounded : ""} ${variant === "lypo-inspired" ? styles.wide : ""}`}
      aria-labelledby="home-ambassadors-title"
    >
      <div className={styles.heading}>
        <div>
          <p className={styles.kicker}>OFFICIAL AMBASSADORS</p>
          <h2 id="home-ambassadors-title">自分らしく、<br />挑戦を続ける人たち。</h2>
        </div>
        <div className={styles.introduction}>
          <p>それぞれのフィールドで、日々を重ねる。<br />LIPO PLUSとともに歩む<br />アンバサダーをご紹介します。</p>
          <Link href="/ambassadors/" className={styles.more}>アンバサダーをもっと知る</Link>
        </div>
      </div>
      <ul className={styles.grid} aria-label="オフィシャルアンバサダー8名">
        {ambassadors.map((person) => (
          <li key={person.id}>
            <Link className={styles.person} href={`/ambassadors/#${person.id}`} aria-label={`${person.name}さんの紹介を見る`}>
              <div className={styles.photo}>
                <img src={assetPath(person.image)} alt={person.name} width={person.imageWidth} height={person.imageHeight} loading="lazy" decoding="async" />
              </div>
              <div className={styles.caption}>
                <h3>{person.name}</h3>
                <p className={styles.english} lang="en">{person.englishName}</p>
                <p className={styles.discipline}>{person.discipline}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
