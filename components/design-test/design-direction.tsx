import Link from "next/link";
import { designDirections } from "@/lib/design-directions";
import { designTestPath, type DesignTest } from "@/lib/design-tests";

export function DesignDirection({ design, compact = false }: { design: DesignTest; compact?: boolean }) {
  const direction = designDirections[design.slug];
  if (!direction) return null;
  if (compact) return <div className="dt-spec-compact">
    <span className="dt-kicker">DESIGN NOTES / {design.letter}</span>
    <div className="dt-mini-palette">{direction.palette.map(color => <span key={color.role} title={`${color.role} ${color.hex}`}><i style={{ backgroundColor: color.hex }} aria-hidden="true" /><small>{color.hex}</small></span>)}</div>
    <p>{direction.typography.name}<br />{direction.typography.size}</p>
    <Link className="dt-text-link" href={`${designTestPath(design.slug)}#design-direction`}>デザイン設計書を見る ↓</Link>
  </div>;

  return <section id="design-direction" className="dt-direction" aria-labelledby="dt-direction-title">
    <div className="dt-direction-heading"><div><span className="dt-kicker">LIPO PLUS / DESIGN DIRECTION {design.letter}</span><h2 id="dt-direction-title">{direction.concept}</h2></div><span className="dt-direction-label">デザイン設計書<br />{design.letter} — {design.title}</span></div>
    <div className="dt-direction-palette"><h3><span>01</span> 配色</h3><div className="dt-swatches">{direction.palette.map(color => <div className="dt-swatch" key={color.role}><i style={{ backgroundColor: color.hex }} aria-hidden="true" /><span>{color.role}</span><code>{color.hex}</code></div>)}</div><p className="dt-fine">{design.slug === "classic" ? "Aは現在の配色を残した比較案です。" : "本文はグレーを基本に。オレンジはロゴ・見出しの強調・装飾に使用。"} 補助文字は #777777、枠線には #DAD3C6 も使用します。</p></div>
    <div className="dt-direction-type"><div><h3><span>02</span> フォント</h3><p className={`dt-type-sample dt-type-${direction.typography.className}`}>続けたくなる、<br className="dt-mobile-break" />ビタミンC</p></div><dl><div><dt>キャッチコピー</dt><dd>{direction.typography.name} / ウェイト {direction.typography.weight}<br />{direction.typography.size}</dd></div><div><dt>フォントの優先順</dt><dd>{direction.typography.family}</dd></div><div><dt>About本文</dt><dd>{direction.body}</dd></div></dl></div>
    <p className="dt-font-note">端末にあるフォントを優先して表示します。細さや字形は閲覧環境で異なります。正式なWebフォントは選定後に調整します。</p>
    <div className="dt-direction-layout"><h3><span>03</span> 写真・余白・スマホ</h3><div>{direction.features.map((feature) => <article key={feature.title}><h4><i aria-hidden="true" />{feature.title}</h4><p>{feature.text}</p></article>)}</div></div>
    <footer className="dt-direction-footer"><p>共通仕様：ヘッダー72px ／ ロゴ高24px ／ 線のみのピル型ボタン ／ ヒーロー内の購入ボタンなし</p>{direction.reference && <a href={direction.reference.href}>構成の参考：{direction.reference.label} →</a>}</footer>
  </section>;
}
