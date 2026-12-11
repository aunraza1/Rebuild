import Image from 'next/image';
import type { Photo } from '@/config/photos';

type Props = {
  photo: Photo;
  sizes: string;
  priority?: boolean;
  className?: string;
};

/** Illustrative photograph with its Unsplash credit. */
export function PhotoFigure({ photo, sizes, priority = false, className }: Props) {
  return (
    <figure className={className ? `photo-figure ${className}` : 'photo-figure'}>
      <Image src={photo.src} alt={photo.alt} fill priority={priority} sizes={sizes} />
      <figcaption>Illustrative · Photo: {photo.credit} / Unsplash</figcaption>
    </figure>
  );
}
