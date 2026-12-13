import { PianoAudio } from "./piano-audio.js?v=2.0.0";
import { PIANO_LESSONS } from "./piano-lessons.js?v=2.0.0";
import { PianoGestures, PIANO_CAMERA_BLACK_LIMIT, PIANO_CAMERA_BLACK_HALF_WIDTH } from "./piano-camera.js?v=2.0.0";
import { pianoVoice, pianoVoiceText } from "./piano-voice.js?v=2.0.0";
import { HandCamera } from "./tracking.js?v=2.0.0";
import { VoiceCoach } from "./voice-coach.js?v=2.0.0";
import { setupInterfaceLanguage } from "./language.js?v=2.0.0";
import { platform } from "./platform.js?v=2.0.0";

const byId = id => document.getElementById(id);
const keyboard = byId("piano-keys");
const library = byId("piano-library");
const lessonList = byId("piano-lessons");
const settings = byId("settings-dialog");
const octave = byId("piano-octave");
const feedback = byId("piano-feedback");
const video = byId("piano-video");
const overlay = byId("piano-camera-overlay");
const overlayContext = overlay.getContext("2d");
const noteNames = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"];
const whiteOffsets = [0, 2, 4, 5, 7, 9, 11, 12];
const blackOffsets = [1, 3, null, 6, 8, 10, null];
const shortcuts = "AWSEDFTGYHUJK";
const storageKey = "airPianoLab";
const fingerNames = {
  hi: ["angoothe", "pehli ungli", "beech wali ungli", "anangika", "chhoti ungli"],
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
const curriculumButtons = [];
const blankFeedback = () => tr("Practice shuru karo, ya pehle khud keys bajao.", "Start practice, or try the keys first.");

let language = "hi";
let lessonIndex = 0;
let volume = 75;
let sustain = false;
let freePlay = false;
let base = 60;
let whiteNotes = [];
let blackNotes = [];
let mode = "idle";
let stepIndex = 0;
let feedbackMessage = blankFeedback;
let partial = new Set();
let partialAt = 0;
let wrongKey;
let wrongTimer;
let demoTimer;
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
const noteGroup = step => step.notes.map(note).join(" + ");
const currentStep = () => ["practice", "demo"].includes(mode) ? lesson().steps[stepIndex] : undefined;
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
  const step = currentStep();
  const held = new Set(Array.from(active.values(), value => value.note));
  for (const [midi, button] of keys) {
    const at = step?.notes.indexOf(midi) ?? -1;
    const finger = at < 0 ? "" : String(step.fingers[at]);
    button.dataset.target = String(at >= 0);
    button.dataset.active = String(held.has(midi) || mode === "demo" && at >= 0);
    button.dataset.wrong = String(wrongKey === midi);
    keyLabels.get(midi).textContent = finger;
    button.setAttribute("aria-label", finger ? tr(note(midi) + ", ungli " + finger, note(midi) + ", finger " + finger) : note(midi));
  }
  paintCamera();
}

function buildKeys() {
  whiteNotes = whiteOffsets.map(offset => base + offset);
  blackNotes = blackOffsets.map(offset => offset === null ? null : base + offset);
  keys.clear();
  keyLabels.clear();
  keyboard.style.setProperty("--white-count", whiteNotes.length);
  const fragment = document.createDocumentFragment();
  for (let midi = base; midi <= base + 12; midi++) {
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
    shortcut.textContent = shortcuts[midi - base];
    button.setAttribute("aria-keyshortcuts", shortcut.textContent);
    button.append(finger, name, shortcut);
    fragment.append(button);
    keys.set(midi, button);
    keyLabels.set(midi, finger);
  }
  keyboard.replaceChildren(fragment);
  updateKeys();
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

function renderLesson() {
  const current = lesson();
  text("piano-position", freePlay ? "" : tr(`Paath ${lessonIndex + 1} / ${PIANO_LESSONS.length}`, `Lesson ${lessonIndex + 1} / ${PIANO_LESSONS.length}`));
  text("piano-title", freePlay ? tr("Piano bajao", "Play piano") : current.title[language]);
  text("piano-explain", freePlay ? tr("Keys bajao aur apni dhun banao. Octave badal kar gehri aur oonchi awaazein suno.",
    "Play the keys and make your own tune. Change octaves to try lower and higher notes.") : current.explain[language]);
  text("piano-tip", current.tip[language]);
  text("piano-progress", tr(`${awarded.size} / ${PIANO_LESSONS.length} paath poore`, `${awarded.size} / ${PIANO_LESSONS.length} lessons completed`));
  for (const [index, button] of curriculumButtons.entries()) {
    const item = PIANO_LESSONS[index];
    const complete = awarded.has(item.id);
    button.textContent = (complete ? "✓ " : "") + item.title[language];
    if (!freePlay && index === lessonIndex) button.setAttribute("aria-current", "true");
    else button.removeAttribute("aria-current");
  }
  for (const id of ["piano-tip-box", "piano-practice-controls", "piano-navigation", "piano-steps"]) byId(id).hidden = freePlay;
  byId("piano-prev").disabled = lessonIndex === 0;
  byId("piano-next").disabled = lessonIndex === PIANO_LESSONS.length - 1;
  byId("free-play").setAttribute("aria-pressed", String(freePlay));
  text("free-play", freePlay ? tr("Paath par jao", "Back to lessons") : "Free play");
  octave.disabled = !freePlay;
  octave.closest("label").hidden = !freePlay;
  const list = byId("piano-steps");
  const entries = current.steps.map(step => {
    const item = document.createElement("li");
    item.textContent = noteGroup(step);
    return item;
  });
  list.replaceChildren(...entries);
  renderMode();
}

function renderMode() {
  text("piano-practice", mode === "practice" ? tr("Practice roko", "Stop practice") :
    mode === "complete" ? tr("Phir practice karo", "Practice again") : tr("Practice shuru", "Start practice"));
  text("piano-demo", mode === "demo" ? tr("Demo roko", "Stop demo") : tr("Demo suno", "Play demo"));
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
  updateKeys();
}

function instruction() {
  const step = lesson().steps[stepIndex];
  const fingers = step.fingers.map(finger => fingerNames[language][finger - 1]).join(tr(" aur ", " and "));
  const hand = step.hand === "left" ? tr("Baayein haath", "Left hand") : tr("Daayein haath", "Right hand");
  const count = `${stepIndex + 1}/${lesson().steps.length}`;
  return tr(`${count} · ${hand} ki ${fingers} se ${noteGroup(step)} bajao.`,
    `${count} · ${hand}. Play ${noteGroup(step)} with your ${fingers}.`);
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
  gestures.reset();
  stopNotes();
  tutoring = false;
  voice.stop();
  renderVoice();
  partial.clear();
  wrongKey = undefined;
  stepIndex = 0;
  mode = "idle";
  renderMode();
}

function chooseLesson(index, focus = false) {
  if (!PIANO_LESSONS[index]) return;
  stopActivity();
  lessonIndex = index;
  freePlay = false;
  resetOctave();
  renderLesson();
  setFeedback(blankFeedback);
  save();
  if (focus) {
    if (narrow.matches) library.open = false;
    byId("piano-title").focus({ preventScroll: true });
  }
}

function resetOctave() {
  if (base === 60) return;
  base = 60;
  octave.value = "60";
  gestures.reset();
  buildKeys();
}

function grade(midi) {
  if (mode !== "practice") return;
  const target = currentStep();
  clearTimeout(wrongTimer);
  wrongKey = undefined;
  if (!target.notes.includes(midi)) {
    partial.clear();
    wrongKey = midi;
    setFeedback(() => tr(`${note(midi)} baji. Ab ${noteGroup(target)} try karo.`,
      `You played ${note(midi)}. Try ${noteGroup(target)}.`), "wrong");
    if (tutoring) speakCue("try-marked-key");
    wrongTimer = setTimeout(() => {
      wrongKey = undefined;
      setFeedback(instruction);
      updateKeys();
    }, 1100);
    return;
  }
  const now = performance.now();
  if (now - partialAt > 950) partial.clear();
  if (!partial.size) partialAt = now;
  partial.add(midi);
  if (partial.size < target.notes.length) {
    const remaining = target.notes.filter(value => !partial.has(value)).map(note).join(" + ");
    setFeedback(() => tr(`Sahi! Ab ${remaining} bhi bajao.`, `Good. Add ${remaining}.`), "correct");
    return;
  }
  partial.clear();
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
      speakCue("lesson-finished");
    }
  } else {
    renderMode();
    setFeedback(instruction, "correct");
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
  renderMode();
  setFeedback(instruction);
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
  mode = "demo";
  setFeedback(() => tr(`Dhyaan se suno · ${current.bpm} BPM`, `Listen to the demo · ${current.bpm} BPM`));
  renderMode();
  void audio.unlock().then(() => {
    if (run !== activity) return;
    const beat = 60 / current.bpm;
    function queue(index, when) {
      demoTimer = setTimeout(() => {
        if (run !== activity) return;
        const step = current.steps[index];
        if (!step) {
          mode = tutoring ? "practice" : "idle";
          stepIndex = 0;
          renderMode();
          if (tutoring) setFeedback(instruction);
          else setFeedback(() => tr("Demo poora. Ab practice karke khud bajao.", "Demo complete. Start practice to play it yourself."));
          return;
        }
        stepIndex = index;
        for (const midi of step.notes) audio.play(midi, { duration: step.beats * beat * .84 });
        renderMode();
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
    cameraTips = gestures.update(hands, now, { whiteNotes, blackNotes, aspect: video.videoWidth / video.videoHeight });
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
  const keyWidth = width / whiteNotes.length;
  const limit = height * PIANO_CAMERA_BLACK_LIMIT;
  const step = currentStep();
  ctx.font = "600 12px system-ui";
  ctx.textAlign = "center";
  for (const [index, midi] of whiteNotes.entries()) {
    const x = index * keyWidth;
    ctx.fillStyle = step?.notes.includes(midi) ? "#4b8fe06b" : "#17232b18";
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
    ctx.fillStyle = step?.notes.includes(midi) ? "#285fa0bb" : "#191921a8";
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
  const pending = event.pointerType !== "mouse" && audio.context?.state !== "running";
  pointers.set(event.pointerId, { midi, pending });
  keyboard.setPointerCapture(event.pointerId);
  if (!pending) attack("pointer:" + event.pointerId, midi, event.pressure > .15 ? .57 + event.pressure * .4 : .78);
});
keyboard.addEventListener("pointermove", event => {
  const tracked = pointers.get(event.pointerId);
  if (!tracked) return;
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
    if (type === "pointerup" && tracked.pending && tracked.midi !== undefined) attack(id, tracked.midi);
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
  const index = shortcuts.indexOf(event.key.toUpperCase());
  if (index < 0 || event.key.length !== 1) return;
  event.preventDefault();
  attack("key:" + event.code, base + index);
});
document.addEventListener("keyup", event => release("key:" + event.code));
window.addEventListener("blur", () => {
  for (const id of active.keys()) if (!id.startsWith("camera:")) release(id);
  pointers.clear();
});

byId("piano-practice").addEventListener("click", togglePractice);
byId("piano-demo").addEventListener("click", demo);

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
byId("language-hi").addEventListener("click", () => changeLanguage("hi"));
byId("language-en").addEventListener("click", () => changeLanguage("en"));
byId("free-play").addEventListener("click", () => {
  stopActivity();
  freePlay = !freePlay;
  if (!freePlay) resetOctave();
  renderLesson();
  setFeedback(freePlay ? () => tr("Koi bhi key dabao.", "Play any key.") : blankFeedback);
});
octave.addEventListener("change", () => {
  if (!freePlay || ![48, 60, 72].includes(Number(octave.value))) return;
  stopNotes();
  gestures.reset();
  base = Number(octave.value);
  buildKeys();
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
buildLibrary();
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
  if (Array.isArray(saved?.completed)) {
    for (const item of PIANO_LESSONS) if (saved.completed.includes(item.id)) awarded.add(item.id);
  }
  if (Number.isFinite(saved?.volume)) volume = Math.max(0, Math.min(100, saved.volume));
  sustain = saved?.sustain === true;
  byId("piano-volume").value = String(volume);
  byId("piano-sustain").checked = sustain;
  audio.setVolume(volume / 100);
  renderLanguage();
});
