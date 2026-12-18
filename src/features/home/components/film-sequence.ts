/**
 * Shared contract for the scroll-linked villa film (the owner's Google Flow clip: illustrative,
 * AI-generated). The player itself is in film-frames.ts.
 */

export type FilmSequence = {
  ready: Promise<void>;
  render: (progress: number) => void;
  resize?: () => void;
  dispose: () => void;
};

/** True when the film stage is taller than wide, i.e. phones held upright. */
export function isPortraitStage(element: HTMLElement): boolean {
  const host = element.parentElement;
  return (host?.clientWidth ?? window.innerWidth) < (host?.clientHeight ?? window.innerHeight);
}
