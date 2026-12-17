import { VOID_JELLYFISH_GEOMETRY } from "./void_jellyfish_geometry.js";

// The mark is a rendering of the character's existing geometry, not a new drawing.
// The eye is a real transparent cutout, suitable for vector and relief workflows.
export function voidJellyfishMarkSvg({ ink = "#18181B", heightMm = 24 } = {}) {
  if (!/^#[0-9a-f]{6}$/i.test(ink)) throw new Error("ink must be a six-digit hex color");
  if (!Number.isFinite(heightMm) || heightMm <= 0) throw new Error("heightMm must be positive");
  const geometry = VOID_JELLYFISH_GEOMETRY;
  const { left, right, top, bottom } = geometry.bodyBounds;
  const width = right - left;
  const height = bottom - top;
  const widthMm = Number((heightMm * width / height).toFixed(6));
  const { cx, cy, radius } = geometry.pupil;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${left} ${top} ${width} ${height}" width="${widthMm}mm" height="${heightMm}mm" role="img" aria-label="虚空水母单色标志">
  <title>虚空水母 · 单色标志初稿</title>
  <path fill="${ink}" fill-rule="evenodd" d="${geometry.bodyPath} ${geometry.eyePath}"/>
  <circle fill="${ink}" cx="${cx}" cy="${cy}" r="${radius}"/>
</svg>`;
}
