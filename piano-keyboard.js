export const FIRST_PIANO_KEY = 21;
export const LAST_PIANO_KEY = 108;
export const octaveStarts = [FIRST_PIANO_KEY, ...Array.from({ length: 8 }, (_, index) => 24 + index * 12)];

const whites = new Set([0, 2, 4, 5, 7, 9, 11]);

export function keyboardRange(first, last) {
  const whiteNotes = [];
  const blackNotes = [];
  for (let midi = first; midi <= last; midi++) {
    if (whites.has(midi % 12)) whiteNotes.push(midi);
  }
  for (let i = 0; i < whiteNotes.length - 1; i++) {
    blackNotes.push(whiteNotes[i + 1] - whiteNotes[i] === 2 ? whiteNotes[i] + 1 : null);
  }
  return { first, last, whiteNotes, blackNotes };
}

export function lessonRange(notes) {
  if (!notes.length) return keyboardRange(60, 72);
  const first = Math.max(FIRST_PIANO_KEY, Math.floor(Math.min(...notes) / 12) * 12);
  const last = Math.min(LAST_PIANO_KEY, Math.max(first + 12, Math.ceil(Math.max(...notes) / 12) * 12));
  return keyboardRange(first, last);
}

export function octaveRange(start) {
  if (start === FIRST_PIANO_KEY) return keyboardRange(FIRST_PIANO_KEY, 36);
  if (start === LAST_PIANO_KEY) return keyboardRange(96, LAST_PIANO_KEY);
  return keyboardRange(start, start + 12);
}

export function placements(step) {
  return step?.notes.map((note, index) => ({
    note,
    hand: step.hands?.[index] ?? step.hand ?? "right",
    finger: step.fingers[index]
  })) ?? [];
}
