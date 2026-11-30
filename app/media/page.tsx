import { ExternalLinkIcon } from "@/components/external-link-icon";
import type { Metadata } from "next";
import Link from "@/components/transition-link";
import { PageHeading } from "@/components/page-heading";
import { mediaEntries } from "@/lib/support-content";
export const metadata: Metadata = {
  title: "メディア掲載",
  description: "雑誌・Webメディアで紹介されたLIPO PLUSの掲載情報。",
};
export default function MediaPage() {
  return (
    <main id="main" className="inner-page media-page section-shell">
      <PageHeading
        label="IN THE PRESS"
        title="メディア掲載"
        description="LIPO PLUSを、ご紹介いただきました。"
      />
      <div className="media-list">
        {mediaEntries.map((entry) => (
          <article className="media-entry" key={entry.url}>
            <div className="media-name">
              <span>{entry.category}</span>
              <h2>{entry.name}</h2>
            </div>
            <div className="media-copy">
              <time dateTime={entry.date}>
                公式発表：{entry.date.replaceAll("-", ".")}
              </time>
              <h3>{entry.title}</h3>
              <p>{entry.description}</p>
              <div className="media-links">
                <a
                  className="text-link"
                  href={entry.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  公式の掲載情報を見る <ExternalLinkIcon />
                </a>
                {entry.publication && (
                  <a
                    className="text-link"
                    href={entry.publication}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    掲載記事を見る <ExternalLinkIcon />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
      <aside className="support-callout">
        <div>
          <h2>取材・掲載について</h2>
          <p>メディアの皆さまからのお問い合わせはこちらへ。</p>
        </div>
        <Link href="/contact/" className="button button-outline">
          お問い合わせ
        </Link>
      </aside>
    </main>
  );
}
