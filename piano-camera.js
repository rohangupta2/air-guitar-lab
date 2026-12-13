export const PIANO_CAMERA_BLACK_LIMIT = 0.54;
export const PIANO_CAMERA_BLACK_HALF_WIDTH = 0.23;

const CLOSE_PINCH = 0.34;
const OPEN_PINCH = 0.54;
const LOST_AFTER = 135;
const WRIST_RADIUS = 0.31;
const MIN_PALM = 0.034;

const distance = (a, b, aspect) => Math.hypot((a.x - b.x) * aspect, a.y - b.y);
const mirrored = ({ x, y }) => ({ x: 1 - x, y });

export function pianoCameraKey(x, y, whiteNotes = [], blackNotes = []) {
  if (!Number.isFinite(x) || !Number.isFinite(y) || x < 0 || x > 1 || y < 0 || y > 1 ||
      !whiteNotes.length) return null;
  const lane = x * whiteNotes.length;
  const seam = Math.round(lane);
  const black = blackNotes[seam - 1];
  if (black != null && y <= PIANO_CAMERA_BLACK_LIMIT &&
      Math.abs(lane - seam) <= PIANO_CAMERA_BLACK_HALF_WIDTH) return black;
  return whiteNotes[Math.min(whiteNotes.length - 1, Math.floor(lane))] ?? null;
}

function cameraHand(input, aspect) {
  const at = input?.points;
  const required = [at?.[0], at?.[4], at?.[5], at?.[8], at?.[9], at?.[17]];
  if (required.some(point => !Number.isFinite(point?.x) || !Number.isFinite(point?.y))) return undefined;
  const [wrist, thumb, firstKnuckle, index, palmCenter, lastKnuckle] = required;
  const palm = Math.max(distance(wrist, palmCenter, aspect),
    0.85 * distance(firstKnuckle, lastKnuckle, aspect));
  if (palm < MIN_PALM) return undefined;
  return {
    wrist: mirrored(wrist), tip: mirrored(index), side: input.handedness,
    separation: distance(thumb, index, aspect) / palm
  };
}

function matchHands(hands, tracks, aspect) {
  const candidates = [];
  for (const hand of hands) {
    for (const track of tracks) {
      const gap = distance(hand.wrist, track.wrist, aspect);
      if (gap > WRIST_RADIUS) continue;
      const differentSide = Boolean(hand.side && track.side && hand.side !== track.side);
      candidates.push({ hand, track, score: gap + (differentSide ? 0.17 : 0) });
    }
  }
  candidates.sort((a, b) => a.score - b.score);
  const assignments = new Map();
  const occupied = new Set();
  for (const { hand, track } of candidates) {
    if (assignments.has(hand) || occupied.has(track)) continue;
    assignments.set(hand, track);
    occupied.add(track);
  }
  return assignments;
}

function trackState(id, hand, time) {
  return {
    id, wrist: hand.wrist, tip: hand.tip, side: hand.side, separation: hand.separation,
    lastSeen: time, openFrames: 0, closedFrames: 0, armed: false, held: null
  };
}

export class PianoGestures {
  constructor({ onPress = () => {}, onRelease = () => {} } = {}) {
    this.onPress = onPress;
    this.onRelease = onRelease;
    this.tracks = new Map();
    this.nextId = 1;
    this.reset();
  }

  reset() {
    for (const track of this.tracks.values()) this.release(track);
    this.tracks.clear();
    this.lastTime = -Infinity;
    this.markers = [];
    this.range = undefined;
  }

  update(hands, time, { whiteNotes = [], blackNotes = [], aspect = 16 / 9 } = {}) {
    if (!Array.isArray(hands) || !Number.isFinite(time) || time <= this.lastTime) return this.markers;
    aspect = Number.isFinite(aspect) ? Math.max(0.45, Math.min(3, aspect)) : 16 / 9;
    const range = `${whiteNotes[0]}:${whiteNotes.length}`;
    if (this.range && this.range !== range) this.reset();
    this.range = range;
    this.lastTime = time;
    for (const [id, track] of this.tracks) {
      if (time - track.lastSeen <= LOST_AFTER) continue;
      this.release(track);
      this.tracks.delete(id);
    }

    const visible = hands.slice(0, 2).map(hand => cameraHand(hand, aspect)).filter(Boolean);
    const matches = matchHands(visible, [...this.tracks.values()], aspect);
    this.markers = visible.map(hand => {
      const track = matches.get(hand) ?? trackState(this.nextId++, hand, time);
      this.tracks.set(track.id, track);
      const elapsed = time - track.lastSeen;
      const weight = elapsed ? -Math.expm1(-elapsed / 22) : 1;
      track.tip.x += (hand.tip.x - track.tip.x) * weight;
      track.tip.y += (hand.tip.y - track.tip.y) * weight;
      track.wrist = hand.wrist;
      track.side = hand.side || track.side;
      track.lastSeen = time;
      const hovered = pianoCameraKey(track.tip.x, track.tip.y, whiteNotes, blackNotes);
      this.updatePinch(track, hand.separation, elapsed, hovered);
      track.separation = hand.separation;
      return { id: track.id, ...track.tip, midi: track.held ?? hovered, active: track.held !== null };
    });
    for (const track of this.tracks.values()) {
      if (track.lastSeen !== time) track.openFrames = track.closedFrames = 0;
    }
    return this.markers;
  }

  updatePinch(track, separation, elapsed, hovered) {
    if (!track.armed) {
      track.openFrames = separation >= OPEN_PINCH ? track.openFrames + 1 : 0;
      if (track.openFrames >= 2) {
        this.release(track);
        track.armed = true;
      }
      return;
    }
    if (separation > CLOSE_PINCH) {
      track.closedFrames = 0;
      return;
    }
    if (!track.closedFrames) {
      track.candidate = hovered;
      const speed = (track.separation - separation) / Math.max(16, elapsed);
      track.velocity = 0.62 + Math.max(0, Math.min(0.24, 24 * speed));
    }
    if (++track.closedFrames < 2) return;
    track.openFrames = track.closedFrames = 0;
    track.armed = false;
    track.held = track.candidate;
    if (track.held !== null) this.onPress(track.id, track.held, track.velocity);
  }

  release(track) {
    if (track.held === null) return;
    track.held = null;
    this.onRelease(track.id);
  }
}
