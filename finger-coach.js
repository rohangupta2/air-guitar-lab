import { FRETS, STRING_Y, fretAt } from "./instrument.js";
import { CHORDS } from "./curriculum.js";

export const FINGER_NAMES = Object.freeze({
  1: "Angoothe ke bagal wali ungli",
  2: "Beech wali ungli",
  3: "Angoothi wali ungli",
  4: "Sabse chhoti ungli"
});

const TIP = [0, 8, 12, 16, 20];
const HOLD_MS = 440;
const MAX_FRAME_GAP = 160;
const STRING_STEP = STRING_Y[1] - STRING_Y[0];

// Arrays run from the thick sixth string to the thin first string. Zero means no finger.
const fingersByShape = {
  Em: [0, 2, 3, 0, 0, 0], Am: [0, 0, 2, 3, 1, 0], C: [0, 3, 2, 0, 1, 0],
  G: [2, 1, 0, 0, 0, 3], D: [0, 0, 0, 1, 3, 2], E: [0, 2, 3, 1, 0, 0],
  A: [0, 0, 1, 2, 3, 0], Dm: [0, 0, 0, 2, 3, 1], E7: [0, 2, 0, 1, 0, 0],
  A7: [0, 0, 2, 0, 3, 0], D7: [0, 0, 0, 2, 1, 3], G7: [3, 2, 0, 0, 0, 1],
  Cmaj7: [0, 3, 2, 0, 0, 0], Am7: [0, 0, 2, 0, 1, 0], Em7: [0, 2, 0, 0, 0, 0],
  Dsus2: [0, 0, 0, 1, 3, 0], Dsus4: [0, 0, 0, 1, 3, 4], Asus2: [0, 0, 2, 3, 0, 0],
  F: [1, 3, 4, 2, 1, 1], GBarre: [1, 3, 4, 2, 1, 1], ABarre: [1, 3, 4, 2, 1, 1],
  Fm: [1, 3, 4, 1, 1, 1], Gm: [1, 3, 4, 1, 1, 1], Bm: [0, 1, 3, 4, 2, 1],
  B: [0, 1, 3, 3, 3, 1], Cm: [0, 1, 3, 4, 2, 1],
  E5: [0, 1, 3, 0, 0, 0], G5: [1, 3, 4, 0, 0, 0], A5: [1, 3, 4, 0, 0, 0],
  C5: [0, 1, 3, 4, 0, 0], D5: [0, 1, 3, 4, 0, 0], B5: [0, 1, 3, 4, 0, 0],
  CTriad: [0, 0, 0, 3, 4, 1], CFirst: [0, 0, 0, 2, 1, 1],
  CSecond: [0, 0, 0, 0, 1, 0], GTriad: [0, 0, 0, 0, 0, 3],
  GTriadFirst: [0, 0, 0, 2, 1, 1], FTriad: [0, 0, 0, 2, 1, 1],
  AmTriad: [0, 0, 0, 2, 1, 0], DmTriad: [0, 0, 0, 3, 2, 1],
  Cmaj7Shell: [0, 1, 0, 2, 3, 0], Dm7Shell: [0, 1, 0, 2, 3, 0],
  G7Shell: [1, 0, 2, 3, 0, 0], A7Shell: [1, 0, 2, 3, 0, 0],
  D7Shell: [0, 1, 0, 2, 4, 0], E7Shell: [0, 1, 0, 2, 4, 0]
};

function isNote(note) {
  const { string, fret } = note ?? {};
  return Number.isInteger(string) && string >= 0 && string < STRING_Y.length &&
    Number.isInteger(fret) && fret > 0 && fret < FRETS.length - 1;
}

function isFinger(number) {
  return Number.isInteger(number) && number > 0 && number < TIP.length;
}

function getExplicitFinger(map, string) {
  if (!map || typeof map !== "object") return undefined;
  return map[string];
}

function sameCell(note, step) {
  return note?.string === step.string && note.fret === step.fret;
}

export function getFingering(event, chapter) {
  const notes = Array.isArray(event?.notes) ? event.notes.filter(isNote) : [];
  if (!notes.length) return [];
  const shape = event.shape ?? chapter?.shape;
  const known = Object.hasOwn(CHORDS, shape) ? CHORDS[shape] : undefined;
  const matches = known && notes.every(({ string, fret }) => known[string] === fret);
  const position = Number.isInteger(chapter?.position) ? chapter.position : (notes.length === 1 && notes[0].fret <= 4 ? 1 :
    Math.min(...notes.map(note => note.fret)));
  return notes.map(({ string, fret, finger }) => {
    const explicit = finger ?? getExplicitFinger(event.fingers, string) ?? getExplicitFinger(chapter?.fingers, string);
    const normal = matches ? fingersByShape[shape]?.[string] : undefined;
    const use = isFinger(explicit) ? explicit : isFinger(normal) ? normal : Math.max(1, Math.min(4, fret - position + 1));
    return { string, fret, finger: use };
  }).sort((a, b) => a.finger - b.finger || a.string - b.string);
}

export function fingerPoint({ string, fret }) {
  const start = FRETS[fret];
  const wire = FRETS[fret + 1];
  return { x: wire - (wire - start) * 0.22, y: STRING_Y[string] };
}

function instructions(step) {
  return FINGER_NAMES[step.finger] + " (" + step.finger + ") ka sira taar " + (6 - step.string) +
    " par rakho. Chamkili line " + step.fret + " se thoda pehle gole mein.";
}

function ring(ctx, x, y, radius, fill, stroke) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 1.5;
  ctx.stroke();
}

function numberRing(ctx, x, y, radius, finger, active) {
  ring(ctx, x, y, radius, active ? "#e2f0af" : "#244535", active ? "#26311c" : "#d5e19b");
  ctx.font = "bold " + Math.max(8, radius * 1.27) + "px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = active ? "#23311c" : "#eff5d3";
  ctx.fillText(String(finger), x, y);
}

function guideHand(ctx, x, y, scale, finger, approach) {
  ctx.save();
  ctx.translate(x, y + approach * scale);
  ctx.scale(scale, scale);
  const palmX = (2.5 - finger) * 0.25;
  ctx.beginPath();
  ctx.moveTo(palmX - 0.34, 0.98);
  ctx.quadraticCurveTo(palmX - 0.49, 0.64, palmX - 0.26, 0.38);
  ctx.quadraticCurveTo(palmX + 0.07, 0.23, palmX + 0.24, 0.47);
  ctx.quadraticCurveTo(palmX + 0.36, 0.72, palmX + 0.24, 1.06);
  ctx.quadraticCurveTo(palmX + 0.05, 1.20, palmX - 0.34, 0.98);
  ctx.strokeStyle = "#d7e8bc9e";
  ctx.fillStyle = "#7ea67c8c";
  ctx.lineWidth = 0.023;
  ctx.fill();
  ctx.stroke();

  ctx.lineCap = "round";
  for (let index = 1; index <= 4; index += 1) {
    const active = index === finger;
    const tipX = (index - finger) * 0.19;
    const tipY = active ? 0 : 0.25 + 0.075 * Math.abs(index - finger);
    const baseX = palmX + (index - 2.5) * 0.125;
    ctx.beginPath();
    ctx.moveTo(baseX, 0.58);
    ctx.quadraticCurveTo(tipX - 0.032, 0.35, tipX, tipY);
    ctx.lineWidth = 0.111;
    ctx.strokeStyle = active ? "#273f2c" : "#4f775bea";
    ctx.stroke();
    ctx.lineWidth = 0.073;
    ctx.strokeStyle = active ? "#e5ef9e" : "#a9cb9cb9";
    ctx.stroke();
  }
  ctx.restore();
}

export function paintFingerGuide(ctx, width, height, { step, placed = [], progress = 0, now } = {}) {
  if (!step && !placed.length) return;
  const radius = Math.max(4, Math.min(11, height * STRING_STEP * 0.43, width * .015));
  ctx.save();
  for (const previous of placed) {
    if (!isNote(previous) || (step && sameCell(previous, step))) continue;
    const target = fingerPoint(previous);
    numberRing(ctx, target.x * width, target.y * height, radius * 0.84, previous.finger, false);
  }
  if (step && isNote(step)) {
    const point = fingerPoint(step);
    const x = point.x * width;
    const y = point.y * height;
    const wireX = FRETS[step.fret + 1] * width;
    const idle = Number.isFinite(now) && !progress ? (0.5 + 0.5 * Math.cos(now / 390)) * 0.14 : 0;
    guideHand(ctx, x, y, Math.min(height * 0.21, width * 0.123), step.finger, idle);
    ctx.strokeStyle = "#fae5ab";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(wireX, y - radius * 1.65);
    ctx.lineTo(wireX, y + radius * 1.65);
    ctx.stroke();
    numberRing(ctx, x, y, radius, step.finger, true);
    if (progress > 0) {
      ctx.strokeStyle = "#ebffa1";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(x, y, radius + 3, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, progress));
      ctx.stroke();
    }
  }
  ctx.restore();
}

function observeHand(hands, step) {
  const goal = fingerPoint(step);
  let nearest;
  let different;
  for (const hand of hands) {
    const tip = hand.points?.[TIP[step.finger]];
    if (!(Number.isFinite(tip?.x) && Number.isFinite(tip?.y)) ||
        tip.x < FRETS[0] - 0.04 || tip.x > FRETS.at(-1) + 0.035) continue;
    const score = Math.hypot((tip.x - goal.x) * 1.8, tip.y - goal.y);
    const cell = fretAt(tip.x, tip.y);
    if (!nearest || score < nearest.score) nearest = { id: hand.id, tip, cell, score };
    for (let finger = 1; finger < TIP.length; finger += 1) {
      if (finger === step.finger) continue;
      const other = hand.points[TIP[finger]];
      if (sameCell(fretAt(other?.x, other?.y), step)) different = finger;
    }
  }
  return { nearest, different };
}

export function hasWrongFinger(hands, step) {
  const { nearest, different } = observeHand(hands, step);
  return Boolean(different && !sameCell(nearest?.cell, step));
}

export class FingerCoach {
  constructor({ onUpdate = () => {}, onPlace = () => {} } = {}) {
    this.onUpdate = onUpdate;
    this.onPlace = onPlace;
    this.steps = [];
    this.index = 0;
  }

  setSteps(steps) {
    this.steps = Array.isArray(steps) ? steps.filter(step => step && isNote(step) && isFinger(step.finger)) : [];
    this.index = 0;
    this.hold = undefined;
    this.lastFrame = undefined;
    this.lastUpdate = undefined;
    this.publish(this.steps.length ? "place" : "idle");
  }

  reset() {
    this.setSteps([]);
  }

  get step() {
    return this.steps[this.index];
  }

  select(string, fret) {
    const step = this.step;
    if (!step) return false;
    if (!sameCell({ string, fret }, step)) {
      this.hold = undefined;
      const kind = string !== step.string ? "wrong-string" : "wrong-fret";
      this.publish(kind, "Phir try karo. " + instructions(step), 0, "pointer");
      return false;
    }
    this.accept("mouse");
    return true;
  }

  update(hands, time) {
    if (!this.step || !Array.isArray(hands) || !Number.isFinite(time) || time <= (this.lastFrame ?? -Infinity)) return;
    if (time - (this.lastFrame ?? time) > MAX_FRAME_GAP) this.hold = undefined;
    this.lastFrame = time;
    const { nearest, different } = observeHand(hands, this.step);
    if (nearest && sameCell(nearest.cell, this.step)) {
      const { string, fret } = this.step;
      const wire = FRETS[fret + 1];
      const start = FRETS[fret];
      if (nearest.tip.x < wire - (wire - start) * 0.66 || Math.abs(nearest.tip.y - STRING_Y[string]) > STRING_STEP * 0.46) {
        this.hold = undefined;
        this.publish("adjust", "Taar sahi hai. Ungli ka sira gole ke aur paas lao.", 0, "camera");
        return;
      }
      if (!this.hold || this.hold.id !== nearest.id) this.hold = { id: nearest.id, start: time };
      const progress = (time - this.hold.start) / HOLD_MS;
      if (progress >= 1) this.accept("camera");
      else this.publish("holding", "Sahi jagah! Gola bharne tak ungli yahin rakho.", progress);
      return;
    }
    this.hold = undefined;
    if (different) {
      this.publish("wrong-finger", "Jagah sahi hai. Ab ungli " + this.step.finger + " rakho. " + FINGER_NAMES[this.step.finger] + ".", 0, "camera");
    } else if (nearest?.cell) {
      this.publish(nearest.cell.string !== this.step.string ? "wrong-string" : "wrong-fret",
        "Gole par wapas aao. " + instructions(this.step), 0, "camera");
    } else {
      this.publish("place");
    }
  }

  accept(input) {
    const step = this.step;
    if (!step) return;
    this.index += 1;
    this.hold = undefined;
    this.onPlace(step, input);
    this.publish(this.step ? "place" : "done");
  }

  publish(kind, message, progress = 0, input) {
    const step = this.step;
    const text = message ?? (step ? instructions(step) :
      kind === "done" ? "Shabaash! Ungli ki jagah mil gayi. Ab taar bajao." : "");
    if (this.lastUpdate?.kind === kind && this.lastUpdate.step === step &&
        this.lastUpdate.message === text && this.lastUpdate.progress === progress && this.lastUpdate.input === input) return;
    this.lastUpdate = { step, index: this.index, total: this.steps.length, progress, message: text,
      kind, input, placed: this.steps.slice(0, this.index), done: kind === "done" };
    this.onUpdate(this.lastUpdate);
  }
}
