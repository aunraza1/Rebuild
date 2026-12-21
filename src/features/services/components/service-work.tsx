import Image from 'next/image';
import Link from 'next/link';
import { workFolders } from '@/features/projects/work-photos';
import './service-work.css';

/** Kinds of space from our photographed work that suit the renovation and interiors service. */
const SPACES = ['living', 'kitchen', 'bedroom', 'walls'];

/** A strip of our real work that routes the visitor into the matching filter on /projects. */
export function ServiceWork() {
  const folders = SPACES.flatMap((id) => workFolders.filter((folder) => folder.id === id));

  return (
    <section className="band swork-band" aria-labelledby="swork-title">
      <header className="swork-head">
        <p className="eyebrow">Seen on site</p>
        <h2 id="swork-title">
          Our work, <span className="accent">not just our words.</span>
        </h2>
        <Link className="swork-all" href="/projects">
          Browse every project
        </Link>
      </header>
      <ul className="swork-grid">
        {folders.map((folder) => (
          <li key={folder.id}>
            <Link href={`/projects?space=${folder.id}`} className="swork-tile">
              <Image
                src={folder.photos[0].src}
                alt=""
                fill
                sizes="(max-width: 900px) 50vw, 25vw"
                className="swork-photo"
              />
              <span className="swork-label">
                <strong>{folder.name}</strong>
                <span>{folder.photos.length} photographs →</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
