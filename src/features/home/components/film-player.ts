import { createFrameFilm, LANDSCAPE_FRAMES, PORTRAIT_FRAMES } from './film-frames';
import { isPortraitStage, type FilmSequence } from './film-sequence';

/** Picks the frame set that matches the shape of the film stage. */
export function createHeroFilm(canvas: HTMLCanvasElement): FilmSequence {
  return createFrameFilm(canvas, isPortraitStage(canvas) ? PORTRAIT_FRAMES : LANDSCAPE_FRAMES);
}
