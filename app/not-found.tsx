import Link from "@/components/transition-link";

export default function NotFound() {
  return (
    <main id="main" className="not-found section-shell">
      <span className="eyebrow">PAGE NOT FOUND</span>
      <h1>ページが見つかりませんでした。</h1>
      <p>トップページから、もう一度ご覧ください。</p>
      <Link className="button button-solid" href="/">
        トップページへ
      </Link>
    </main>
  );
}
