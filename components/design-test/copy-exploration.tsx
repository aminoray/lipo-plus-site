"use client";

import { useEffect, useState } from "react";
import { assetPath } from "@/lib/site-content";
import { copyPreviewPath, type CopyDesign } from "@/lib/copy-designs";
import styles from "./copy-exploration.module.css";

export function CopyHero({ design }: { design: CopyDesign }) {
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    const copy = Number(new URLSearchParams(window.location.search).get("copy"));
    setSelected(copy >= 1 && copy <= 3 && Number.isInteger(copy) ? copy - 1 : 0);
  }, [design.slug]);

  function selectCopy(index: number) {
    setSelected(index);
    const url = new URL(window.location.href);
    url.searchParams.set("copy", String(index + 1));
    window.history.replaceState(null, "", url);
  }

  return <>
    <section id="top" className={`${styles.hero} ${styles[design.letter]}`} aria-labelledby="dt-hero-title" data-copy={selected + 1}>
      <div className={styles.words}>
        <p className={styles.eyebrow}>A LITTLE PLUS, EVERY DAY.</p>
        <h1 id="dt-hero-title" className={styles.headline}>
          {design.copies[selected].title.split("\n").map((line) => <span key={line} className={line.includes("LIPO PLUS") ? styles.brandLine : undefined}>{line}</span>)}
        </h1>
        {design.letter !== "I" && <img className={styles.logo} src={assetPath("/images/logos/lipo-plus-orange.svg")} alt="LIPO PLUS" width={320} height={47} />}
        <p className={styles.category}>リポソームビタミンCサプリ</p>
        <span className={styles.rule} aria-hidden="true" />
      </div>
      <div className={styles.photograph}>
        <img src={assetPath(design.image)} alt={design.alt} width={1942} height={809} fetchPriority="high" />
      </div>
    </section>
    <div className={styles.controls}>
      <div className={styles.controlLabel}><span>DESIGN {design.letter}</span><p>ファーストビューのコピー</p></div>
      <div className={styles.options} role="group" aria-label="ファーストビューのコピーを切り替える">
        {design.copies.map((copy, index) => <button key={copy.title} type="button" aria-pressed={selected === index} onClick={() => selectCopy(index)}>{String(index + 1).padStart(2, "0")} <span>{copy.label}</span></button>)}
      </div>
      <a href="#copy-comparison">3つの画像を見比べる</a>
    </div>
    <div className={styles.intent}><p>{design.treatment}</p><span>{design.mood}<br />{design.note}</span></div>
  </>;
}

export function CopyComparison({ design }: { design: CopyDesign }) {
  return <section id="copy-comparison" className={styles.comparison} aria-labelledby="copy-comparison-title">
    <header className={styles.comparisonHeading}>
      <p className={styles.eyebrow}>SAME DESIGN, DIFFERENT WORDS.</p>
      <h2 id="copy-comparison-title">ほかの言葉だと、<br className={styles.mobileBreak} />こんなイメージ。</h2>
      <p>同じ写真、同じデザインで、3つのコピーを。<br />句読点や言葉の違いで変わる、第一印象を見比べてください。</p>
    </header>
    <div className={styles.comparisonGrid}>
      {design.copies.map((copy, index) => <figure key={copy.title} className={styles.comparisonCard}>
        <a className={styles.preview} href={assetPath(copyPreviewPath(design.letter, index))} target="_blank" rel="noopener" aria-label={`${design.letter}-${index + 1}のファーストビュー画像を拡大（新しいタブ）`}>
          <img src={assetPath(copyPreviewPath(design.letter, index))} alt={`${design.letter}-${index + 1}：${copy.title.replace(/\n/g, "")}`} width={1440} height={720} loading="lazy" />
        </a>
        <figcaption>
          <p className={styles.copyLabel}>{design.letter}-{String(index + 1).padStart(2, "0")} <span>{copy.label}</span></p>
          <h3>{copy.title.split("\n").map(line => <span key={line}>{line}</span>)}</h3>
          <p className={styles.copyNote}>{copy.note}</p>
          <a href={assetPath(copyPreviewPath(design.letter, index))} target="_blank" rel="noopener" className={styles.enlarge}>画像を拡大して見る<span className="sr-only">（新しいタブ）</span></a>
        </figcaption>
      </figure>)}
    </div>
    <p className={styles.comparisonFoot}>このページはコピー・デザインの比較用です。ご注文はできません。</p>
  </section>;
}
