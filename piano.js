import { PianoAudio } from "./piano-audio.js?v=2.1.0";
import { PIANO_LESSONS, PIANO_LEVELS } from "./piano-lessons.js?v=2.1.0";
import { FIRST_PIANO_KEY, LAST_PIANO_KEY, octaveStarts, keyboardRange, lessonRange, octaveRange, placements } from "./piano-keyboard.js?v=2.1.0";
import { PianoGestures, PIANO_CAMERA_BLACK_LIMIT, PIANO_CAMERA_BLACK_HALF_WIDTH } from "./piano-camera.js?v=2.1.0";
import { pianoVoice, pianoVoiceText } from "./piano-voice.js?v=2.1.0";
import { HandCamera } from "./tracking.js?v=2.1.0";
import { VoiceCoach } from "./voice-coach.js?v=2.1.0";
import { setupInterfaceLanguage } from "./language.js?v=2.1.0";
import { platform } from "./platform.js?v=2.1.0";

const byId = id => document.getElementById(id);
const keyboard = byId("piano-keys");
const keyboardWrap = keyboard.closest(".piano-keyboard-wrap");
const keyboardView = byId("piano-keyboard-view");
const library = byId("piano-library");
const lessonList = byId("piano-lessons");
const levelPicker = byId("piano-level");
const settings = byId("settings-dialog");
const octave = byId("piano-octave");
const feedback = byId("piano-feedback");
const video = byId("piano-video");
const overlay = byId("piano-camera-overlay");
const overlayContext = overlay.getContext("2d");
const noteNames = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"];
const enharmonics = new Map([[1, "D♭"], [3, "E♭"], [6, "G♭"], [8, "A♭"], [10, "B♭"]]);
const shortcuts = "AWSEDFTGYHUJK";
const lowerShortcuts = "ZSXDCVGBHNJM";
const upperShortcuts = "Q2W3ER5T6Y7UI";
const storageKey = "airPianoLab";
const fingerNames = {
  hi: ["angoothe", "uske bagal wali ungli", "beech wali ungli", "ring finger", "chhoti ungli"],
  en: ["thumb", "index finger", "middle finger", "ring finger", "little finger"]
};
const translateShared = setupInterfaceLanguage();
const copy = Array.from(document.querySelectorAll("[data-en]"), element => [element, element.textContent]);
const audio = new PianoAudio();
const active = new Map();
const sustained = new Map();
const pointers = new Map();
const awarded = new Set();
const keys = new Map();
const keyLabels = new Map();
const shortcutByPitch = new Map();
const pitchByShortcut = new Map();
const handCells = new Map();
const curriculumButtons = [];
const blankFeedback = () => tr("Practice shuru karo, ya pehle khud keys bajao.", "Start practice, or try the keys first.");

let language = "hi";
let lessonIndex = 0;
let volume = 75;
let sustain = false;
let freePlay = false;
let viewPreference = "compact";
let lessonView = "compact";
let levelFilter = "all";
let octaveAnchor = 60;
let boardRange;
let cameraRange = octaveRange(60);
let mode = "idle";
let stepIndex = 0;
let feedbackMessage = blankFeedback;
let partial = new Set();
let partialAt = 0;
let wrongKey;
let wrongTimer;
let demoTimer;
let restTimer;
let stepCue;
let activity = 0;
let soundEpoch = 0;
let changed = false;
let voiceStatus = "off";
let tutoring = false;
let cameraState = "off";
let cameraDetail = "";
let cameraTips = [];

const tr = (hi, en) => language === "en" ? en : hi;
const lesson = () => PIANO_LESSONS[lessonIndex];
const note = midi => noteNames[midi % 12] + (Math.floor(midi / 12) - 1);
const noteLabel = midi => {
  const flat = enharmonics.get(midi % 12);
  return flat ? `${note(midi)} ${tr("ya", "or")} ${flat}${Math.floor(midi / 12) - 1}` : note(midi);
};
const noteGroup = step => step.notes.map(note).join(" + ");
const currentStep = () => ["practice", "demo"].includes(mode) ? lesson().steps[stepIndex] : undefined;
const shownStep = () => currentStep() ?? (freePlay || mode === "complete" ? undefined : lesson().steps[0]);
const handName = hand => hand === "left" ? tr("Baaya haath", "Left hand") : tr("Daaya haath", "Right hand");
const levelName = id => PIANO_LEVELS.find(level => level.id === id)?.title[language] ?? "";
const text = (id, value) => {
  const element = byId(id);
  if (element.textContent !== value) element.textContent = value;
};

const voice = new VoiceCoach({
  locale: () => language,
  recordings: line => pianoVoice(line, language),
  onState({ status }) {
    voiceStatus = status;
    renderVoice();
  }
});
voice.setEnabled(true);

function renderVoice() {
  text("piano-voice", tutoring ? tr("Tutor roko", "Stop tutor") : tr("Tutor shuru", "Start tutor"));
}

function setFeedback(message, kind = "neutral") {
  feedbackMessage = message;
  feedback.dataset.kind = kind;
  text("piano-feedback", message());
}

function updateKeys() {
  const expected = new Map(placements(shownStep()).map(target => [target.note, target]));
  const held = new Set(Array.from(active.values(), value => value.note));
  for (const [midi, button] of keys) {
    const target = expected.get(midi);
    button.dataset.target = String(Boolean(target));
    button.dataset.active = String(held.has(midi) || mode === "demo" && Boolean(target));
    button.dataset.wrong = String(wrongKey === midi);
    if (target) button.dataset.hand = target.hand;
    else delete button.dataset.hand;
    const keyLabel = target ? (target.hand === "left" ? tr("B", "L") : tr("D", "R")) + target.finger : "";
    if (keyLabels.get(midi).textContent !== keyLabel) keyLabels.get(midi).textContent = keyLabel;
    const label = target ? `${noteLabel(midi)}, ${handName(target.hand)}, ${tr("ungli", "finger")} ${target.finger}` : noteLabel(midi);
    if (button.getAttribute("aria-label") !== label) button.setAttribute("aria-label", label);
  }
  renderHands(expected, held);
  paintCamera();
}

function buildHandGuide() {
  for (const hand of ["left", "right"]) {
    const list = byId("piano-hand-" + hand).querySelector("ol");
    for (let finger = 1; finger <= 5; finger++) {
      const cell = document.createElement("li");
      cell.dataset.finger = String(finger);
      const number = document.createElement("span");
      number.className = "piano-finger-number";
      number.textContent = String(finger);
      const label = document.createElement("strong");
      label.className = "piano-finger-note";
      cell.append(number, label);
      list.append(cell);
      handCells.set(hand + finger, { cell, label, hand, finger });
    }
  }
}

function renderHands(expected, held) {
  const step = shownStep();
  byId("piano-hand-guide").hidden = !step;
  if (!step) return;
  const fingers = new Map(Array.from(expected.values(), target => [target.hand + target.finger, target.note]));
  const labelStep = `${stepIndex + 1}/${lesson().steps.length}`;
  const beats = step.beats === 1 ? tr("1 beat", "1 beat") : `${step.beats} beats`;
  text("piano-guide-step", step.notes.length ? tr(`Step ${labelStep} · ${beats}`, `Step ${labelStep} · ${beats}`) :
    tr(`Step ${labelStep} · ${beats} rukna hai`, `Step ${labelStep} · Rest for ${beats}`));
  byId("piano-hear-step").disabled = !step.notes.length || mode === "demo" || tutoring && mode === "idle";
  for (const [id, { cell, label, finger }] of handCells) {
    const midi = fingers.get(id);
    const target = midi !== undefined;
    cell.dataset.target = String(target);
    cell.dataset.hit = String(target && (held.has(midi) || partial.has(midi)));
    if (target) cell.dataset.note = String(midi);
    else delete cell.dataset.note;
    const name = target ? note(midi) : "—";
    if (label.textContent !== name) label.textContent = name;
    cell.setAttribute("aria-label", target ? `${fingerNames[language][finger - 1]}, ${name}` : fingerNames[language][finger - 1]);
  }
}

function desiredRange() {
  if (viewPreference === "full") return keyboardRange(FIRST_PIANO_KEY, LAST_PIANO_KEY);
  if (freePlay) return octaveRange(octaveAnchor);
  return lessonRange(lesson().steps.flatMap(step => step.notes));
}

function applyShortcuts() {
  shortcutByPitch.clear();
  pitchByShortcut.clear();
  const basic = boardRange.last - boardRange.first <= 12;
  const start = basic ? boardRange.first : Math.min(LAST_PIANO_KEY - 12, Math.max(boardRange.first, octaveAnchor));
  const register = basic ? shortcuts : lowerShortcuts + upperShortcuts;
  for (const [index, key] of Array.from(register).entries()) {
    const midi = start + index;
    if (keys.has(midi)) {
      shortcutByPitch.set(midi, key);
      pitchByShortcut.set(key, midi);
    }
  }
  for (const [midi, button] of keys) {
    const shortcut = shortcutByPitch.get(midi);
    button.querySelector("kbd").textContent = shortcut ?? "";
    if (shortcut) button.setAttribute("aria-keyshortcuts", shortcut);
    else button.removeAttribute("aria-keyshortcuts");
  }
}

function buildKeys() {
  const range = desiredRange();
  keyboardView.value = viewPreference;
  keyboardWrap.dataset.range = viewPreference;
  keyboardWrap.dataset.scroll = String(range.whiteNotes.length > 8);
  if (range.first === boardRange?.first && range.last === boardRange.last) {
    applyShortcuts();
    return;
  }
  boardRange = range;
  const { whiteNotes, blackNotes } = range;
  keys.clear();
  keyLabels.clear();
  keyboard.style.setProperty("--white-count", whiteNotes.length);
  const fragment = document.createDocumentFragment();
  for (let midi = range.first; midi <= range.last; midi++) {
    const white = whiteNotes.includes(midi);
    const index = white ? whiteNotes.indexOf(midi) : blackNotes.indexOf(midi);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "piano-key piano-key--" + (white ? "white" : "black");
    button.dataset.note = String(midi);
    button.style.setProperty("--key-index", index);
    const finger = document.createElement("span");
    finger.className = "piano-key-finger";
    const name = document.createElement("span");
    name.className = "piano-key-note";
    name.textContent = note(midi);
    const shortcut = document.createElement("kbd");
    shortcut.className = "piano-key-shortcut";
    button.append(finger, name);
    if (!white) {
      const alternate = document.createElement("span");
      alternate.className = "piano-key-alias";
      alternate.textContent = enharmonics.get(midi % 12);
      button.append(alternate);
    }
    button.append(shortcut);
    fragment.append(button);
    keys.set(midi, button);
    keyLabels.set(midi, finger);
  }
  keyboard.replaceChildren(fragment);
  applyShortcuts();
  updateKeys();
}

function showKeys(notes) {
  if (!notes.length || keyboardWrap.scrollWidth <= keyboardWrap.clientWidth) return;
  const first = keys.get(Math.min(...notes));
  const last = keys.get(Math.max(...notes));
  if (!first || !last) return;
  const bounds = keyboardWrap.getBoundingClientRect();
  const left = first.getBoundingClientRect().left - bounds.left;
  const right = last.getBoundingClientRect().right - bounds.left;
  if (left >= 0 && right <= bounds.width) return;
  const center = right - left <= bounds.width ? (left + right - bounds.width) / 2 : left - 8;
  keyboardWrap.scrollLeft += center;
}

function buildLibrary() {
  const fragment = document.createDocumentFragment();
  for (const [index, item] of PIANO_LESSONS.entries()) {
    const row = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.addEventListener("click", () => chooseLesson(index, true));
    curriculumButtons.push(button);
    row.append(button);
    fragment.append(row);
  }
  lessonList.replaceChildren(fragment);
}

function renderLevelPicker() {
  const choices = [{ id: "all", title: { hi: "Saare levels", en: "All levels" } }, ...PIANO_LEVELS];
  levelPicker.replaceChildren(...choices.map(({ id, title }) => new Option(title[language], id)));
  levelPicker.value = levelFilter;
}

function renderLesson() {
  const current = lesson();
  const level = levelName(current.level);
  text("piano-position", freePlay ? "" : tr(`${level} · Paath ${lessonIndex + 1} / ${PIANO_LESSONS.length}`,
    `${level} · Lesson ${lessonIndex + 1} / ${PIANO_LESSONS.length}`));
  text("piano-title", freePlay ? tr("Piano bajao", "Play piano") : current.title[language]);
  text("piano-explain", freePlay ? tr("A0 se C8 tak bajao. Jump to key se keyboard ka doosra hissa kholo.",
    "Play from A0 to C8. Use Jump to key to reach another register.") : current.explain[language]);
  text("piano-tip", current.tip[language]);
  text("piano-progress", tr(`${awarded.size} / ${PIANO_LESSONS.length} paath poore`, `${awarded.size} / ${PIANO_LESSONS.length} lessons completed`));
  for (const [index, button] of curriculumButtons.entries()) {
    const item = PIANO_LESSONS[index];
    const complete = awarded.has(item.id);
    button.textContent = (complete ? "✓ " : "") + item.title[language];
    button.parentElement.hidden = levelFilter !== "all" && item.level !== levelFilter;
    if (!freePlay && index === lessonIndex) button.setAttribute("aria-current", "true");
    else button.removeAttribute("aria-current");
  }
  for (const id of ["piano-tip-box", "piano-practice-controls", "piano-navigation", "piano-steps", "piano-flow"]) byId(id).hidden = freePlay;
  byId("piano-flow").hidden ||= !tutoring;
  byId("piano-prev").disabled = lessonIndex === 0;
  byId("piano-next").disabled = lessonIndex === PIANO_LESSONS.length - 1;
  byId("free-play").setAttribute("aria-pressed", String(freePlay));
  text("free-play", freePlay ? tr("Paath par jao", "Back to lessons") : "Free play");
  refreshRangeControls();
  const list = byId("piano-steps");
  const entries = current.steps.map(step => {
    const item = document.createElement("li");
    item.textContent = step.notes.length ? noteGroup(step) : tr("Ruko", "Rest");
    return item;
  });
  list.replaceChildren(...entries);
  renderMode();
}

function refreshRangeControls() {
  keyboardView.options[0].textContent = freePlay ? tr("Ek octave", "One octave") : tr("Paath ki keys", "Lesson range");
  octave.closest("label").hidden = !freePlay && viewPreference !== "full";
  octave.value = String(octaveAnchor);
  text("piano-input-hint", keyboardWrap.dataset.scroll === "true" ?
    tr("Keys par swipe se keyboard aage peeche karo. Note bajane ke liye tap karo.",
      "Swipe across the keyboard to move, or tap a key to play.") :
    tr("Key dabao ya dikhaye gaye keyboard shortcuts use karo.", "Tap a key or use the displayed keyboard shortcuts."));
}

function followStage(step) {
  const pitches = step?.notes ?? [];
  cameraRange = pitches.length ? lessonRange(pitches) : octaveRange(octaveAnchor);
  if (cameraRange.whiteNotes.length > 15) {
    const start = Math.floor(Math.min(...pitches) / 12) * 12;
    cameraRange = octaveRange(Math.max(FIRST_PIANO_KEY, start));
  }
  if (pitches.length && pitches.some(midi => !shortcutByPitch.has(midi)) && boardRange.last - boardRange.first > 12) {
    octaveAnchor = Math.min(96, Math.max(FIRST_PIANO_KEY, Math.floor(Math.min(...pitches) / 12) * 12));
    octave.value = String(octaveAnchor);
    applyShortcuts();
  }
  showKeys(pitches);
  text("piano-camera-range", tr(
    `Camera mein ${note(cameraRange.first)}–${note(cameraRange.last)} ki keys hain. Baaki keys ko screen par tap karo.`,
    `The camera grid covers ${note(cameraRange.first)}–${note(cameraRange.last)}. Tap the keyboard for notes outside the grid.`
  ));
}

function renderMode() {
  text("piano-practice", mode === "practice" ? tr("Practice roko", "Stop practice") :
    mode === "complete" ? tr("Phir practice karo", "Practice again") : tr("Practice shuru", "Start practice"));
  text("piano-demo", mode === "demo" ? tr("Demo roko", "Stop demo") : tr("Demo suno", "Play demo"));
  const flow = byId("piano-flow");
  flow.hidden = !tutoring;
  const phase = mode === "idle" ? "explain" : mode;
  for (const item of flow.children) {
    if (item.dataset.flow === phase) item.setAttribute("aria-current", "step");
    else item.removeAttribute("aria-current");
  }
  for (const [index, item] of Array.from(byId("piano-steps").children).entries()) {
    if (currentStep() && index === stepIndex) {
      item.setAttribute("aria-current", "step");
      const list = item.parentElement;
      const left = item.offsetLeft - list.firstElementChild.offsetLeft;
      if (left + item.offsetWidth > list.clientWidth + list.scrollLeft || left < list.scrollLeft) {
        list.scrollLeft = left;
      }
    } else item.removeAttribute("aria-current");
  }
  followStage(shownStep());
  updateKeys();
}

function instruction() {
  const step = lesson().steps[stepIndex];
  const count = `${stepIndex + 1}/${lesson().steps.length}`;
  if (!step.notes.length) return tr(`${count} · ${step.beats} beat tak koi key mat bajao.`,
    `${count} · Rest for ${step.beats} ${step.beats === 1 ? "beat" : "beats"}.`);
  const targets = placements(step);
  const byHand = ["left", "right"].map(hand => {
    const fingers = targets.filter(target => target.hand === hand);
    if (!fingers.length) return "";
    return `${handName(hand)} · ${fingers.map(target => `${note(target.note)} (${fingerNames[language][target.finger - 1]})`).join(", ")}`;
  }).filter(Boolean);
  return `${count} · ${byHand.join(" / ")}${step.notes.length > 1 ? tr(" · Saath bajao", " · Play together") : ""}`;
}

function save() {
  changed = true;
  void platform.saveProgress(storageKey, { language, lesson: lesson().id, volume, sustain, completed: [...awarded] }).catch(() => {});
}

function stopNotes() {
  soundEpoch++;
  active.clear();
  sustained.clear();
  pointers.clear();
  audio.stopAll();
}

function stopActivity() {
  activity++;
  clearTimeout(demoTimer);
  clearTimeout(wrongTimer);
  clearTimeout(restTimer);
  gestures.reset();
  stopNotes();
  tutoring = false;
  voice.stop();
  renderVoice();
  partial.clear();
  stepCue = undefined;
  wrongKey = undefined;
  stepIndex = 0;
  mode = "idle";
  renderMode();
}

function chooseLesson(index, focus = false) {
  if (!PIANO_LESSONS[index]) return;
  stopActivity();
  lessonIndex = index;
  if (levelFilter !== "all" && levelFilter !== lesson().level) {
    levelFilter = lesson().level;
    levelPicker.value = levelFilter;
  }
  freePlay = false;
  viewPreference = lessonView;
  octaveAnchor = lessonRange(lesson().steps.flatMap(step => step.notes)).first;
  buildKeys();
  renderLesson();
  setFeedback(blankFeedback);
  save();
  if (focus) {
    if (narrow.matches) library.open = false;
    byId("piano-title").focus({ preventScroll: true });
  }
}

function grade(midi) {
  if (mode !== "practice") return;
  const target = currentStep();
  clearTimeout(wrongTimer);
  wrongKey = undefined;
  if (!target.notes.includes(midi)) {
    partial.clear();
    wrongKey = midi;
    setFeedback(target.notes.length ? () => tr(`${note(midi)} baji. Ab ${noteGroup(target)} try karo.`,
      `You played ${note(midi)}. Try ${noteGroup(target)}.`) : instruction, "wrong");
    if (tutoring && target.notes.length) speakCue("try-marked-key");
    wrongTimer = setTimeout(() => {
      wrongKey = undefined;
      setFeedback(instruction);
      updateKeys();
    }, 1100);
    return;
  }
  const now = performance.now();
  const spaceToPlay = keyboardWrap.scrollWidth > keyboardWrap.clientWidth ? 2200 : 1050;
  if (now - partialAt > spaceToPlay) partial.clear();
  if (!partial.size) partialAt = now;
  partial.add(midi);
  if (partial.size < target.notes.length) {
    const remaining = target.notes.filter(value => !partial.has(value)).map(note).join(" + ");
    setFeedback(() => tr(`Sahi! Ab ${remaining} bhi bajao.`, `Good. Add ${remaining}.`), "correct");
    return;
  }
  partial.clear();
  advancePractice();
}

function showPracticeStep(kind = "neutral") {
  renderMode();
  setFeedback(instruction, kind);
  const step = currentStep();
  if (!step) return;
  if (tutoring) {
    const hands = new Set(placements(step).map(target => target.hand));
    const cue = !step.notes.length ? "rest" : hands.size > 1 ? "both-hands" : hands.has("left") ? "left-hand-first" : "right-hand-first";
    if (cue !== stepCue) {
      stepCue = cue;
      speakCue(cue);
    }
  }
  if (step.notes.length) return;
  const run = activity;
  const index = stepIndex;
  restTimer = setTimeout(() => {
    if (run === activity && mode === "practice" && stepIndex === index) advancePractice();
  }, step.beats * 60000 / lesson().bpm);
}

function bringKeyboardIntoView() {
  if (!narrow.matches) return;
  const rect = keyboardWrap.getBoundingClientRect();
  if (rect.bottom <= innerHeight && rect.top > 0) return;
  byId("piano-instrument-title").scrollIntoView({
    block: "start",
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
  });
}

function advancePractice() {
  clearTimeout(wrongTimer);
  wrongKey = undefined;
  stepIndex++;
  if (stepIndex >= lesson().steps.length) {
    mode = "complete";
    awarded.add(lesson().id);
    save();
    renderLesson();
    setFeedback(() => tr("Paath poora! Yahi phir bajao ya agla paath kholo.", "Lesson complete. Play it again or open the next lesson."), "correct");
    if (tutoring) {
      tutoring = false;
      renderVoice();
      renderMode();
      speakCue("lesson-finished");
    }
  } else {
    showPracticeStep("correct");
  }
}

function audioError() {
  setFeedback(() => tr("Piano audio load nahi hua. Ek key phir dabao.", "Piano audio could not load. Press a key to retry."), "wrong");
}

function sustainNote(midi, damp) {
  sustained.get(midi)?.();
  sustained.set(midi, damp);
}

function attack(id, midi, velocity = .8) {
  if (!keys.has(midi) || active.has(id) || mode === "demo") return;
  const entry = { note: midi };
  const epoch = soundEpoch;
  active.set(id, entry);
  grade(midi);
  updateKeys();
  const play = () => {
    if (epoch !== soundEpoch) return;
    const held = active.get(id) === entry;
    const release = audio.play(midi, { velocity, duration: held || sustain ? undefined : .16 });
    if (!release) return;
    if (held) entry.release = release;
    else if (sustain) sustainNote(midi, release);
  };
  if (audio.samples && audio.context.state === "running") play();
  else void audio.unlock().then(play).catch(() => { if (epoch === soundEpoch) audioError(); });
}

function release(id) {
  const entry = active.get(id);
  if (!entry) return;
  active.delete(id);
  if (entry.release) {
    if (sustain) sustainNote(entry.note, entry.release);
    else entry.release();
  }
  updateKeys();
}

function togglePractice() {
  const wasPracticing = mode === "practice";
  stopActivity();
  if (wasPracticing) {
    setFeedback(blankFeedback);
    return;
  }
  mode = "practice";
  showPracticeStep();
  bringKeyboardIntoView();
}

function demo() {
  const wasDemo = mode === "demo";
  stopActivity();
  if (wasDemo) {
    setFeedback(blankFeedback);
    return;
  }
  playDemo();
}

function playDemo() {
  const run = activity;
  const current = lesson();
  const bpm = current.bpm * Number(byId("piano-demo-speed").value);
  mode = "demo";
  const demoHint = () => tr(`Dhyaan se suno · ${Math.round(bpm)} BPM`, `Listen to the demo · ${Math.round(bpm)} BPM`);
  setFeedback(demoHint);
  renderMode();
  bringKeyboardIntoView();
  void audio.unlock().then(() => {
    if (run !== activity) return;
    const beat = 60 / bpm;
    function queue(index, when) {
      demoTimer = setTimeout(() => {
        if (run !== activity) return;
        const step = current.steps[index];
        if (!step) {
          mode = tutoring ? "practice" : "idle";
          stepIndex = 0;
          if (tutoring) showPracticeStep();
          else {
            renderMode();
            setFeedback(() => tr("Demo poora. Ab practice karke khud bajao.", "Demo complete. Start practice to play it yourself."));
          }
          return;
        }
        stepIndex = index;
        for (const midi of step.notes) audio.play(midi, { duration: step.beats * beat * .84 });
        renderMode();
        setFeedback(step.notes.length ? demoHint : instruction);
        queue(index + 1, when + step.beats * beat);
      }, Math.max(0, (when - audio.currentTime) * 1000));
    }
    queue(0, audio.currentTime + .055);
  }).catch(() => {
    if (run !== activity) return;
    stopActivity();
    audioError();
  });
}

function renderCamera() {
  const on = ["starting", "loading", "ready"].includes(cameraState);
  byId("piano-camera-panel").hidden = cameraState === "off";
  byId("piano-camera-frame").hidden = cameraState !== "ready";
  byId("piano-camera-hint").hidden = cameraState !== "ready";
  byId("piano-camera-status").dataset.state = cameraState;
  text("piano-camera", on ? tr("Camera band karo", "Turn camera off") : tr("Camera on karo", "Turn camera on"));
  const labels = {
    starting: () => tr("Camera khul raha hai.", "Starting camera."),
    loading: () => tr("Hand tracking load ho rahi hai.", "Loading hand tracking."),
    ready: () => tr("Hand tracking chalu hai. Camera frames isi device par rehte hain.", "Hand tracking is on. Camera frames stay on this device."),
    error: () => tr(cameraDetail.startsWith("Allow") ? "Browser mein camera ki permission do, phir try karo." :
      "Camera nahi chala. Keys dabaa kar bhi piano baja sakte ho.", cameraDetail || "Camera could not start. Tap the keys to keep playing.")
  };
  text("piano-camera-status", labels[cameraState]?.() ?? "");
}

const gestures = new PianoGestures({
  onPress(id, midi, velocity) { attack("camera:" + id, midi, velocity); },
  onRelease(id) { release("camera:" + id); }
});
const camera = new HandCamera(video, {
  onFrame(hands, now) {
    if (cameraState !== "ready") return;
    cameraTips = gestures.update(hands, now, { ...cameraRange, aspect: video.videoWidth / video.videoHeight });
    paintCamera();
  },
  onState(state, detail = "") {
    cameraState = state;
    cameraDetail = detail;
    if (state !== "ready") {
      gestures.reset();
      cameraTips = [];
    }
    renderCamera();
    paintCamera();
  }
});

function paintCamera() {
  if (cameraState !== "ready") return;
  const width = overlay.clientWidth;
  const height = overlay.clientHeight;
  if (!width || !height) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  if (overlay.width !== Math.round(width * dpr) || overlay.height !== Math.round(height * dpr)) {
    overlay.width = Math.round(width * dpr);
    overlay.height = Math.round(height * dpr);
  }
  const ctx = overlayContext;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);
  const { whiteNotes, blackNotes } = cameraRange;
  const keyWidth = width / whiteNotes.length;
  const limit = height * PIANO_CAMERA_BLACK_LIMIT;
  const expected = new Map(placements(shownStep()).map(placement => [placement.note, placement.hand]));
  const color = (midi, ordinary, left, right) => expected.get(midi) === "left" ? left :
    expected.get(midi) === "right" ? right : ordinary;
  ctx.font = "600 12px system-ui";
  ctx.textAlign = "center";
  for (const [index, midi] of whiteNotes.entries()) {
    const x = index * keyWidth;
    ctx.fillStyle = color(midi, "#17232b18", "#d4904b77", "#4b8fe06b");
    ctx.fillRect(x, 0, keyWidth, height);
    ctx.strokeStyle = "#ffffffaa";
    ctx.strokeRect(x, 0, keyWidth, height);
    ctx.fillStyle = "#151c27cc";
    ctx.fillRect(x + 2, height - 23, keyWidth - 4, 21);
    ctx.fillStyle = "#ffffff";
    ctx.fillText(note(midi), x + keyWidth / 2, height - 8);
  }
  for (const [index, midi] of blackNotes.entries()) {
    if (midi === null) continue;
    const x = (index + 1) * keyWidth;
    const half = keyWidth * PIANO_CAMERA_BLACK_HALF_WIDTH;
    ctx.fillStyle = color(midi, "#191921a8", "#835b36cb", "#285fa0bb");
    ctx.fillRect(x - half, 0, half * 2, limit);
    ctx.strokeRect(x - half, 0, half * 2, limit);
    ctx.fillStyle = "#ffffff";
    ctx.fillText(note(midi), x, limit - 8);
  }
  for (const tip of cameraTips) {
    ctx.beginPath();
    ctx.arc(tip.x * width, tip.y * height, tip.active ? 9 : 6, 0, 2 * Math.PI);
    ctx.fillStyle = tip.active ? "#9fe0b5" : "#b6d8ff";
    ctx.fill();
    ctx.strokeStyle = "#152235";
    ctx.stroke();
  }
}

function renderLanguage() {
  translateShared(language);
  for (const [element, original] of copy) element.textContent = language === "en" ? element.dataset.en : original;
  renderLevelPicker();
  renderLesson();
  renderCamera();
  renderVoice();
  text("piano-feedback", feedbackMessage());
}

function changeLanguage(value) {
  if (language === value) return;
  if (tutoring) {
    stopActivity();
    setFeedback(blankFeedback);
  } else voice.stop();
  language = value;
  renderLanguage();
  save();
}

function noteAt(target) {
  const key = target?.closest(".piano-key");
  return key && keyboard.contains(key) ? Number(key.dataset.note) : undefined;
}

keyboard.addEventListener("pointerdown", event => {
  const midi = noteAt(event.target);
  if (midi === undefined || event.button !== 0) return;
  const scrollTouch = event.pointerType === "touch" && keyboardWrap.scrollWidth > keyboardWrap.clientWidth;
  const pending = scrollTouch || event.pointerType !== "mouse" && audio.context?.state !== "running";
  pointers.set(event.pointerId, { midi, pending, scrollTouch, x: event.clientX, cancelled: false });
  keyboard.setPointerCapture(event.pointerId);
  if (!pending) attack("pointer:" + event.pointerId, midi, event.pressure > .15 ? .57 + event.pressure * .4 : .78);
});
keyboard.addEventListener("pointermove", event => {
  const tracked = pointers.get(event.pointerId);
  if (!tracked) return;
  if (tracked.scrollTouch) {
    tracked.cancelled ||= Math.abs(event.clientX - tracked.x) > 10;
    return;
  }
  const midi = noteAt(document.elementFromPoint(event.clientX, event.clientY));
  if (midi === tracked.midi) return;
  release("pointer:" + event.pointerId);
  tracked.midi = midi;
  if (!tracked.pending && midi !== undefined) attack("pointer:" + event.pointerId, midi);
});
for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
  keyboard.addEventListener(type, event => {
    const tracked = pointers.get(event.pointerId);
    if (!tracked) return;
    const id = "pointer:" + event.pointerId;
    pointers.delete(event.pointerId);
    if (type === "pointerup" && tracked.pending && !tracked.cancelled && tracked.midi !== undefined) attack(id, tracked.midi);
    release(id);
  });
}
keyboard.addEventListener("click", event => {
  if (event.detail !== 0) return;
  const midi = noteAt(event.target);
  if (midi === undefined) return;
  const id = "accessible:" + midi;
  attack(id, midi);
  setTimeout(() => release(id), 220);
});
document.addEventListener("keydown", event => {
  if (event.defaultPrevented || event.repeat || event.ctrlKey || event.metaKey || event.altKey ||
      settings.open || event.target.closest?.("input, select, textarea, [contenteditable]")) return;
  const midi = pitchByShortcut.get(event.key.toUpperCase());
  if (midi === undefined) return;
  event.preventDefault();
  attack("key:" + event.code, midi);
});
document.addEventListener("keyup", event => release("key:" + event.code));
window.addEventListener("blur", () => {
  for (const id of active.keys()) if (!id.startsWith("camera:")) release(id);
  pointers.clear();
});

byId("piano-practice").addEventListener("click", togglePractice);
byId("piano-demo").addEventListener("click", demo);
byId("piano-hear-step").addEventListener("click", () => {
  const step = shownStep();
  if (!step?.notes.length) return;
  const run = activity;
  void audio.unlock().then(() => {
    if (run !== activity || step !== shownStep()) return;
    for (const midi of step.notes) audio.play(midi, { duration: Math.min(1.6, step.beats * 60 / lesson().bpm) });
  }).catch(audioError);
});

function speakCue(id) {
  const line = pianoVoiceText(id, language);
  if (line && voiceStatus !== "speaking" && voiceStatus !== "loading") void voice.say(line, { key: language + ":" + id });
}

byId("piano-voice").addEventListener("click", () => {
  const wasTutoring = tutoring;
  stopActivity();
  if (wasTutoring) {
    setFeedback(blankFeedback);
    return;
  }
  tutoring = true;
  renderVoice();
  renderMode();
  setFeedback(() => tr("Pehle suno. Phir demo aur practice apne aap shuru hogi.", "Listen first. The demo and practice will follow automatically."));
  const run = activity;
  const current = lesson();
  const line = pianoVoiceText(current.id, language) || current.explain[language];
  // Both audio contexts must ask for playback during the same user gesture.
  const ready = audio.unlock();
  const explanation = voice.say(line, { key: language + ":" + current.id, force: true });
  void Promise.all([ready, explanation]).then(() => {
    if (run === activity) playDemo();
  }).catch(() => {
    if (run === activity) {
      stopActivity();
      audioError();
    }
  });
});
byId("piano-prev").addEventListener("click", () => chooseLesson(lessonIndex - 1));
byId("piano-next").addEventListener("click", () => chooseLesson(lessonIndex + 1));
levelPicker.addEventListener("change", () => {
  levelFilter = levelPicker.value;
  if (levelFilter !== "all" && lesson().level !== levelFilter) {
    chooseLesson(PIANO_LESSONS.findIndex(item => item.level === levelFilter));
  } else renderLesson();
});
byId("language-hi").addEventListener("click", () => changeLanguage("hi"));
byId("language-en").addEventListener("click", () => changeLanguage("en"));
byId("free-play").addEventListener("click", () => {
  stopActivity();
  freePlay = !freePlay;
  viewPreference = freePlay ? "full" : lessonView;
  octaveAnchor = freePlay ? 60 : lessonRange(lesson().steps.flatMap(step => step.notes)).first;
  buildKeys();
  renderLesson();
  if (freePlay) showKeys([octaveAnchor]);
  setFeedback(freePlay ? () => tr("Koi bhi key dabao.", "Play any key.") : blankFeedback);
});
keyboardView.addEventListener("change", () => {
  gestures.reset();
  stopNotes();
  viewPreference = keyboardView.value;
  if (!freePlay) lessonView = viewPreference;
  buildKeys();
  refreshRangeControls();
  followStage(shownStep());
  if (!shownStep()) showKeys([octaveAnchor]);
  updateKeys();
});
octave.addEventListener("change", () => {
  const selected = Number(octave.value);
  if (!octaveStarts.includes(selected)) return;
  stopNotes();
  gestures.reset();
  octaveAnchor = selected;
  buildKeys();
  followStage(null);
  showKeys([octaveAnchor]);
  updateKeys();
});
byId("piano-camera").addEventListener("click", () => {
  if (["starting", "loading", "ready"].includes(cameraState)) camera.stop();
  else {
    void audio.unlock().catch(audioError);
    void camera.start();
  }
});
video.addEventListener("resize", () => {
  if (video.videoWidth && video.videoHeight) byId("piano-camera-frame").style.aspectRatio = `${video.videoWidth} / ${video.videoHeight}`;
  paintCamera();
});
byId("settings-open").addEventListener("click", () => settings.showModal());
byId("settings-close").addEventListener("click", () => settings.close());
byId("piano-volume").addEventListener("input", event => {
  volume = Number(event.target.value);
  audio.setVolume(volume / 100);
  save();
});
byId("piano-sustain").addEventListener("change", event => {
  sustain = event.target.checked;
  if (!sustain) {
    for (const damp of sustained.values()) damp();
    sustained.clear();
  }
  save();
});
window.addEventListener("pagehide", () => {
  camera.stop();
  stopActivity();
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    camera.stop();
    stopActivity();
    setFeedback(blankFeedback);
  }
});

const narrow = matchMedia("(max-width: 780px)");
library.open = !narrow.matches;
document.title = "Piano | Air Guitar Lab";
text("studio-build", "v" + platform.version);
octave.replaceChildren(...octaveStarts.map(midi => new Option(note(midi), String(midi))));
buildLibrary();
buildHandGuide();
buildKeys();
renderLanguage();
void audio.preload().catch(() => {});
void Promise.allSettled([platform.loadProgress(storageKey), platform.loadProgress("airGuitarLab")]).then(([piano, guitar]) => {
  if (changed) return;
  const saved = piano.value;
  const locale = saved?.language ?? guitar.value?.settings?.language;
  if (["hi", "en"].includes(locale)) language = locale;
  const index = PIANO_LESSONS.findIndex(item => item.id === saved?.lesson);
  if (index >= 0) lessonIndex = index;
  octaveAnchor = lessonRange(lesson().steps.flatMap(step => step.notes)).first;
  if (Array.isArray(saved?.completed)) {
    for (const item of PIANO_LESSONS) if (saved.completed.includes(item.id)) awarded.add(item.id);
  }
  if (Number.isFinite(saved?.volume)) volume = Math.max(0, Math.min(100, saved.volume));
  sustain = saved?.sustain === true;
  byId("piano-volume").value = String(volume);
  byId("piano-sustain").checked = sustain;
  audio.setVolume(volume / 100);
  buildKeys();
  renderLanguage();
});
