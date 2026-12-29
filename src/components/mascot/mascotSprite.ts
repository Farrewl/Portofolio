// Mascot sprite sheet: pre-rendered pixel frames from a 32x32 matrix.
// Built once at module load into a single PNG data URL (no runtime re-render).

const C = {
  accent: '#4EC9C0',
  accentDark: '#2F8E88',
  soft: '#A5E8E1',
  ink: '#2E2F31',
  outline: '#1E1F21',
  gray: '#444547',
  white: '#FFFFFF',
};

type FrameFn = (ctx: CanvasRenderingContext2D) => void;

const D = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, c: string) => {
  ctx.fillStyle = c;
  ctx.fillRect(x, y, w, h);
};

const drawHead = (ctx: CanvasRenderingContext2D) => {
  // single antenna with light tip
  D(ctx, 15, 4, 2, 2, C.outline);
  D(ctx, 14, 1, 4, 3, C.outline);
  D(ctx, 15, 2, 2, 1, C.soft);

  // side vents (replaces ear blocks)
  D(ctx, 2, 11, 2, 6, C.outline);
  D(ctx, 3, 12, 1, 4, C.gray);
  D(ctx, 28, 11, 2, 6, C.outline);
  D(ctx, 28, 12, 1, 4, C.gray);

  // head shell (stepped pixel corners)
  D(ctx, 8, 5, 16, 1, C.outline);
  D(ctx, 6, 6, 20, 2, C.outline);
  D(ctx, 5, 8, 22, 12, C.outline);
  D(ctx, 6, 20, 20, 2, C.outline);
  D(ctx, 8, 22, 16, 1, C.outline);

  // shell fill
  D(ctx, 9, 6, 14, 1, C.accent);
  D(ctx, 7, 7, 18, 1, C.accent);
  D(ctx, 6, 8, 20, 12, C.accent);
  D(ctx, 7, 20, 18, 1, C.accent);
  D(ctx, 9, 21, 14, 1, C.accent);

  // highlights
  D(ctx, 8, 8, 5, 2, C.soft);
  D(ctx, 7, 10, 2, 5, C.soft);
  D(ctx, 8, 11, 1, 3, C.accentDark);
  D(ctx, 23, 18, 2, 2, C.accentDark);

  // visor
  D(ctx, 8, 10, 16, 8, C.ink);

  // base eyes (overlay replaces them for expressions)
  D(ctx, 10, 11, 4, 5, C.white);
  D(ctx, 18, 11, 4, 5, C.white);
};

const drawBody = (ctx: CanvasRenderingContext2D, legL: number, legR: number) => {
  // legs
  D(ctx, 8, legL, 4, 5, C.ink);
  D(ctx, 20, legR, 4, 5, C.ink);
  // arms
  D(ctx, 3, 19, 2, 6, C.ink);
  D(ctx, 27, 19, 2, 6, C.ink);
  // torso with chest readout
  D(ctx, 9, 18, 14, 7, C.accent);
  D(ctx, 10, 19, 12, 4, C.ink);
  D(ctx, 12, 20, 2, 1, C.soft);
  D(ctx, 15, 20, 4, 1, C.soft);
  D(ctx, 12, 21, 5, 1, C.gray);
  D(ctx, 9, 23, 14, 2, C.accent);
  D(ctx, 14, 23, 4, 2, C.accentDark);
};

const FRAMES: FrameFn[] = [
  // 0 idle A
  (ctx) => {
    drawHead(ctx);
    drawBody(ctx, 25, 25);
  },
  // 1 idle B (breathe)
  (ctx) => {
    drawHead(ctx);
    drawBody(ctx, 24, 26);
  },
  // 2 walk A
  (ctx) => {
    drawHead(ctx);
    drawBody(ctx, 23, 25);
  },
  // 3 walk B
  (ctx) => {
    drawHead(ctx);
    drawBody(ctx, 25, 23);
  },
  // 4 wave
  (ctx) => {
    drawHead(ctx);
    drawBody(ctx, 25, 25);
    D(ctx, 3, 9, 2, 7, C.ink); // raised arm
    D(ctx, 2, 8, 4, 2, C.accent);
  },
  // 5 dizzy
  (ctx) => {
    drawHead(ctx);
    drawBody(ctx, 23, 26);
  },
];

const FRAME_W = 32;

const buildSheet = (): string => {
  if (typeof document === 'undefined') return '';
  const canvas = document.createElement('canvas');
  canvas.width = FRAME_W * FRAMES.length;
  canvas.height = FRAME_W;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';
  ctx.imageSmoothingEnabled = false;
  FRAMES.forEach((draw, i) => {
    ctx.save();
    ctx.translate(i * FRAME_W, 0);
    draw(ctx);
    ctx.restore();
  });
  return canvas.toDataURL('image/png');
};

export const MASCOT_SHEET_URL = buildSheet();
export const MASCOT_SHEET_FRAMES = FRAMES.length;
export const MASCOT_SPRITE_SIZE = FRAME_W;
