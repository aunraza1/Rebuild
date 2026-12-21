import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHero } from '@/components/shared/page-hero';
import { photos } from '@/config/photos';
import { WorkGallery } from '@/features/projects/components/work-gallery';
import { projects } from '@/features/projects/projects';

export const metadata: Metadata = {
  title: 'Projects & Portfolio',
  description:
    'Inspection, renovation, construction, property and facility management projects by Rebuild Design & Realty in Bahria Town Karachi.',
  alternates: { canonical: '/projects' },
};

export default function ProjectsPage() {
  return (
    <main id="main">
      <PageHero
        image={photos.constructionSiteWorkers}
        title="Projects & portfolio."
        lead="The kind of work we take on across every service. Entries marked “Sample project” show a typical scope and use illustrative imagery; client projects are published with their approval."
      />
      <section className="band" aria-labelledby="work-title">
        <div className="split-head">
          <p className="eyebrow">Our work</p>
          <h2 id="work-title">
            Spaces we have <span className="accent">worked on.</span>
          </h2>
        </div>
        <WorkGallery />
      </section>
      <section className="band" aria-label="Projects">
        {projects.length === 0 ? (
          <div className="empty-state">
            <h2>
              Project case studies are <span className="accent">being prepared.</span>
            </h2>
            <p>
              We only publish real, approved client work. Meanwhile, see how each service works, or
              ask us about relevant examples during a consultation.
            </p>
            <div className="actions">
              <Link className="button button--primary" href="/services">
                Explore services →
              </Link>
            </div>
          </div>
        ) : (
          <ul className="listing-cards">
            {projects.map((project) => (
              <li key={project.slug}>
                <Link href={`/projects/${project.slug}`}>
                  <span className="listing-media" aria-hidden="true">
                    <Image
                      src={project.cover.src}
                      alt=""
                      fill
                      sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                    />
                    {project.sample && <span className="sample-badge">Sample project</span>}
                  </span>
                  <span className="listing-body">
                    <span className="listing-meta">
                      {project.service} · {project.propertyType}
                    </span>
                    <strong>{project.title}</strong>
                    <span className="listing-summary">{project.summary}</span>
                    <span className="listing-more">
                      View project <span aria-hidden="true">→</span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
