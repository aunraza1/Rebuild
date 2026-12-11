import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { PageHero } from '@/components/shared/page-hero';
import { getProject, projects } from '@/features/projects/projects';

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<'/projects/[slug]'>): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return { robots: { index: false } };
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    // Sample entries illustrate a typical scope; keep them out of search results.
    robots: project.sample ? { index: false, follow: true } : undefined,
  };
}

async function ProjectContent({ params }: { params: PageProps<'/projects/[slug]'>['params'] }) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const others = projects.filter((item) => item.slug !== project.slug).slice(0, 3);

  return (
    <>
      <PageHero
        image={project.cover}
        crumbs={[{ href: '/projects', label: 'Projects' }, { label: project.title }]}
        eyebrow={`${project.service} · ${project.location}`}
        title={project.title}
        lead={project.summary}
      >
        <Link className="button button--primary" href={project.serviceHref}>
          About {project.service} →
        </Link>
        <Link className="text-link" href="/book-consultation">
          Discuss a similar project
        </Link>
      </PageHero>

      {project.sample && (
        <p className="sample-note">
          <span className="sample-badge">Sample project</span>
          This page shows a typical scope with illustrative imagery. It is not a record of completed
          client work.
        </p>
      )}

      <section className="band" aria-labelledby="overview-title">
        <div className="detail-grid">
          <div>
            <p className="eyebrow">Overview</p>
            <h2 id="overview-title">The project.</h2>
            <p className="lead">{project.overview}</p>
          </div>
          <dl className="detail-facts">
            <div>
              <dt>Service</dt>
              <dd>
                <Link href={project.serviceHref}>{project.service}</Link>
              </dd>
            </div>
            <div>
              <dt>Property</dt>
              <dd>{project.propertyType}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{project.location}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="band band--tint" aria-labelledby="scope-title">
        <div className="split-head">
          <p className="eyebrow">Scope</p>
          <h2 id="scope-title">What the work covers.</h2>
        </div>
        <ul className="scope-grid">
          {project.scope.map((item, index) => (
            <li key={item}>
              <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="band" aria-labelledby="approach-title">
        <div className="split-head">
          <p className="eyebrow">Approach</p>
          <h2 id="approach-title">How it comes together.</h2>
        </div>
        <ol className="process-line">
          {project.approach.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="band band--tint" aria-labelledby="gallery-title">
        <div className="split-head">
          <p className="eyebrow">Gallery</p>
          <h2 id="gallery-title">Imagery.</h2>
        </div>
        <div className="detail-gallery">
          {project.images.map((image) => (
            <figure key={image.src}>
              <Image src={image.src} alt={image.alt} fill sizes="(max-width: 700px) 100vw, 50vw" />
            </figure>
          ))}
        </div>
      </section>

      {others.length > 0 && (
        <section className="band" aria-labelledby="more-title">
          <div className="split-head">
            <p className="eyebrow">More work</p>
            <h2 id="more-title">Other projects.</h2>
          </div>
          <ul className="related">
            {others.map((item) => (
              <li key={item.slug}>
                <Link href={`/projects/${item.slug}`}>
                  <span>{item.service}</span>
                  <strong>{item.title}</strong>
                  <small>{item.summary}</small>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}

export default function ProjectPage({ params }: PageProps<'/projects/[slug]'>) {
  return (
    <main id="main">
      <Suspense fallback={<p className="loading band">Loading project…</p>}>
        <ProjectContent params={params} />
      </Suspense>
    </main>
  );
}
