import Link from "next/link";

export function PageHeading({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <>
      <nav className="breadcrumbs" aria-label="パンくず">
        <Link href="/">HOME</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{title}</span>
      </nav>
      <div className="inner-page-heading">
        <span className="eyebrow">{label}</span>
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
    </>
  );
}
