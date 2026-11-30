import type { Metadata } from "next";
import Link from "@/components/transition-link";
import { BrandLogo } from "@/components/brand-logo";
import { StoryParagraph } from "@/components/story-paragraph";
import { founderContent as content } from "@/lib/founder-content";
import { assetPath } from "@/lib/site-content";
import "./founder.css";

export const metadata: Metadata = {
  title: "開発者の想い｜LIPO PLUS 開発ストーリー",
  description:
    "大切な人と過ごす、何気ない毎日のために。母との別れから生まれた想いと、LIPO PLUSのものづくりについて、CEO・竹田が綴ります。",
};

export default function FounderPage() {
  return (
    <main id="main" className="founder-page">
      <nav className="breadcrumbs section-shell" aria-label="パンくず">
        <Link href="/">HOME</Link>
        <span aria-hidden="true">/</span>
        <Link href="/about/">About</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{content.title}</span>
      </nav>
      <article>
        <header className="founder-cover section-shell">
          <div className="founder-cover-copy">
            <span className="about-kicker">DEVELOPMENT STORY</span>
            <h1>{content.title}</h1>
            <p className="founder-cover-lead">
              {content.headline.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </p>
            <div className="founder-byline">
              <span>LIPO PLUS</span>
              <span>
                {content.authorRole} {content.author}
              </span>
            </div>
          </div>
          <figure className="founder-cover-photo">
            <img
              src={assetPath(content.photo.src)}
              alt={content.photo.alt}
              width={content.photo.width}
              height={content.photo.height}
              fetchPriority="high"
            />
            <figcaption>LIPO PLUS CEO {content.author}</figcaption>
          </figure>
        </header>

        <div className="founder-reading-layout section-shell">
          <aside className="founder-contents">
            <nav aria-label="開発者の想いの目次">
              <p>CONTENTS</p>
              {content.chapters.map((chapter, index) => (
                <a href={`#${chapter.id}`} key={chapter.id}>
                  <span aria-hidden="true">0{index + 1}</span>
                  {chapter.label}
                </a>
              ))}
            </nav>
          </aside>
          <div className="founder-manuscript">
            {content.isDraft && (
              <p className="founder-draft-note">
                <span>仮原稿</span>
                本文はレイアウト確認用です。竹田の原稿に差し替える予定です。
              </p>
            )}
            <div className="founder-introduction">
              {content.introduction.map((paragraph) => (
                <StoryParagraph key={paragraph.text} paragraph={paragraph} />
              ))}
            </div>
            {content.chapters.map((chapter, index) => (
              <section
                key={chapter.id}
                className="founder-chapter"
                id={chapter.id}
                aria-labelledby={`${chapter.id}-title`}
              >
                <span className="founder-chapter-number" aria-hidden="true">
                  0{index + 1}
                </span>
                <h2 id={`${chapter.id}-title`}>
                  {chapter.title.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </h2>
                <div className="founder-prose">
                  {chapter.paragraphs.map((paragraph) => (
                    <StoryParagraph
                      key={paragraph.text}
                      paragraph={paragraph}
                    />
                  ))}
                </div>
                {index === 1 && (
                  <figure className="founder-interlude-photo">
                    <img
                      src={assetPath("/images/lifestyle/sunlit-terrace.png")}
                      alt="木漏れ日が差し込む、緑に囲まれた静かなテラス"
                      width={1536}
                      height={1024}
                      loading="lazy"
                    />
                    <figcaption>
                      これからも、好きなことを楽しめる私で。
                    </figcaption>
                  </figure>
                )}
              </section>
            ))}
            <footer className="founder-signoff">
              <p>続けたくなる、ビタミンC。</p>
              <div className="founder-signoff-logo">
                <BrandLogo color="orange" />
              </div>
              <p className="founder-signature">
                <span>{content.authorRole}</span> {content.author}
              </p>
            </footer>
          </div>
        </div>
      </article>
      <nav className="founder-return section-shell" aria-label="関連ページ">
        <Link href="/about/#founder" className="button button-outline">
          Aboutに戻る
        </Link>
        <Link href="/products/" className="about-reading-link">
          LIPO PLUSの商品を見る
        </Link>
      </nav>
    </main>
  );
}
