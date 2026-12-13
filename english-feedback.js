const numbers = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

export const ENGLISH_FINGERS = Object.freeze({
  1: "index finger",
  2: "middle finger",
  3: "ring finger",
  4: "little finger"
});

function spokenString(note) {
  return "string " + numbers[6 - note.string];
}

function placement(step) {
  return "On " + spokenString(step) + ", fret " + numbers[step.fret] +
    ", use your " + (ENGLISH_FINGERS[step.finger] ?? "finger") + ".";
}

export function englishPlacementSpeech({ kind, step } = {}) {
  if (kind === "done") return "Good placement. Pluck by the sound hole.";
  if (!step) return "";
  switch (kind) {
    case "place": return placement(step);
    case "wrong-finger": return "Right spot. " + placement(step);
    case "wrong-string": return "Try this string. " + placement(step);
    case "wrong-fret": return "Right string. " + placement(step);
    case "adjust": return "Move your fingertip a little closer to the green circle.";
    case "holding": return "Hold it there until the circle fills.";
    default: return "";
  }
}

export function englishPracticeSpeech({ type, target, direction, placed } = {}) {
  switch (type) {
    case "target":
    case "wrong-string":
    case "wrong-fret":
      if (!target) return "Play the highlighted string.";
      if (!target.fret) return "Pluck " + spokenString(target) + " without pressing it down.";
      if (placed) return "Now pluck " + spokenString(target) + ".";
      return placement(target) + " Then pluck that string.";
    case "wrong-direction":
      return direction === "up" ? "Start at the lower string and brush upward." :
        direction === "down" ? "Start at the upper string and brush downward." : "Strum in the direction of the arrow.";
    case "early": return "Wait a moment. Play on the next beat.";
    case "late": return "Listen for the next beat and play with it.";
    case "missed": return "That's okay. Catch the next beat.";
    default: return "";
  }
}

export function englishNoteText({ string, fret }) {
  return fret ? "string " + (6 - string) + ", fret " + fret : "open string " + (6 - string);
}

export function englishPlacementText(state) {
  const { kind, step } = state;
  if (!step) return state.done ? "Placement complete. Pluck the highlighted string." : "";
  const instruction = "Use your " + ENGLISH_FINGERS[step.finger] + " on " + englishNoteText(step) +
    ". Aim just before the fret wire.";
  switch (kind) {
    case "holding": return "Good spot. Keep your finger here until the circle fills.";
    case "adjust": return "Right string. Move your fingertip closer to the green circle.";
    case "wrong-finger": return "Right spot. " + instruction;
    case "wrong-string": return "Try the highlighted string. " + instruction;
    case "wrong-fret": return "Right string. " + instruction;
    default: return instruction;
  }
}

export function englishPracticeText({ type, note, remaining, offsetMs, accepted, direction }) {
  const next = remaining?.[0];
  const target = remaining?.find(item => item.string === note?.string) ?? next;
  const timing = Number.isFinite(offsetMs) ? Math.abs(offsetMs) + " ms " : "";
  switch (type) {
    case "correct": return "Good. That's the right note.";
    case "partial": return next ? "Good. Play " + remaining.map(englishNoteText).join(" and ") + " next." : "Good. Keep going.";
    case "wrong-string": return next ? "You played string " + (6 - note.string) + ". Try " + englishNoteText(next) + "." : "Play the highlighted string.";
    case "wrong-fret":
      return target?.fret ? "Right string. Place your finger on the highlighted fret " + target.fret + "." :
        "Lift your fretting finger, then pluck the open string.";
    case "wrong-direction":
      return direction === "up" ? "Brush from the lower string upward." : "Brush from the upper string downward.";
    case "early": return accepted ? "Right note, " + timing + "early." : "A little early. Wait for the beat.";
    case "late": return accepted ? "Right note, " + timing + "late." : "A little late. Play with the next beat.";
    case "missed": return "That beat passed. Follow the next highlighted note.";
    case "wait": return "Listen to the count-in. Start on the first beat.";
    case "extra": return next ? "That note already sounded. Try " + englishNoteText(next) + "." : "That phrase is finished. Wait for the next beat.";
    default: return "";
  }
}
