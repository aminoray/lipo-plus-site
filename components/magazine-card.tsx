import Link from "@/components/transition-link";
import { CLabLogo } from "@/components/c-lab-logo";
import { assetPath } from "@/lib/site-content";
import { formatEditorialDate, type MagazineArticle } from "@/lib/magazine";

export function MagazineVisual({
  article,
  priority = false,
}: {
  article: MagazineArticle;
  priority?: boolean;
}) {
  return (
    <div
      className={`magazine-visual${article.image ? "" : " magazine-visual-type"}`}
    >
      {article.image ? (
        <img
          src={assetPath(article.image)}
          alt={article.imageAlt ?? ""}
          width="1536"
          height="1024"
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
        />
      ) : (
        <div aria-hidden="true">
          <span className="cover-imprint">
            <CLabLogo compact />
          </span>
          <span className="cover-phrase">{article.coverText}</span>
          <span className="cover-caption">暮らしに、ビタミンCの豆知識。</span>
        </div>
      )}
    </div>
  );
}

export function MagazineCard({ article }: { article: MagazineArticle }) {
  return (
    <article className="magazine-card">
      <Link href={`/c-lab/${article.slug}/`}>
        <MagazineVisual article={article} />
        <div className="editorial-meta">
          <span>{article.category}</span>
          <time dateTime={article.date}>
            {formatEditorialDate(article.date)}
          </time>
        </div>
        <h3>{article.title}</h3>
        <p>{article.description}</p>
      </Link>
    </article>
  );
}
