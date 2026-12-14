import { createFrameFilm, LANDSCAPE_PREVIEW, PORTRAIT_FRAMES } from './film-frames';
import { createFilmSequence, isPortraitStage, type FilmSequence } from './film-sequence';

type HeroFilmOptions = {
  video: HTMLVideoElement;
  canvas: HTMLCanvasElement;
  /** 0–1 download progress of whatever the film is still waiting on for full quality. */
  onProgress: (fraction: number) => void;
  /** Desktop only: called once the sharp video has taken over from the preview frames. */
  onSharpVideo: () => void;
};

/**
 * Chooses the hero film player so scrolling moves the film within a second or two on any
 * connection. Phones use the frame player throughout. Desktop scrubs a light preview frame set
 * straight away and hands over to the sharp, all-keyframe video once that has downloaded.
 */
export function createHeroFilm({
  video,
  canvas,
  onProgress,
  onSharpVideo,
}: HeroFilmOptions): FilmSequence {
  if (isPortraitStage(video)) return createFrameFilm(canvas, PORTRAIT_FRAMES, onProgress);

  const preview = createFrameFilm(canvas, LANDSCAPE_PREVIEW);
  const sharp = createFilmSequence(video, onProgress);
  let progress = 0;
  let previewActive = true;

  void sharp.ready
    .then(() => {
      if (!previewActive) return;
      sharp.render(progress);
      previewActive = false;
      onProgress(1);
      onSharpVideo();
      preview.dispose();
    })
    .catch(() => {
      // Keep scrubbing the preview frames if the video cannot be used.
      onProgress(1);
    });

  return {
    // Usable as soon as either player can show a frame.
    ready: Promise.any([preview.ready, sharp.ready]),
    resize: () => preview.resize?.(),
    render(next) {
      progress = next;
      if (previewActive) preview.render(next);
      sharp.render(next);
    },
    dispose() {
      previewActive = false;
      preview.dispose();
      sharp.dispose();
    },
  };
}
