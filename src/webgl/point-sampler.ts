/*
 * Point-cloud sampler for the particle stage (DESIGN.md §5).
 * Rasterizes a shape onto an offscreen 2D canvas and picks particle positions
 * from its filled pixels. Every function returns `count` (x, y) pairs in CSS
 * pixels, packed as [x0, y0, x1, y1, ...].
 * Browser-only: call from client effects, never during SSR.
 */

/** A rectangle in CSS pixels. */
export type Box = {
  x: number;
  y: number;
  width: number;
  height: number;
};

/** Mulberry32: tiny deterministic PRNG returning values in [0, 1). */
export function createRandom(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Largest raster (in pixels) a shape is drawn at; bigger shapes are drawn scaled down. */
const MAX_RASTER_AREA = 160_000;
/** Pixels at or above this alpha (0–255) count as part of the shape. */
const FILLED_ALPHA = 128;

/**
 * Draws a shape of `width` × `height` CSS pixels (via `draw`, in CSS-pixel
 * units) and returns `count` points inside it, offset by (`originX`, `originY`).
 * Returns `null` when the shape has no filled pixels (empty text, zero size).
 */
function rasterSample(
  width: number,
  height: number,
  originX: number,
  originY: number,
  count: number,
  random: () => number,
  draw: (context: CanvasRenderingContext2D) => void,
): Float32Array | null {
  if (width < 1 || height < 1) return null;

  const scale = Math.min(1, Math.sqrt(MAX_RASTER_AREA / (width * height)));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.ceil(width * scale));
  canvas.height = Math.max(1, Math.ceil(height * scale));
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (context === null) return null;

  context.scale(scale, scale);
  draw(context);

  const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
  const filled: number[] = [];
  for (let index = 3; index < data.length; index += 4) {
    if (data[index] >= FILLED_ALPHA) filled.push((index - 3) / 4);
  }
  if (filled.length === 0) return null;

  const points = new Float32Array(count * 2);
  for (let i = 0; i < count; i += 1) {
    const pixel = filled[Math.floor(random() * filled.length)];
    const px = pixel % canvas.width;
    const py = Math.floor(pixel / canvas.width);
    points[i * 2] = originX + (px + random()) / scale;
    points[i * 2 + 1] = originY + (py + random()) / scale;
  }
  return points;
}

/* ------------------------------------------------------------------
   Geometric glyphs: original straight-stroke letterforms for the `REV`
   opener emblem and the 404 formation. Coordinates are in glyph units:
   cap height = 1, origin at the glyph's top-left.
   ------------------------------------------------------------------ */

type Polyline = { points: [number, number][]; closed?: boolean };

export type GlyphChar = "R" | "E" | "V" | "4" | "0";

const GLYPH_WIDTH = 0.58;
const GLYPH_GAP = 0.24;
const GLYPH_STROKE = 0.12;

const glyphs: Record<GlyphChar, Polyline[]> = {
  R: [
    { points: [[0, 1], [0, 0], [0.42, 0], [0.56, 0.14], [0.56, 0.36], [0.42, 0.5], [0, 0.5]] },
    { points: [[0.26, 0.5], [0.58, 1]] },
  ],
  E: [
    { points: [[0.56, 0], [0, 0], [0, 1], [0.56, 1]] },
    { points: [[0, 0.5], [0.44, 0.5]] },
  ],
  V: [{ points: [[0, 0], [0.29, 1], [0.58, 0]] }],
  "4": [{ points: [[0.44, 1], [0.44, 0], [0, 0.66], [0.58, 0.66]] }],
  "0": [
    {
      points: [[0.14, 0], [0.44, 0], [0.58, 0.14], [0.58, 0.86], [0.44, 1], [0.14, 1], [0, 0.86], [0, 0.14]],
      closed: true,
    },
  ],
};

/**
 * Samples `count` points from a row of geometric glyphs, scaled to fit and
 * centered inside `box` (which may be in viewport or document coordinates).
 */
export function sampleGlyphs(
  chars: readonly GlyphChar[],
  box: Box,
  count: number,
  random: () => number,
): Float32Array | null {
  const unitsWide = chars.length * GLYPH_WIDTH + (chars.length - 1) * GLYPH_GAP + GLYPH_STROKE;
  const unitsTall = 1 + GLYPH_STROKE;
  const capHeight = Math.min(box.height / unitsTall, box.width / unitsWide);
  const width = unitsWide * capHeight;
  const height = unitsTall * capHeight;
  const originX = box.x + (box.width - width) / 2;
  const originY = box.y + (box.height - height) / 2;
  const inset = (GLYPH_STROKE / 2) * capHeight;

  return rasterSample(width, height, originX, originY, count, random, (context) => {
    context.strokeStyle = "#000";
    context.lineWidth = GLYPH_STROKE * capHeight;
    context.lineCap = "square";
    context.lineJoin = "miter";

    chars.forEach((char, charIndex) => {
      const left = inset + charIndex * (GLYPH_WIDTH + GLYPH_GAP) * capHeight;
      for (const line of glyphs[char]) {
        context.beginPath();
        line.points.forEach(([gx, gy], pointIndex) => {
          const x = left + gx * capHeight;
          const y = inset + gy * capHeight;
          if (pointIndex === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        });
        if (line.closed === true) context.closePath();
        context.stroke();
      }
    });
  });
}

/* ------------------------------------------------------------------
   Headline silhouettes: the element's own text, drawn with its computed
   font and wrapped to its width, so particles coalesce where the real DOM
   heading appears. Returned in document coordinates.
   ------------------------------------------------------------------ */

/** Splits `text` into lines that fit `maxWidth` with the context's current font. */
function wrapText(context: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/).filter((word) => word.length > 0);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const candidate = line === "" ? word : `${line} ${word}`;
    if (line !== "" && context.measureText(candidate).width > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line !== "") lines.push(line);
  return lines;
}

/** Samples `count` points from the text silhouette of `element`, in document coordinates. */
export function sampleElementText(
  element: HTMLElement,
  count: number,
  random: () => number,
): Float32Array | null {
  const text = element.textContent?.trim() ?? "";
  if (text === "") return null;

  const rect = element.getBoundingClientRect();
  const style = getComputedStyle(element);
  const fontSize = Number.parseFloat(style.fontSize);
  const parsedLineHeight = Number.parseFloat(style.lineHeight);
  const lineHeight = Number.isFinite(parsedLineHeight) ? parsedLineHeight : fontSize * 1.2;
  const font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  const letterSpacing = style.letterSpacing === "normal" ? "0px" : style.letterSpacing;

  return rasterSample(
    rect.width,
    rect.height,
    rect.left + window.scrollX,
    rect.top + window.scrollY,
    count,
    random,
    (context) => {
      context.font = font;
      context.letterSpacing = letterSpacing;
      context.textBaseline = "middle";
      context.fillStyle = "#000";
      wrapText(context, text, rect.width).forEach((line, index) => {
        context.fillText(line, 0, index * lineHeight + lineHeight / 2);
      });
    },
  );
}

/** Uniformly scattered points inside `box`. */
export function scatterPoints(box: Box, count: number, random: () => number): Float32Array {
  const points = new Float32Array(count * 2);
  for (let i = 0; i < count; i += 1) {
    points[i * 2] = box.x + random() * box.width;
    points[i * 2 + 1] = box.y + random() * box.height;
  }
  return points;
}
