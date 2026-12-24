'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import '@/features/projects/components/work-gallery.css';
import { workFolders } from '@/features/projects/work-photos';
import './work-reel.css';

const ALL = 'all';

type Tile = { key: string; src: string; alt: string; label: string; onSelect: () => void };

/**
 * Habitt-style slider. Without filters each tile is a kind of space that opens its viewer. With
 * filters, "All" shows one tile per space and choosing a space turns the slider into its photos.
 */
export function WorkReel({
  withFilters = false,
  initialFilter = ALL,
}: {
  withFilters?: boolean;
  initialFilter?: string;
}) {
  const [filter, setFilter] = useState(initialFilter);
  const [viewing, setViewing] = useState<{ folder: number; photo: number } | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(0);

  const measure = useCallback(() => {
    const node = track.current;
    if (!node) return;
    setPages(Math.max(1, Math.ceil(node.scrollWidth / node.clientWidth - 0.05)));
    setPage(Math.round(node.scrollLeft / node.clientWidth));
  }, []);
  useEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure, filter]);
  const goTo = (index: number) =>
    track.current?.scrollTo({ left: index * track.current.clientWidth, behavior: 'smooth' });
  const step = (by: number) => goTo(Math.min(pages - 1, Math.max(0, page + by)));

  const open = (folder: number, photo = 0) => {
    setViewing({ folder, photo });
    dialog.current?.showModal();
  };
  const move = (by: number) =>
    setViewing((current) => {
      if (!current) return current;
      const total = workFolders[current.folder].photos.length;
      return { ...current, photo: (current.photo + by + total) % total };
    });

  const folderIndex = workFolders.findIndex((folder) => folder.id === filter);
  const tiles: Tile[] =
    folderIndex >= 0
      ? workFolders[folderIndex].photos.map((photo, index) => ({
          key: photo.src,
          src: photo.src,
          alt: `${workFolders[folderIndex].alt}, photo ${index + 1}`,
          label: `${workFolders[folderIndex].name} · ${index + 1}`,
          onSelect: () => open(folderIndex, index),
        }))
      : workFolders.map((folder, index) => ({
          key: folder.id,
          src: folder.photos[0].src,
          alt: `${folder.alt}, cover photo`,
          label: folder.name,
          onSelect: () => (withFilters ? setFilter(folder.id) : open(index)),
        }));

  const viewed = viewing ? workFolders[viewing.folder] : null;
  const viewedPhoto = viewed && viewing ? viewed.photos[viewing.photo] : null;

  return (
    <div className="reel" data-filters={withFilters || undefined}>
      {withFilters && (
        <div className="reel-filters" role="group" aria-label="Filter by kind of space">
          <button type="button" aria-pressed={filter === ALL} onClick={() => setFilter(ALL)}>
            All
            <span>{workFolders.reduce((sum, folder) => sum + folder.photos.length, 0)}</span>
          </button>
          {workFolders.map((folder) => (
            <button
              key={folder.id}
              type="button"
              aria-pressed={filter === folder.id}
              onClick={() => setFilter(folder.id)}
            >
              {folder.name}
              <span>{folder.photos.length}</span>
            </button>
          ))}
        </div>
      )}
      <div className="reel-stage">
        <ul className="reel-tiles" ref={track} onScroll={measure} key={filter}>
          {tiles.map((tile) => (
            <li key={tile.key}>
              <button type="button" onClick={tile.onSelect}>
                <span className="reel-frame">
                  <Image src={tile.src} alt={tile.alt} fill sizes="(max-width: 700px) 72vw, 34vw" />
                </span>
                <span className="reel-label">{tile.label}</span>
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="reel-arrow reel-arrow--prev"
          onClick={() => step(-1)}
          disabled={page === 0}
        >
          <span className="sr-only">Previous photographs</span>
          <span aria-hidden="true">←</span>
        </button>
        <button
          type="button"
          className="reel-arrow reel-arrow--next"
          onClick={() => step(1)}
          disabled={page >= pages - 1}
        >
          <span className="sr-only">Next photographs</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
      <div className="reel-dots" role="group" aria-label="Slider pages">
        {Array.from({ length: pages }, (_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Show slide ${index + 1} of ${pages}`}
            aria-current={index === page || undefined}
            onClick={() => goTo(index)}
          />
        ))}
      </div>

      <dialog
        ref={dialog}
        className="work-viewer"
        aria-label={viewed ? `${viewed.name} photographs` : 'Work photographs'}
        onClose={() => setViewing(null)}
        onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') move(1);
          if (event.key === 'ArrowLeft') move(-1);
        }}
      >
        {viewed && viewing && viewedPhoto && (
          <figure>
            <Image
              src={viewedPhoto.src}
              alt={`${viewed.alt}, photo ${viewing.photo + 1}`}
              width={viewedPhoto.width}
              height={viewedPhoto.height}
              sizes="100vw"
            />
            <figcaption>
              <button type="button" onClick={() => move(-1)} aria-label="Previous photo">
                ←
              </button>
              {viewed.name} · {viewing.photo + 1} / {viewed.photos.length}
              <button type="button" onClick={() => move(1)} aria-label="Next photo">
                →
              </button>
              <button type="button" onClick={() => dialog.current?.close()}>
                Close
              </button>
            </figcaption>
          </figure>
        )}
      </dialog>
    </div>
  );
}
