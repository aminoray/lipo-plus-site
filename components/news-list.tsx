import Link from "@/components/transition-link";
import { newsItems } from "@/lib/news";
import { formatEditorialDate } from "@/lib/magazine";

export function NewsList({ limit }: { limit?: number }) {
  return (
    <ul className="news-list">
      {newsItems.slice(0, limit ?? newsItems.length).map((item) => (
        <li key={item.slug}>
          <Link href={`/news/${item.slug}/`}>
            <time dateTime={item.date}>{formatEditorialDate(item.date)}</time>
            <span className="news-category">{item.category}</span>
            <span className="news-title">{item.title}</span>
            <span className="news-read">読む</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
