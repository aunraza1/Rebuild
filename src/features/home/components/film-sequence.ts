/**
 * Scroll-linked villa film: the owner's Google Flow clips (illustrative, AI-generated) sliced into
 * WebP frames under /public/film. Progress 0–1 maps to a fractional frame; the playhead eases
 * toward it and neighbouring frames are blended, so scrubbing reads as continuous motion.
 * Frames are decoded before use and loaded coarse-to-fine, so any scroll position has a frame.
 */

export const FILM_FRAME_COUNT = 192;
const FRAME_PATH = '/film';
/** Frames that must be decoded before the canvas replaces the poster. */
const READY_FRAMES = 16;
const LOAD_CONCURRENCY = 6;
/** Crop overflow mostly from the bottom (street) so rooflines are never cut. */
const VERTICAL_ANCHOR = 0.2;
/** Fraction of the remaining distance covered per animation frame. */
const EASE = 0.18;

export type FilmSequence = {
  ready: Promise<void>;
  resize: (width: number, height: number) => void;
  render: (progress: number) => void;
  dispose: () => void;
};

const frameUrl = (index: number) => `${FRAME_PATH}/${String(index).padStart(4, '0')}.webp`;

export function createFilmSequence(canvas: HTMLCanvasElement): FilmSequence {
  const maybeContext = canvas.getContext('2d', { alpha: false });
  if (!maybeContext) throw new Error('Canvas 2D context unavailable');
  const context: CanvasRenderingContext2D = maybeContext;

  const frames: (HTMLImageElement | undefined)[] = new Array(FILM_FRAME_COUNT);
  let disposed = false;
  let target = 0;
  let playhead = 0;
  let raf = 0;
  let loadedCount = 0;
  let resolveReady: () => void = () => undefined;
  let rejectReady: (reason: unknown) => void = () => undefined;
  const ready = new Promise<void>((resolve, reject) => {
    resolveReady = resolve;
    rejectReady = reject;
  });

  // Coarse-to-fine order: every 16th frame first, then fill in.
  const order: number[] = [];
  const queued = new Set<number>();
  for (let step = 16; step >= 1; step = Math.floor(step / 2)) {
    for (let index = 0; index < FILM_FRAME_COUNT; index += step) {
      if (!queued.has(index)) {
        queued.add(index);
        order.push(index);
      }
    }
  }
  let cursor = 0;

  function loadNext(): void {
    if (disposed || cursor >= order.length) return;
    const index = order[cursor++];
    const image = new Image();
    image.src = frameUrl(index);
    image
      .decode()
      .then(() => {
        if (disposed) return;
        frames[index] = image;
        loadedCount += 1;
        if (loadedCount === READY_FRAMES) resolveReady();
        if (Math.abs(index - playhead) < 2) schedule();
      })
      .catch(() => {
        if (index === 0) rejectReady(new Error(`Film frame failed: ${frameUrl(index)}`));
      })
      .finally(loadNext);
  }

  function nearestLoaded(index: number): HTMLImageElement | undefined {
    for (let offset = 0; offset < FILM_FRAME_COUNT; offset += 1) {
      const before = frames[index - offset];
      if (before) return before;
      const after = frames[index + offset];
      if (after) return after;
    }
    return undefined;
  }

  function paint(image: HTMLImageElement, alpha: number): void {
    const { width, height } = canvas;
    const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
    const drawWidth = image.naturalWidth * scale;
    const drawHeight = image.naturalHeight * scale;
    context.globalAlpha = alpha;
    context.drawImage(
      image,
      (width - drawWidth) / 2,
      (height - drawHeight) * VERTICAL_ANCHOR,
      drawWidth,
      drawHeight,
    );
  }

  function draw(): void {
    const base = Math.floor(playhead);
    const blend = playhead - base;
    const first = nearestLoaded(base);
    if (!first) return;
    paint(first, 1);
    const second = frames[Math.min(base + 1, FILM_FRAME_COUNT - 1)];
    if (second && second !== first && blend > 0.02) paint(second, blend);
    context.globalAlpha = 1;
  }

  function tick(): void {
    raf = 0;
    if (disposed) return;
    const distance = target - playhead;
    playhead = Math.abs(distance) < 0.01 ? target : playhead + distance * EASE;
    draw();
    if (playhead !== target) schedule();
  }

  function schedule(): void {
    if (!raf && !disposed) raf = requestAnimationFrame(tick);
  }

  for (let worker = 0; worker < LOAD_CONCURRENCY; worker += 1) loadNext();

  return {
    ready,
    resize(width, height) {
      // Frames are 1600px wide; a higher backing ratio adds cost without detail.
      const ratio = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = Math.max(1, Math.round(width * ratio));
      canvas.height = Math.max(1, Math.round(height * ratio));
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = 'high';
      schedule();
    },
    render(progress) {
      target = Math.min(1, Math.max(0, progress)) * (FILM_FRAME_COUNT - 1);
      schedule();
    },
    dispose() {
      disposed = true;
      if (raf) cancelAnimationFrame(raf);
      frames.fill(undefined);
    },
  };
}
