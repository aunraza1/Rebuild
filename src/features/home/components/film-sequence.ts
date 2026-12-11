/**
 * Scroll-linked villa film: the owner's Google Flow clip (illustrative, AI-generated) sliced into
 * WebP frames under /public/film. Progress 0–1 maps to a fractional frame; the playhead eases
 * toward it and neighbouring frames are blended, so scrubbing reads as continuous motion.
 *
 * Performance: every other source frame is used and each is converted once into an ImageBitmap
 * at full source resolution (phones keep only the visible centre strip). Bitmaps stay decoded, so drawing is a cheap blit; HTMLImageElements
 * can be evicted from Chrome's decode cache and re-decoded synchronously mid-scroll, which is what
 * made scrubbing stutter. Memory is about 350 MB on desktop and far less on phones.
 */

export const FILM_FRAME_COUNT = 192;
const FRAME_PATH = '/film';
/** Use every Nth source frame; blending between them keeps motion smooth. */
const FRAME_STEP = 2;
const FRAMES = Math.ceil(FILM_FRAME_COUNT / FRAME_STEP);
/** Frames that must be ready before the canvas replaces the poster. */
const READY_FRAMES = 8;
const LOAD_CONCURRENCY = 6;
/** Source frames are 1280px wide: never resample above that, never below what the screen shows. */
const SOURCE_WIDTH = 1280;
/** Extra width kept around the visible strip on portrait screens. */
const PORTRAIT_CROP_SLACK = 1.2;
/** Canvas backing density cap; 2 keeps retina screens sharp without 3× phone canvases. */
const MAX_RATIO = 2;
/** Crop overflow mostly from the bottom (street) so rooflines are never cut. */
const VERTICAL_ANCHOR = 0.2;
/** Fraction of the remaining distance covered per animation frame. */
const EASE = 0.2;

export type FilmSequence = {
  ready: Promise<void>;
  resize: (width: number, height: number) => void;
  render: (progress: number) => void;
  dispose: () => void;
};

const frameUrl = (slot: number) =>
  `${FRAME_PATH}/${String(Math.min(slot * FRAME_STEP, FILM_FRAME_COUNT - 1)).padStart(4, '0')}.webp`;

export function createFilmSequence(canvas: HTMLCanvasElement): FilmSequence {
  const maybeContext = canvas.getContext('2d', { alpha: false });
  if (!maybeContext) throw new Error('Canvas 2D context unavailable');
  const context: CanvasRenderingContext2D = maybeContext;

  const ratio = Math.min(window.devicePixelRatio || 1, MAX_RATIO);
  const viewWidth = canvas.parentElement?.clientWidth ?? window.innerWidth;
  const viewHeight = canvas.parentElement?.clientHeight ?? window.innerHeight;
  const viewAspect = viewWidth / Math.max(1, viewHeight);
  const bitmapWidth = Math.min(SOURCE_WIDTH, Math.round(viewWidth * ratio));

  const frames: (ImageBitmap | undefined)[] = new Array(FRAMES);
  let disposed = false;
  let target = 0;
  let playhead = 0;
  let raf = 0;
  let loadedCount = 0;
  let settled = 0;
  let resolveReady: () => void = () => undefined;
  let rejectReady: (reason: unknown) => void = () => undefined;
  const ready = new Promise<void>((resolve, reject) => {
    resolveReady = resolve;
    rejectReady = reject;
  });

  // Coarse-to-fine order: every 8th slot first, then fill in, so any position has a nearby frame.
  const order: number[] = [];
  const queued = new Set<number>();
  for (let step = 8; step >= 1; step = Math.floor(step / 2)) {
    for (let slot = 0; slot < FRAMES; slot += step) {
      if (!queued.has(slot)) {
        queued.add(slot);
        order.push(slot);
      }
    }
  }
  let cursor = 0;

  async function toBitmap(url: string): Promise<ImageBitmap> {
    const image = new Image();
    image.src = url;
    await image.decode();
    const { naturalWidth, naturalHeight } = image;
    // Portrait screens (phones) cover-crop the landscape frame by height. Downscaling by width
    // there and upscaling again made the film blurry, so keep source resolution and store only
    // the visible centre strip (plus slack for toolbar resizes), which also keeps memory low.
    if (viewAspect < naturalWidth / naturalHeight) {
      const cropWidth = Math.min(
        naturalWidth,
        Math.round(naturalHeight * viewAspect * PORTRAIT_CROP_SLACK),
      );
      return createImageBitmap(image, (naturalWidth - cropWidth) / 2, 0, cropWidth, naturalHeight);
    }
    const height = Math.round((bitmapWidth / naturalWidth) * naturalHeight);
    return createImageBitmap(image, {
      resizeWidth: bitmapWidth,
      resizeHeight: height,
      resizeQuality: 'high',
    });
  }

  function loadNext(): void {
    if (disposed || cursor >= order.length) return;
    const slot = order[cursor++];
    toBitmap(frameUrl(slot))
      .then((bitmap) => {
        if (disposed) {
          bitmap.close();
          return;
        }
        frames[slot] = bitmap;
        loadedCount += 1;
        if (loadedCount === READY_FRAMES) resolveReady();
        if (Math.abs(slot - playhead) < 2) schedule();
      })
      .catch(() => {
        console.warn(`Film frame failed to load: ${frameUrl(slot)}`);
      })
      .finally(() => {
        settled += 1;
        // Everything has been tried: show whatever loaded rather than staying on the poster.
        if (settled === FRAMES) {
          if (loadedCount > 0) resolveReady();
          else rejectReady(new Error('No film frames could be loaded'));
        }
        loadNext();
      });
  }

  function nearestLoaded(slot: number): ImageBitmap | undefined {
    for (let offset = 0; offset < FRAMES; offset += 1) {
      const before = frames[slot - offset];
      if (before) return before;
      const after = frames[slot + offset];
      if (after) return after;
    }
    return undefined;
  }

  function paint(bitmap: ImageBitmap, alpha: number): void {
    const { width, height } = canvas;
    const scale = Math.max(width / bitmap.width, height / bitmap.height);
    const drawWidth = bitmap.width * scale;
    const drawHeight = bitmap.height * scale;
    context.globalAlpha = alpha;
    context.drawImage(
      bitmap,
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
    const second = frames[Math.min(base + 1, FRAMES - 1)];
    if (second && second !== first && blend > 0.04) paint(second, blend);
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
      canvas.width = Math.max(1, Math.round(width * ratio));
      canvas.height = Math.max(1, Math.round(height * ratio));
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = 'high';
      schedule();
    },
    render(progress) {
      target = Math.min(1, Math.max(0, progress)) * (FRAMES - 1);
      schedule();
    },
    dispose() {
      disposed = true;
      if (raf) cancelAnimationFrame(raf);
      frames.forEach((bitmap) => bitmap?.close());
      frames.fill(undefined);
    },
  };
}
