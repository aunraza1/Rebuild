import type { FilmSequence } from './film-sequence';

/**
 * Frame film player. Phones use it throughout (192 JPEG frames, an 800×1440 centre crop of the
 * 1440p source); desktop uses only its light preview set while the sharp video downloads.
 *
 * Phone video decoders seek slowly, so scrubbing a <video> stutters on Android. Instead every
 * compressed frame is kept as a Blob and only a window around the playhead is decoded into
 * ImageBitmaps (off the main thread), ahead of the scroll direction. Drawing is a plain blit of
 * the exact frame: no easing, no cross-fade.
 *
 * Loading is progressive so the film responds to scroll almost immediately: a light preview set
 * (96 frames at 320×576, ~1.3 MB) arrives first, then full frames (~11 MB) stream in nearest the
 * playhead first, and each preview frame on screen is swapped for its sharp version on arrival.
 */

const FRAME_COUNT = 192;
const PREVIEW_STEP = 2;
const numbered = (folder: string) => (index: number) =>
  `/film/${folder}/${String(index).padStart(3, '0')}.jpg`;

/** Frame sets: `full` is optional; desktop uses only the preview until its video is ready. */
export type FrameSet = {
  preview: (slot: number) => string;
  full?: (index: number) => string;
};
/** Phones: 320×576 preview, then 800×1440 sharp frames. */
export const PORTRAIT_FRAMES: FrameSet = { preview: numbered('p'), full: numbered('m') };
/** Desktop: 640×360 preview that scrubs while the sharp video downloads. */
export const LANDSCAPE_PREVIEW: FrameSet = { preview: numbered('pl') };
const FETCH_CONCURRENCY = 6;
const DECODE_CONCURRENCY = 3;
/** Frames decoded ahead of / behind the playhead (ahead follows scroll direction). */
const AHEAD = 18;
const BEHIND = 6;
/** Bitmaps further than this from the playhead are released. */
const KEEP = 24;
const MAX_RATIO = 2;
const VERTICAL_ANCHOR = 0.2;
const PREVIEW_SLOTS = Math.ceil(FRAME_COUNT / PREVIEW_STEP);

/** Coarse-to-fine order so any scroll position soon has a nearby preview frame. */
const PREVIEW_ORDER: readonly number[] = (() => {
  const order: number[] = [];
  const seen = new Set<number>();
  for (let step = 16; step >= 1; step = Math.floor(step / 2)) {
    for (let slot = 0; slot < PREVIEW_SLOTS; slot += step) {
      if (!seen.has(slot)) {
        seen.add(slot);
        order.push(slot);
      }
    }
  }
  return order;
})();

type Decoded = { bitmap: ImageBitmap; sharp: boolean };

/** Called with 0–1 as the preview set arrives, so the page can show loading feedback. */
export type FilmProgress = (fraction: number) => void;

export function createFrameFilm(
  canvas: HTMLCanvasElement,
  frames: FrameSet,
  onProgress?: FilmProgress,
): FilmSequence {
  const { preview: previewPath, full: fullPath } = frames;
  const maybeContext = canvas.getContext('2d', { alpha: false });
  if (!maybeContext) throw new Error('Canvas 2D context unavailable');
  const context: CanvasRenderingContext2D = maybeContext;
  const ratio = Math.min(window.devicePixelRatio || 1, MAX_RATIO);
  const controller = new AbortController();

  const full: (Blob | undefined)[] = new Array(FRAME_COUNT);
  const preview: (Blob | undefined)[] = new Array(PREVIEW_SLOTS);
  const decoded = new Map<number, Decoded>();
  const decoding = new Set<number>();
  const requestedFull = new Set<number>();
  let previewCursor = 0;
  let previewLoaded = 0;
  let disposed = false;
  let target = 0;
  let drawn = -1;
  let drawnSharp = false;
  let direction = 1;
  let raf = 0;
  let resolveReady: () => void = () => undefined;
  let rejectReady: (reason: unknown) => void = () => undefined;
  const ready = new Promise<void>((resolve, reject) => {
    resolveReady = resolve;
    rejectReady = reject;
  });

  function resize(): void {
    const host = canvas.parentElement;
    const width = host?.clientWidth ?? window.innerWidth;
    const height = host?.clientHeight ?? window.innerHeight;
    canvas.width = Math.max(1, Math.round(width * ratio));
    canvas.height = Math.max(1, Math.round(height * ratio));
    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = 'high';
    drawn = -1;
    schedule();
  }

  /** Best compressed source for a frame: its sharp version, else the nearest preview frame. */
  function sourceFor(index: number): { blob: Blob; sharp: boolean } | undefined {
    const sharp = full[index];
    if (sharp) return { blob: sharp, sharp: true };
    const slot = Math.round(index / PREVIEW_STEP);
    const blob = preview[Math.min(slot, PREVIEW_SLOTS - 1)];
    return blob ? { blob, sharp: false } : undefined;
  }

  function nearestDecoded(index: number): [number, Decoded] | undefined {
    for (let offset = 0; offset < FRAME_COUNT; offset += 1) {
      const before = decoded.get(index - offset);
      if (before) return [index - offset, before];
      const after = decoded.get(index + offset);
      if (after) return [index + offset, after];
    }
    return undefined;
  }

  function draw(): void {
    raf = 0;
    if (disposed) return;
    const found = nearestDecoded(target);
    if (!found) return;
    const [index, { bitmap, sharp }] = found;
    if (index === drawn && sharp === drawnSharp) return;
    const { width, height } = canvas;
    const scale = Math.max(width / bitmap.width, height / bitmap.height);
    const drawWidth = bitmap.width * scale;
    const drawHeight = bitmap.height * scale;
    context.drawImage(
      bitmap,
      (width - drawWidth) / 2,
      (height - drawHeight) * VERTICAL_ANCHOR,
      drawWidth,
      drawHeight,
    );
    drawn = index;
    drawnSharp = sharp;
    // Exposed for automated smoothness checks (shown frame vs scroll position).
    canvas.dataset.frame = String(index);
    canvas.dataset.sharp = String(sharp);
  }

  function schedule(): void {
    if (!raf && !disposed) raf = requestAnimationFrame(draw);
  }

  /** Playhead-first window of frame indices, biased toward the scroll direction. */
  function windowAroundTarget(): number[] {
    const wanted: number[] = [target];
    for (let step = 1; step <= AHEAD; step += 1) {
      wanted.push(target + step * direction);
      if (step <= BEHIND) wanted.push(target - step * direction);
    }
    return wanted.filter((index) => index >= 0 && index < FRAME_COUNT);
  }

  /** Decode (or upgrade to sharp) the frames nearest the playhead; release distant ones. */
  function pump(): void {
    if (disposed) return;
    for (const [index, entry] of decoded) {
      if (Math.abs(index - target) > KEEP) {
        entry.bitmap.close();
        decoded.delete(index);
      }
    }
    for (const index of windowAroundTarget()) {
      if (decoding.size >= DECODE_CONCURRENCY) return;
      if (decoding.has(index)) continue;
      const source = sourceFor(index);
      const current = decoded.get(index);
      if (!source || (current && (current.sharp || !source.sharp))) continue;
      decoding.add(index);
      createImageBitmap(source.blob)
        .then((bitmap) => {
          if (disposed || Math.abs(index - target) > KEEP) {
            bitmap.close();
            return;
          }
          decoded.get(index)?.bitmap.close();
          decoded.set(index, { bitmap, sharp: source.sharp });
          resolveReady();
          if (index === drawn || Math.abs(index - target) < Math.abs(drawn - target)) {
            drawn = -1;
            schedule();
          }
        })
        .catch(() => console.warn(`Film frame failed to decode: ${index}`))
        .finally(() => {
          decoding.delete(index);
          pump();
        });
    }
  }

  /** Next full frame to download: the closest one to the playhead not yet requested. */
  function nextFullFrame(): number | undefined {
    for (let offset = 0; offset < FRAME_COUNT; offset += 1) {
      for (const index of [target + offset * direction, target - offset * direction]) {
        if (index >= 0 && index < FRAME_COUNT && !requestedFull.has(index)) return index;
      }
    }
    return undefined;
  }

  async function download(url: string): Promise<Blob> {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new Error(`HTTP ${response.status} for ${url}`);
    return response.blob();
  }

  /** One download lane: preview frames first, then sharp frames nearest the playhead. */
  function fetchNext(): void {
    if (disposed) return;
    if (previewCursor < PREVIEW_ORDER.length) {
      const slot = PREVIEW_ORDER[previewCursor++];
      download(previewPath(slot))
        .then((blob) => {
          preview[slot] = blob;
          previewLoaded += 1;
          onProgress?.(previewLoaded / PREVIEW_SLOTS);
          pump();
        })
        .catch((error: unknown) => {
          if (disposed) return;
          console.warn('Film preview frame failed to load', error);
          if (slot === 0) rejectReady(error);
        })
        .finally(fetchNext);
      return;
    }
    if (!fullPath) return;
    const index = nextFullFrame();
    if (index === undefined) return;
    requestedFull.add(index);
    download(fullPath(index))
      .then((blob) => {
        full[index] = blob;
        pump();
      })
      .catch((error: unknown) => {
        if (!disposed) console.warn('Film frame failed to load', error);
      })
      .finally(fetchNext);
  }

  resize();
  for (let lane = 0; lane < FETCH_CONCURRENCY; lane += 1) fetchNext();

  return {
    ready,
    resize,
    render(progress) {
      const next = Math.round(Math.min(1, Math.max(0, progress)) * (FRAME_COUNT - 1));
      if (next !== target) direction = next > target ? 1 : -1;
      target = next;
      pump();
      schedule();
    },
    dispose() {
      disposed = true;
      controller.abort();
      if (raf) cancelAnimationFrame(raf);
      decoded.forEach(({ bitmap }) => bitmap.close());
      decoded.clear();
    },
  };
}
