import Link from 'next/link';

export function PageIntro({
  title,
  description,
  parent,
}: {
  title: string;
  description: string;
  parent?: { href: string; label: string };
}) {
  return (
    <section className="page-intro section">
      <nav aria-label="Breadcrumb" className="breadcrumbs">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        {parent && (
          <>
            <Link href={parent.href}>{parent.label}</Link>
            <span aria-hidden="true">/</span>
          </>
        )}
        <span aria-current="page">{title}</span>
      </nav>
      <div className="eyebrow">Bahria Town Karachi</div>
      <h1>{title}</h1>
      <p>{description}</p>
    </section>
  );
}
