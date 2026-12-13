import { FRETS, PICK_MAX, STRING_Y, fretX } from "./instrument.js";

export const TUNER_POINTS = Object.freeze([
  { x: 0.051, y: 0.399 }, { x: 0.078, y: 0.413 }, { x: 0.107, y: 0.429 },
  { x: 0.107, y: 0.571 }, { x: 0.078, y: 0.587 }, { x: 0.051, y: 0.601 }
].map(Object.freeze));

function rounded(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, radius);
}

function disk(ctx, x, y, radius, fill) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, 2 * Math.PI);
  ctx.fillStyle = fill;
  ctx.fill();
}

function linear(ctx, x1, y1, x2, y2, stops) {
  const gradient = ctx.createLinearGradient(x1, y1, x2, y2);
  for (const [offset, color] of stops) gradient.addColorStop(offset, color);
  return gradient;
}

function sprucePath(width, height) {
  const path = new Path2D();
  const point = (x, y) => [x * width, y * height];
  const curve = (x1, y1, x2, y2, x3, y3) => path.bezierCurveTo(...point(x1, y1), ...point(x2, y2), ...point(x3, y3));
  path.moveTo(...point(0.573, 0.503));
  curve(0.566, 0.286, 0.619, 0.164, 0.675, 0.178);
  curve(0.720, 0.185, 0.722, 0.274, 0.752, 0.289);
  curve(0.790, 0.311, 0.793, 0.160, 0.847, 0.108);
  curve(0.923, 0.033, 0.987, 0.145, 0.987, 0.496);
  curve(0.987, 0.853, 0.924, 0.967, 0.847, 0.892);
  curve(0.793, 0.840, 0.790, 0.689, 0.752, 0.711);
  curve(0.722, 0.726, 0.720, 0.815, 0.675, 0.822);
  curve(0.619, 0.836, 0.566, 0.714, 0.573, 0.503);
  path.closePath();
  return path;
}

function grain(ctx, x, y, width, height, seed, count, light = false) {
  let state = seed;
  const next = () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 2 ** 32;
  };
  const middle = y + height * 0.5;
  ctx.lineCap = "round";
  for (let i = 0; i < count; i += 1) {
    const offset = next() * height * 0.5;
    const shade = (light ? 0.025 : 0.05) + next() * (light ? 0.09 : 0.10);
    const rise = (next() - 0.5) * height * 0.028;
    ctx.strokeStyle = light ? "rgba(89,39,14," + shade + ")" : "rgba(228,182,124," + shade + ")";
    ctx.lineWidth = 0.3 + next() * 0.8;
    ctx.beginPath();
    for (const sign of [-1, 1]) {
      const line = middle + sign * offset;
      ctx.moveTo(x, line);
      ctx.bezierCurveTo(x + width * 0.22, line + sign * rise, x + width * 0.70,
        line - sign * rise, x + width, line + sign * rise * 0.45);
    }
    ctx.stroke();
  }
}

function paintBody(ctx, width, height, wood, live) {
  const path = sprucePath(width, height);
  const first = width * 0.57;
  const span = width * 0.418;
  const trim = Math.max(4, Math.min(9, height * 0.018));
  ctx.save();
  ctx.shadowColor = live ? "#10070280" : "#080a06dc";
  ctx.shadowBlur = Math.min(16, height * 0.035);
  ctx.shadowOffsetY = 4;
  ctx.strokeStyle = "#392518";
  ctx.lineWidth = trim + 1;
  ctx.stroke(path);
  ctx.restore();

  ctx.fillStyle = linear(ctx, first, height * 0.12, first + span, height * 0.9, [
    [0, "#9c5d32"], [0.16, "#d6954a"], [0.39, "#efbb77"],
    [0.56, "#f6c37e"], [0.81, "#d88d48"], [1, "#9d552e"]
  ]);
  ctx.fill(path);
  ctx.save();
  ctx.clip(path);
  if (wood) {
    ctx.save();
    ctx.globalAlpha *= 0.64;
    ctx.drawImage(wood, first, height * 0.072, span, height * 0.856);
    ctx.restore();
  }
  grain(ctx, first, height * 0.06, span, height * 0.88, 732001, 240, true);
  const shine = ctx.createRadialGradient(width * 0.81, height * 0.32, 5,
    width * 0.81, height * 0.40, height * 0.62);
  shine.addColorStop(0, "#fff3cc6b");
  shine.addColorStop(0.46, "#ffd9a31a");
  shine.addColorStop(1, "#50242365");
  ctx.fillStyle = shine;
  ctx.fillRect(first, 0, span, height);
  ctx.fillStyle = "#5335163b";
  ctx.fillRect(first, height * 0.5 - 0.35, span, 0.7);
  ctx.restore();

  ctx.lineJoin = "round";
  ctx.lineWidth = trim;
  ctx.strokeStyle = "#57301f";
  ctx.stroke(path);
  ctx.lineWidth = trim * 0.70;
  ctx.strokeStyle = "#e4c594";
  ctx.stroke(path);
  ctx.lineWidth = trim * 0.34;
  ctx.strokeStyle = "#a96e43";
  ctx.stroke(path);
  ctx.lineWidth = Math.max(0.75, trim * 0.16);
  ctx.strokeStyle = "#ffdba4";
  ctx.stroke(path);
}

function paintSoundHole(ctx, width, height) {
  const x = width * 0.741;
  const y = height * 0.5;
  const radius = Math.min(height * 0.14, width * 0.062);
  const scale = radius / 52;
  const hollow = ctx.createRadialGradient(x - radius * 0.15, y + radius * 0.22, 0, x, y, radius);
  hollow.addColorStop(0, "#312119");
  hollow.addColorStop(0.55, "#21150f");
  hollow.addColorStop(0.93, "#0d0907");
  hollow.addColorStop(1, "#743a20");
  disk(ctx, x, y, radius, hollow);
  for (const [distance, color, weight] of [
    [1.22, "#754024", 1.2], [1.19, "#f5deb3", 2.7], [1.15, "#71452b", 2.2],
    [1.105, "#39241a", 2.0], [1.075, "#f9e2b6", 2.0], [1.047, "#7c4b31", 1.85]
  ]) {
    ctx.beginPath();
    ctx.arc(x, y, radius * distance, 0, 2 * Math.PI);
    ctx.lineWidth = weight * scale;
    ctx.strokeStyle = color;
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(x, y, radius * 1.15, 0, 2 * Math.PI);
  ctx.setLineDash([2.2 * scale, 2.2 * scale]);
  ctx.lineWidth = 1.2 * scale;
  ctx.strokeStyle = "#c6a479";
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(radius, radius);
  const guard = new Path2D();
  guard.moveTo(-0.69, 0.98);
  guard.bezierCurveTo(-0.18, 1.52, 0.87, 1.43, 1.32, 1.54);
  guard.bezierCurveTo(1.79, 1.66, 1.86, 2.1, 1.36, 2.20);
  guard.bezierCurveTo(0.82, 2.32, 0.05, 1.70, -0.61, 1.43);
  guard.bezierCurveTo(-0.92, 1.30, -0.91, 1.09, -0.69, 0.98);
  const shell = linear(ctx, -0.8, 1.0, 1.5, 2.2, [
    [0, "#3b1b16"], [0.34, "#553020"], [0.62, "#261412"], [0.8, "#582b1b"], [1, "#271714"]
  ]);
  ctx.fillStyle = shell;
  ctx.fill(guard);
  ctx.lineWidth = 0.024;
  ctx.strokeStyle = "#ba8658";
  ctx.stroke(guard);
  ctx.clip(guard);
  for (let i = 0; i < 24; i += 1) {
    const u = (i * 0.61803398875) % 1;
    const v = (i * 0.41421356237) % 1;
    disk(ctx, -0.93 + u * 2.84, 0.91 + v * 1.4, 0.018 + (i % 5) * 0.009, "#bc634657");
  }
  ctx.restore();
}

function paintHeadstock(ctx, width, height) {
  const wood = new Path2D();
  wood.moveTo(width * 0.018, height * 0.352);
  wood.bezierCurveTo(width * 0.042, height * 0.337, width * 0.061, height * 0.386,
    width * 0.092, height * 0.378);
  wood.bezierCurveTo(width * 0.113, height * 0.376, width * 0.122, height * 0.39,
    width * FRETS[1], height * 0.393);
  wood.lineTo(width * FRETS[1], height * 0.607);
  wood.bezierCurveTo(width * 0.122, height * 0.61, width * 0.113, height * 0.624,
    width * 0.092, height * 0.622);
  wood.bezierCurveTo(width * 0.061, height * 0.614, width * 0.042, height * 0.663,
    width * 0.018, height * 0.648);
  wood.bezierCurveTo(width * 0.029, height * 0.574, width * 0.027, height * 0.420,
    width * 0.018, height * 0.352);
  wood.closePath();

  const gauge = Math.max(0.5, Math.min(1.2, height / 425));
  const chrome = linear(ctx, 0, height * 0.31, 0, height * 0.69, [
    [0, "#4b4b47"], [0.14, "#dbd0b8"], [0.27, "#949185"], [0.5, "#e1dac3"],
    [0.73, "#949185"], [0.86, "#dbd0b8"], [1, "#4b4b47"]
  ]);
  for (const { x, y } of TUNER_POINTS) {
    const px = width * x;
    const py = height * y;
    const upper = y < 0.5;
    const peg = height * (upper ? 0.323 + x * 0.20 : 0.677 - x * 0.20);
    ctx.strokeStyle = chrome;
    ctx.lineWidth = 5 * gauge;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px, peg);
    ctx.stroke();
    rounded(ctx, px - 7 * gauge, peg - 4.8 * gauge, 14 * gauge, 9.6 * gauge, 3 * gauge);
    ctx.fillStyle = chrome;
    ctx.fill();
    ctx.lineWidth = gauge;
    ctx.strokeStyle = "#453f36";
    ctx.stroke();
  }

  ctx.fillStyle = linear(ctx, 0, height * 0.33, width * 0.10, height * 0.67, [
    [0, "#563421"], [0.45, "#805932"], [0.56, "#70431f"], [0.8, "#493123"], [1, "#312019"]
  ]);
  ctx.fill(wood);
  ctx.save();
  ctx.clip(wood);
  grain(ctx, width * 0.018, height * 0.335, width * 0.13, height * 0.33, 1970, 38);
  ctx.restore();
  ctx.strokeStyle = "#b18a60";
  ctx.lineWidth = 1.8 * gauge;
  ctx.stroke(wood);

  for (const { x, y } of TUNER_POINTS) {
    const px = width * x;
    const py = height * y;
    disk(ctx, px, py, 4.6 * gauge, "#332b23");
    disk(ctx, px, py, 3.8 * gauge, "#c7b897");
    disk(ctx, px, py, 2.4 * gauge, "#625140");
    disk(ctx, px - gauge * 0.5, py - gauge * 0.7, 1.1 * gauge, "#f1e6c9");
  }
}

function paintNeck(ctx, width, height) {
  const nut = FRETS[1];
  const end = Math.max(FRETS.at(-1), 0.671);
  const topAt = x => height * (STRING_Y[0] - 0.024 - 0.011 * (x - nut) / (end - nut));
  const bottomAt = x => height - topAt(x);
  const board = new Path2D();
  board.moveTo(nut * width, topAt(nut));
  board.lineTo(end * width, topAt(end));
  board.lineTo(end * width, bottomAt(end));
  board.lineTo(nut * width, bottomAt(nut));
  board.closePath();
  const bottom = bottomAt(end);
  const top = topAt(end);
  ctx.fillStyle = linear(ctx, 0, top, 0, bottom, [
    [0, "#322019"], [0.13, "#503828"], [0.42, "#3b2922"], [0.79, "#3a2a20"], [1, "#271b15"]
  ]);
  ctx.fill(board);
  ctx.save();
  ctx.clip(board);
  grain(ctx, nut * width, top, (end - nut) * width, bottom - top, 96823, 78);
  const wires = FRETS.slice(1);
  let lastGap = wires.at(-1) - wires.at(-2);
  if (lastGap > 0.005) {
    while (wires.at(-1) + lastGap * 0.94 < end - 0.004) {
      lastGap *= 0.94;
      wires.push(wires.at(-1) + lastGap);
    }
  }
  const scale = Math.max(0.65, Math.min(1.4, height / 425));
  for (let index = 1; index < wires.length; index += 1) {
    const x = wires[index];
    const a = topAt(x);
    const b = bottomAt(x);
    ctx.fillStyle = linear(ctx, x * width, a, x * width, b, [
      [0, "#665955"], [0.15, "#dbcab4"], [0.45, "#f1e5cf"],
      [0.82, "#c6b7a5"], [1, "#70625a"]
    ]);
    ctx.fillRect(x * width - scale, a + 0.6, 1.7 * scale, b - a - 1.2);
    ctx.fillStyle = "#1a100dc8";
    ctx.fillRect(x * width + scale, a + 0.6, 0.65 * scale, b - a - 1.2);
  }
  for (const fret of [3, 5, 7, 9, 12]) {
    const x = fretX(fret) * width;
    const radius = Math.max(1.4, 3.3 * scale);
    for (const y of fret === 12 ? [0.455, 0.545] : [0.5]) {
      disk(ctx, x, y * height, radius + 0.7, "#1c100d");
      disk(ctx, x, y * height, radius, "#e5d0aa");
      disk(ctx, x - radius * 0.18, y * height - radius * 0.22, radius * 0.66, "#eddbbe");
    }
  }
  ctx.restore();
  ctx.strokeStyle = "#b89873";
  ctx.lineWidth = Math.max(0.7, height * 0.0023);
  ctx.stroke(board);

  const nutWidth = Math.max(2.2, Math.min(5.5, width * 0.0048));
  rounded(ctx, nut * width - nutWidth * 0.51, topAt(nut), nutWidth, bottomAt(nut) - topAt(nut), 1.5);
  ctx.fillStyle = linear(ctx, 0, topAt(nut), 0, bottomAt(nut), [
    [0, "#a18963"], [0.11, "#f8e6bc"], [0.83, "#f4e5c4"], [1, "#8e785c"]
  ]);
  ctx.fill();
}

function paintBridge(ctx, width, height) {
  const x = width * PICK_MAX;
  const scale = Math.max(0.5, Math.min(1.35, height / 430));
  const top = height * (STRING_Y[0] - 0.038);
  const bottom = height * (STRING_Y.at(-1) + 0.038);
  const span = Math.max(12, width * 0.055);
  const shape = new Path2D();
  shape.moveTo(x - span * 0.43, top);
  shape.bezierCurveTo(x - span * 0.15, top + height * 0.015,
    x + span * 0.23, top + height * 0.017, x + span * 0.41, top);
  shape.lineTo(x + span * 0.40, bottom);
  shape.bezierCurveTo(x + span * 0.16, bottom - height * 0.012,
    x - span * 0.20, bottom - height * 0.015, x - span * 0.46, bottom);
  shape.quadraticCurveTo(x - span * 0.59, height * 0.5, x - span * 0.43, top);
  shape.closePath();
  ctx.fillStyle = linear(ctx, x - span * 0.55, 0, x + span * 0.41, 0, [
    [0, "#37231b"], [0.52, "#583a2b"], [0.95, "#31211a"]
  ]);
  ctx.fill(shape);
  ctx.strokeStyle = "#241813";
  ctx.lineWidth = 1.1 * scale;
  ctx.stroke(shape);
  ctx.save();
  ctx.clip(shape);
  grain(ctx, x - span * 0.56, top, span, bottom - top, 7171, 37);
  ctx.restore();

  ctx.strokeStyle = "#2e2118";
  ctx.lineWidth = 4.3 * scale;
  ctx.beginPath();
  ctx.moveTo(x - span * 0.25, top + (bottom - top) * 0.07);
  ctx.lineTo(x - span * 0.30, bottom - (bottom - top) * 0.07);
  ctx.stroke();
  ctx.strokeStyle = "#e9d9b4";
  ctx.lineWidth = 2.9 * scale;
  ctx.stroke();
  for (const position of STRING_Y) {
    const py = height * position;
    disk(ctx, x, py, 4.1 * scale, "#2c211a");
    disk(ctx, x, py, 3.1 * scale, "#f5e6be");
    disk(ctx, x, py, 1.1 * scale, "#99694e");
  }
}

export function paintGuitar(ctx, width, height, { live = false, wood } = {}) {
  if (!width || !height) return;
  ctx.save();
  if (live) ctx.globalAlpha *= 0.72;
  paintBody(ctx, width, height, wood, live);
  paintSoundHole(ctx, width, height);
  paintHeadstock(ctx, width, height);
  paintNeck(ctx, width, height);
  paintBridge(ctx, width, height);
  ctx.restore();
}
