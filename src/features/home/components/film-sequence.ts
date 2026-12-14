/**
 * Scroll-linked villa film: the owner's Google Flow clip (illustrative, AI-generated), scrubbed by
 * scroll position. Landscape screens scrub a video (below); portrait screens (phones) use the
 * frame player in film-frames.ts because phone video decoders seek too slowly.
 *
 * The video is encoded with every frame as a keyframe (`-g 1`), so any seek decodes one frame on
 * the hardware decoder: the exact frame for the scroll position appears without trailing or
 * blending. Earlier frame-bitmap players eased behind the scroll (lag) and cross-faded frames
 * (ghosting that read as blur). The whole file is fetched up front
 * so seeks never wait on the network.
 */

const SOURCE = '/film/villa-desktop.mp4';
const FPS = 24;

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

/** Reads a response fully, reporting 0–1 progress when the size is known. */
async function readWithProgress(
  response: Response,
  onProgress?: (fraction: number) => void,
): Promise<Blob> {
  const total = Number(response.headers.get('content-length')) || 0;
  if (!response.body || !total || !onProgress) return response.blob();
  const reader = response.body.getReader();
  const chunks: BlobPart[] = [];
  let received = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    received += value.byteLength;
    onProgress(Math.min(1, received / total));
  }
  return new Blob(chunks, { type: response.headers.get('content-type') ?? 'video/mp4' });
}

export function createFilmSequence(
  video: HTMLVideoElement,
  onProgress?: (fraction: number) => void,
): FilmSequence {
  const controller = new AbortController();

  let objectUrl = '';
  let disposed = false;
  let loaded = false;
  let seeking = false;
  let targetProgress = 0;

  video.muted = true;
  video.playsInline = true;
  video.preload = 'auto';

  function seek(): void {
    if (!loaded || seeking || disposed) return;
    const lastFrame = Math.max(0, Math.round(video.duration * FPS) - 1);
    // Aim at the middle of the frame so decoders never round to its neighbour.
    const targetTime = (Math.round(targetProgress * lastFrame) + 0.5) / FPS;
    if (Math.abs(video.currentTime - targetTime) < 0.5 / FPS) return;
    seeking = true;
    video.currentTime = targetTime;
  }

  // One seek in flight at a time; when it lands, jump straight to the latest target.
  const onSeeked = () => {
    seeking = false;
    seek();
  };
  video.addEventListener('seeked', onSeeked);

  const ready = fetch(SOURCE, { signal: controller.signal })
    .then((response) => {
      if (!response.ok) throw new Error(`Film request failed: ${response.status}`);
      return readWithProgress(response, onProgress);
    })
    .then(
      (blob) =>
        new Promise<void>((resolve, reject) => {
          if (disposed) return;
          objectUrl = URL.createObjectURL(blob);
          video.addEventListener(
            'loadeddata',
            () => {
              loaded = true;
              // iOS Safari only paints seeked frames after the element has started playback once.
              void video
                .play()
                .then(() => video.pause())
                .catch(() => undefined)
                .finally(() => {
                  seek();
                  resolve();
                });
            },
            { once: true },
          );
          video.addEventListener('error', () => reject(new Error('Film failed to decode')), {
            once: true,
          });
          video.src = objectUrl;
        }),
    );

  return {
    ready,
    render(progress) {
      targetProgress = Math.min(1, Math.max(0, progress));
      seek();
    },
    dispose() {
      disposed = true;
      controller.abort();
      video.removeEventListener('seeked', onSeeked);
      video.pause();
      video.removeAttribute('src');
      video.load();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    },
  };
}
