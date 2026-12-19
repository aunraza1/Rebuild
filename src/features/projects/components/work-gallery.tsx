'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { workFolders } from '../work-photos';
import './work-gallery.css';

/** Real work, filed by the kind of space. Choosing a folder shows its photographs. */
export function WorkGallery() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const folder = workFolders[active];
  const photo = open === null ? null : folder.photos[open];

  const show = (index: number) => {
    setOpen(index);
    dialog.current?.showModal();
  };
  const move = (by: number) =>
    setOpen((index) =>
      index === null ? null : (index + by + folder.photos.length) % folder.photos.length,
    );

  return (
    <>
      <div className="work-folders" role="group" aria-label="Choose a kind of space">
        {workFolders.map((item, index) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={index === active}
            onClick={() => setActive(index)}
          >
            {item.name}
            <span>{item.photos.length}</span>
          </button>
        ))}
      </div>
      <ul className="work-grid" key={folder.id}>
        {folder.photos.map((item, index) => (
          <li key={item.src}>
            <button type="button" className="work-photo" onClick={() => show(index)}>
              <Image
                src={item.src}
                alt={`${folder.alt}, photo ${index + 1}`}
                width={item.width}
                height={item.height}
                sizes="(max-width: 700px) 50vw, (max-width: 1100px) 33vw, 25vw"
              />
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        className="work-viewer"
        aria-label={`${folder.name} photographs`}
        onClose={() => setOpen(null)}
        onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') move(1);
          if (event.key === 'ArrowLeft') move(-1);
        }}
      >
        {photo && open !== null && (
          <figure>
            <Image
              src={photo.src}
              alt={`${folder.alt}, photo ${open + 1}`}
              width={photo.width}
              height={photo.height}
              sizes="100vw"
            />
            <figcaption>
              <button type="button" onClick={() => move(-1)} aria-label="Previous photo">
                ←
              </button>
              {open + 1} / {folder.photos.length}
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
    </>
  );
}
