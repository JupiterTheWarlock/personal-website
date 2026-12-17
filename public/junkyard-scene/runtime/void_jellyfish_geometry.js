// One set of control points for the animated SVG, Three.js scene and brand mark.
// Change the silhouette here; generated SVG paths and small glyphs follow it.
const freezePath = (commands) => Object.freeze(commands.map(Object.freeze));

export const VOID_JELLYFISH_PATHS = Object.freeze({
  body: freezePath([
    ["M", 120, 16],
    ["C", 84, 72, 48, 128, 48, 184],
    ["C", 48, 239, 79, 270, 120, 270],
    ["C", 161, 270, 192, 239, 192, 184],
    ["C", 192, 128, 156, 72, 120, 16],
    ["Z"],
  ]),
  eye: freezePath([
    ["M", 70, 184],
    ["C", 83, 158, 102, 148, 120, 148],
    ["C", 138, 148, 157, 158, 170, 184],
    ["C", 157, 210, 138, 220, 120, 220],
    ["C", 102, 220, 83, 210, 70, 184],
    ["Z"],
  ]),
});

const identityPoint = (x, y) => [x, y];
const compactNumber = (value) => Number(value.toFixed(6));
const assetPoint = (x, y) => [x * .085 + 1.8, y * .085 + .65];

export function voidJellyfishPathData(path, project = identityPoint) {
  return path.map(([command, ...coordinates]) => {
    const points = [];
    for (let i = 0; i < coordinates.length; i += 2) {
      points.push(...project(coordinates[i], coordinates[i + 1]).map(compactNumber));
    }
    return command + points.join(" ");
  }).join(" ");
}

// Works with Three.Shape without making the shared geometry depend on Three.js.
export function traceVoidJellyfishPath(target, path, project = identityPoint) {
  for (const [command, ...coordinates] of path) {
    const points = [];
    for (let i = 0; i < coordinates.length; i += 2) {
      points.push(...project(coordinates[i], coordinates[i + 1]));
    }
    if (command === "M") target.moveTo(...points);
    else if (command === "C") target.bezierCurveTo(...points);
    else if (command === "Z") target.closePath();
  }
  return target;
}

const iris = Object.freeze({ cx: 120, cy: 184, radius: 25 });
const pupil = Object.freeze({ cx: 120, cy: 184, radius: 17 });
const assetCircle = ({ cx, cy, radius }) => {
  const [x, y] = assetPoint(cx, cy);
  return Object.freeze({ cx: compactNumber(x), cy: compactNumber(y), radius: compactNumber(radius * .085) });
};

export const VOID_JELLYFISH_GEOMETRY = Object.freeze({
  viewBox: "0 0 240 350",
  bodyPath: voidJellyfishPathData(VOID_JELLYFISH_PATHS.body),
  bodyBounds: Object.freeze({ left: 48, right: 192, top: 16, bottom: 270 }),
  eyePath: voidJellyfishPathData(VOID_JELLYFISH_PATHS.eye),
  iris,
  pupil,
  asset: Object.freeze({
    bodyPath: voidJellyfishPathData(VOID_JELLYFISH_PATHS.body, assetPoint),
    eyePath: voidJellyfishPathData(VOID_JELLYFISH_PATHS.eye, assetPoint),
    iris: assetCircle(iris),
    pupil: assetCircle(pupil),
  }),
});

export function voidJellyfishAssetGlyph() {
  const geometry = VOID_JELLYFISH_GEOMETRY.asset;
  return `<path fill="var(--asset-icon-fill)" d="${geometry.bodyPath}"></path><path d="${geometry.eyePath}"></path><circle cx="${geometry.iris.cx}" cy="${geometry.iris.cy}" r="${geometry.iris.radius}" fill="var(--asset-icon-stroke)"></circle><circle cx="${geometry.pupil.cx}" cy="${geometry.pupil.cy}" r="${geometry.pupil.radius}" fill="var(--asset-icon-fill)"></circle>`;
}
