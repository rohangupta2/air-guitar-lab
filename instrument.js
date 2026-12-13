export const OPEN_NOTES = Object.freeze([40, 45, 50, 55, 59, 64]);
const STRING_STEP = 0.041;
export const STRING_Y = Object.freeze(OPEN_NOTES.map((_, i) => 0.5 + (i - 2.5) * STRING_STEP));
export const PICK_MIN = 0.685;
export const PICK_MAX = 0.918;

const NUT = 0.143;
const LAST_FRET_EDGE = 0.612;
// Fret widths shrink with pitch. The extra region before the nut selects an open string.
export const FRETS = Object.freeze(Array.from({ length: 14 }, (_, index) => index === 0
  ? 0.095 : NUT + (LAST_FRET_EDGE - NUT) * 2 * (1 - 2 ** (-(index - 1) / 12))));

const CLOSE_PINCH = 0.34;
const OPEN_PINCH = 0.55;
const HOLD_TIMEOUT = 145;
const CROSSING_TIMEOUT = 115;
const PLUCK_COOLDOWN = 60;
const WRIST_MATCH = 0.32;
const REARM_DISTANCE = STRING_STEP * 0.34;

const clamp = (value, min = 0, max = 1) => Math.max(min, Math.min(max, value));
const distance = (a, b, aspect) => Math.hypot((a.x - b.x) * aspect, a.y - b.y);
const midpoint = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });

export function fretX(fret) {
  return (FRETS[fret] + FRETS[fret + 1]) / 2;
}

export function stringAt(y) {
  if (!Number.isFinite(y)) return -1;
  const string = Math.round((y - STRING_Y[0]) / STRING_STEP);
  return string >= 0 && string < STRING_Y.length ? string : -1;
}

export function fretAt(x, y) {
  if (!Number.isFinite(x) || x < FRETS[0] || x > LAST_FRET_EDGE) return null;
  const string = stringAt(y);
  if (string < 0) return null;
  let fret = 0;
  while (fret < FRETS.length - 2 && x >= FRETS[fret + 1]) fret++;
  return { string, fret };
}

function presentedHand(input, mirror) {
  if (!Array.isArray(input?.points) || input.points.length < 21) return null;
  const points = input.points.slice(0, 21);
  if (points.some(point => !Number.isFinite(point?.x) || !Number.isFinite(point?.y))) return null;
  const displayed = points.map(({ x, y }) => ({ x: mirror ? 1 - x : x, y }));
  return { points: displayed, handedness: typeof input.handedness === "string" ? input.handedness : "",
    wrist: displayed[0], tip: displayed[8], thumb: displayed[4] };
}

function smooth(previous, point, previousRaw, seconds, aspect) {
  const movement = distance(point, previousRaw, aspect);
  const cutoff = Math.min(28, 3 + 7 * movement / seconds);
  const weight = -Math.expm1(-2 * Math.PI * cutoff * seconds);
  return {
    x: previous.x + (point.x - previous.x) * weight,
    y: previous.y + (point.y - previous.y) * weight
  };
}

function matchTracks(hands, tracks, aspect) {
  const candidates = [];
  for (const hand of hands) {
    for (const track of tracks) {
      const gap = distance(hand.wrist, track.wrist, aspect);
      if (gap > WRIST_MATCH) continue;
      const differentSide = hand.handedness && track.handedness && hand.handedness !== track.handedness;
      candidates.push({ hand, track, score: gap + (differentSide ? 0.17 : 0) });
    }
  }
  candidates.sort((a, b) => a.score - b.score);
  const matched = new Map();
  const used = new Set();
  for (const { hand, track } of candidates) {
    if (matched.has(hand) || used.has(track)) continue;
    matched.set(hand, track);
    used.add(track);
  }
  return matched;
}

function sameFret(first, second) {
  return first === second || (first?.string === second?.string && first?.fret === second?.fret);
}

export class GuitarHands {
  constructor({ onFret = () => {}, onPluck = () => {}, onHands = () => {} } = {}) {
    this.onFret = onFret;
    this.onPluck = onPluck;
    this.onHands = onHands;
    this.tracks = new Map();
    this.latched = new Map();
    this.nextId = 1;
    this.lastTime = -Infinity;
  }

  reset() {
    for (const track of this.tracks.values()) this.release(track);
    for (const [string, held] of this.latched) this.onFret({ string, fret: null, handId: held.handId });
    this.tracks.clear();
    this.latched.clear();
    this.lastTime = -Infinity;
    this.view = undefined;
    this.onHands([]);
  }

  update(hands, time, { mirror = true, fretMode = "hold", aspect = 16 / 9, sensitivity = 50 } = {}) {
    if (!Array.isArray(hands) || !Number.isFinite(time) || time <= this.lastTime) return;
    aspect = Number.isFinite(aspect) ? clamp(aspect, 0.45, 3) : 16 / 9;
    fretMode = fretMode === "latch" ? "latch" : "hold";
    const view = Boolean(mirror) + ":" + fretMode;
    if (this.view && this.view !== view) this.reset();
    this.view = view;
    this.lastTime = time;
    for (const [id, track] of this.tracks) {
      if (time - track.lastSeen <= HOLD_TIMEOUT) continue;
      this.release(track);
      this.tracks.delete(id);
    }
    const visible = hands.slice(0, 2).map(hand => presentedHand(hand, mirror)).filter(Boolean);
    const assigned = matchTracks(visible, [...this.tracks.values()], aspect);
    const display = [];
    const hits = [];
    for (const hand of visible) {
      const track = assigned.get(hand) ?? this.addHand(hand, time);
      this.advance(track, hand, time, fretMode, aspect, sensitivity, hits);
      const role = track.tip.x >= PICK_MIN && track.tip.x <= PICK_MAX ? "pick" :
        track.target || track.held ? "fret" : null;
      display.push({ id: track.id, tip: track.tip, pinch: track.pinch, points: hand.points, role,
        pinching: track.closed, target: track.target });
    }
    for (const track of this.tracks.values()) {
      if (track.lastSeen < time) {
        track.previousTip = undefined;
        track.pinchedFrames = 0;
        track.openFrames = 0;
        track.contacts.clear();
      }
    }
    // Apply both hands' latest fretting before dispatching notes for this camera frame.
    hits.sort((a, b) => a.order - b.order);
    for (const { order, ...hit } of hits) this.onPluck({ ...hit, delay: order - hits[0].order });
    this.onHands(display);
  }

  addHand(hand, time) {
    const pinch = midpoint(hand.tip, hand.thumb);
    const track = { id: this.nextId++, tip: hand.tip, pinch, rawTip: hand.tip, rawPinch: pinch,
      lastSeen: time, wrist: hand.wrist, handedness: hand.handedness, closed: false,
      pinchedFrames: 0, openFrames: 0, targetFrames: 0, contacts: new Map() };
    this.tracks.set(track.id, track);
    return track;
  }

  advance(track, hand, time, fretMode, aspect, sensitivity, hits) {
    const elapsed = time - track.lastSeen;
    const fresh = elapsed >= CROSSING_TIMEOUT || elapsed === 0;
    const seconds = Math.max(0.008, elapsed / 1000);
    const rawPinch = midpoint(hand.tip, hand.thumb);
    track.tip = fresh ? hand.tip : smooth(track.tip, hand.tip, track.rawTip, seconds, aspect);
    track.pinch = fresh ? rawPinch : smooth(track.pinch, rawPinch, track.rawPinch, seconds, aspect);
    track.rawTip = hand.tip;
    track.rawPinch = rawPinch;
    track.wrist = hand.wrist;
    track.handedness = hand.handedness || track.handedness;
    track.lastSeen = time;
    track.target = fretAt(track.pinch.x, track.pinch.y);

    const palm = Math.max(distance(hand.points[0], hand.points[9], aspect),
      0.85 * distance(hand.points[5], hand.points[17], aspect));
    const separation = distance(hand.tip, hand.thumb, aspect) / Math.max(palm, 0.025);
    this.fret(track, separation, palm, fretMode);
    const canPick = !track.held && track.tip.x >= PICK_MIN - 0.04 && track.tip.x <= PICK_MAX + 0.025;
    if (canPick && track.previousTip && !fresh) this.crossStrings(track, time, seconds, sensitivity, hits);
    track.previousTip = canPick ? track.tip : undefined;
  }

  fret(track, separation, palm, mode) {
    if (!track.closed) {
      track.pinchedFrames = separation <= CLOSE_PINCH && palm >= 0.034 ? track.pinchedFrames + 1 : 0;
      if (track.pinchedFrames < 2) return;
      track.closed = true;
      track.openFrames = 0;
      track.candidate = track.target;
      track.targetFrames = 1;
      if (mode === "latch" && track.target) this.toggleLatch(track);
      if (mode === "hold" && track.target) this.setHeld(track, track.target);
      return;
    }
    if (separation >= OPEN_PINCH) {
      if (++track.openFrames < 2) return;
      track.closed = false;
      track.pinchedFrames = 0;
      this.release(track);
      return;
    }
    track.openFrames = 0;
    if (mode !== "hold" || sameFret(track.held, track.target)) return;
    if (sameFret(track.candidate, track.target)) track.targetFrames++;
    else {
      track.candidate = track.target;
      track.targetFrames = 1;
    }
    if (track.targetFrames >= 2) this.setHeld(track, track.target);
  }

  toggleLatch(track) {
    const { string, fret } = track.target;
    const held = this.latched.get(string);
    if (held?.fret === fret) {
      this.latched.delete(string);
      this.onFret({ string, fret: null, handId: held.handId });
      return;
    }
    if (held && held.handId !== track.id) this.onFret({ string, fret: null, handId: held.handId });
    this.latched.set(string, { fret, handId: track.id });
    this.onFret({ string, fret, handId: track.id });
  }

  setHeld(track, target) {
    if (track.held?.string !== target?.string) this.release(track);
    track.held = target;
    if (target) this.onFret({ ...target, handId: track.id });
  }

  release(track) {
    if (track.held) this.onFret({ string: track.held.string, fret: null, handId: track.id });
    track.held = null;
  }

  crossStrings(track, time, seconds, sensitivity, hits) {
    const from = track.previousTip;
    const to = track.tip;
    const dy = to.y - from.y;
    const speed = Math.abs(dy) / seconds;
    const level = Number.isFinite(sensitivity) ? clamp(sensitivity / 100) : 0.5;
    const moved = Math.abs(dy) >= 0.004 && Math.abs(dy) <= 0.59 && speed >= 0.18 - level * 0.12;
    const velocity = clamp(0.24 + 0.70 * -Math.expm1(-speed / (3.5 - level)), 0.24, 0.94);
    for (const [string, y] of STRING_Y.entries()) {
      let contact = track.contacts.get(string);
      if (!contact) {
        contact = { time: -Infinity, ready: Math.abs(from.y - y) >= REARM_DISTANCE };
        track.contacts.set(string, contact);
      }
      if (!contact.ready) {
        contact.ready = Math.abs(to.y - y) >= REARM_DISTANCE;
        continue;
      }
      if (!moved || time - contact.time < PLUCK_COOLDOWN) continue;
      const fraction = (y - from.y) / dy;
      if (fraction <= 0 || fraction > 1) continue;
      const x = from.x + fraction * (to.x - from.x);
      if (x < PICK_MIN || x > PICK_MAX) continue;
      contact.time = time;
      contact.ready = Math.abs(to.y - y) >= REARM_DISTANCE;
      hits.push({ string, velocity, position: 0.76 - 0.54 * (x - PICK_MIN) / (PICK_MAX - PICK_MIN),
        handId: track.id, order: fraction * Math.min(0.04, seconds) });
    }
  }
}
