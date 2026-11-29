import Link from "@/components/transition-link";
import { magazineArticles } from "@/lib/magazine";
import { MagazineCard } from "@/components/magazine-card";
import { NewsList } from "@/components/news-list";
import { CLabLogo } from "@/components/c-lab-logo";

export function EditorialPreview() {
  return (
    <>
      <section
        className="home-magazine section-shell"
        aria-labelledby="home-magazine-title"
      >
        <div className="editorial-section-heading">
          <div>
            <h2 id="home-magazine-title" className="clab-wordmark">
              <CLabLogo />
            </h2>
            <p>ビタミンCを、もっと身近に。</p>
          </div>
          <Link className="text-link" href="/c-lab/">
            マガジンを読む
          </Link>
        </div>
        <div className="magazine-grid">
          {magazineArticles.map((article) => (
            <MagazineCard key={article.slug} article={article} />
          ))}
        </div>
      </section>
      <section
        className="home-news section-shell"
        aria-labelledby="home-news-title"
      >
        <div className="editorial-section-heading">
          <div>
            <span className="eyebrow">NEWS</span>
            <h2 id="home-news-title">最新のお知らせ</h2>
          </div>
          <Link className="text-link" href="/news/">
            お知らせ一覧
          </Link>
        </div>
        <NewsList limit={3} />
      </section>
    </>
  );
}
