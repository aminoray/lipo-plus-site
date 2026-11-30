import { ExternalLinkIcon } from "@/components/external-link-icon";
import Link from "@/components/transition-link";
import { PageHeading } from "@/components/page-heading";
import type { SupportSection } from "@/lib/support-content";

export function SupportDocument({
  title,
  label,
  description,
  sections,
  source,
  sourceLabel = "現在の公式ショップの原文を見る",
  notice,
}: {
  title: string;
  label: string;
  description: string;
  sections: SupportSection[];
  source: string;
  sourceLabel?: string;
  notice: string;
}) {
  return (
    <main id="main" className="inner-page support-page section-shell">
      <PageHeading label={label} title={title} description={description} />
      <div className="support-layout">
        <aside className="support-sidebar">
          <nav aria-label="このページの目次">
            <p>このページの内容</p>
            <ul>
              {sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>{section.title}</a>
                </li>
              ))}
            </ul>
          </nav>
          <Link href="/guide/" className="text-link">
            ご利用ガイド一覧へ
          </Link>
        </aside>
        <div className="support-body">
          <div className="support-notice">
            <span>デザインプレビュー</span>
            <p>{notice}</p>
          </div>
          {sections.map((section) => (
            <section
              className="support-section"
              id={section.id}
              key={section.id}
            >
              <h2>{section.title}</h2>
              {section.paragraphs?.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {section.items && (
                <ul>
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {section.rows && (
                <dl className="support-table">
                  {section.rows.map((row) => (
                    <div key={row.label}>
                      <dt>{row.label}</dt>
                      <dd>{row.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </section>
          ))}
          <div className="support-source">
            <a href={source} target="_blank" rel="noopener noreferrer">
              {sourceLabel} <ExternalLinkIcon />
              <span className="sr-only">（新しいタブで開きます）</span>
            </a>
            <p>公式情報確認日：2026.11.29</p>
          </div>
          <Link href="/faq/" className="text-link">
            よくある質問もご覧ください →
          </Link>
        </div>
      </div>
    </main>
  );
}
