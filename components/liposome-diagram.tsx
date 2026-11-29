export function LiposomeDiagram() {
  return (
    <figure className="liposome-figure">
      <svg
        viewBox="0 0 420 360"
        role="img"
        aria-label="リポソームの模式図。リン脂質の二重膜が内側の水の層を囲む構造。"
      >
        <circle cx="210" cy="195" r="78" fill="white" />
        {Array.from({ length: 40 }, (_, index) => (
          <g key={index} transform={`translate(210 195) rotate(${index * 9})`}>
            <path
              d="M-2 -100 L-3 -95 M2 -100 L3 -95 M-2 -87 L-3 -92 M2 -87 L3 -92"
              stroke="#693e1d"
              strokeWidth="1.5"
            />
            <circle cx="0" cy="-106" r="5" fill="#F1AB3F" />
            <circle cx="0" cy="-81" r="5" fill="#F1AB3F" />
          </g>
        ))}
        <path d="M210 52V77" stroke="#693e1d" strokeWidth="1" />
        <text x="210" y="36" textAnchor="middle" fill="#382f26" fontSize="21">
          リン脂質の二重膜
        </text>
        <text x="210" y="203" textAnchor="middle" fill="#382f26" fontSize="21">
          内側の水の層
        </text>
      </svg>
      <figcaption>
        構造を簡略化した模式図です。
        <br />
        実際の製品の粒子サイズ・形状を示すものではありません。
      </figcaption>
    </figure>
  );
}
