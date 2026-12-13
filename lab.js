import { GuitarAudio } from "./audio.js?v=2.0.0";
import { HandCamera } from "./tracking.js?v=2.0.0";
import { GuitarHands, STRING_Y, FRETS, PICK_MIN, PICK_MAX, fretX, fretAt, stringAt } from "./instrument.js";
import { paintGuitar, TUNER_POINTS } from "./guitar-art.js";
import { PracticeSession } from "./practice.js";
import { COURSES as CORE_COURSES, CHAPTERS as CORE_CHAPTERS, TUNING, CHORDS } from "./curriculum.js";
import { BEGINNER_COURSE } from "./beginner.js";
import { helpFor } from "./guitar-help.js";
import { FINGER_NAMES, FingerCoach, getFingering, hasWrongFinger, paintFingerGuide } from "./finger-coach.js";
import { VoiceCoach } from "./voice-coach.js?v=2.0.0";
import { bundledVoice } from "./voice-bank.js";
import { bundledEnglishVoice } from "./voice-bank-en.js";
import { lessonSpeech, placementSpeech, practiceSpeech } from "./voice-lines.js";
import { coreLessonSpeech } from "./core-voice.js";
import { setupWorkspaceUI } from "./workspace-ui.js";
import { setupInterfaceLanguage } from "./language.js?v=2.0.0";
import { platform } from "./platform.js?v=2.0.0";
import * as englishCourse from "./english-course.js";
import { ENGLISH_FINGERS, englishNoteText, englishPlacementSpeech, englishPlacementText, englishPracticeSpeech, englishPracticeText } from "./english-feedback.js";

const byId = id => document.getElementById(id);
const studioVersion = platform.version;
document.title = "Air Guitar Lab · " + studioVersion;
byId("studio-build").textContent = "v" + studioVersion;
const video = byId("video");
const canvas = byId("fretboard");
const ctx = canvas.getContext("2d");
const guitarCanvas = document.createElement("canvas");
const guitarCtx = guitarCanvas.getContext("2d");
const board = byId("board");
const options = byId("course");
const search = byId("search");
const clearSearch = byId("clear-search");
const library = byId("course-library");
const practiceButton = byId("practice");
const demoButton = byId("demo");
const cameraButton = byId("camera");
const cameraState = byId("camera-state");
const cameraPrivacy = byId("camera-privacy");
const boardStatus = byId("board-status");
const targetLabel = byId("target-note");
const chords = byId("shape");
const beats = byId("beats");
const feedback = byId("feedback");
const feedbackText = byId("feedback-text");
const chapterList = byId("chapter-list");
const pitches = byId("pitch-buttons");
const tab = byId("tab");
const room = document.querySelector(".main-room");
const miniLesson = byId("mini-lesson");
const miniPath = [...byId("mini-path").children];
const miniNext = byId("mini-advance");
const miniRepeat = byId("mini-repeat");
const miniStatus = byId("mini-status");
const fingerPanel = byId("finger-coach");
const recall = byId("recall");
const recallNext = byId("recall-next");
const settingsDialog = byId("settings-dialog");
const translateInterface = setupInterfaceLanguage();
const workspaceUI = setupWorkspaceUI();
const voiceStrip = byId("voice-strip");
const voiceToggle = byId("voice-toggle");
const voiceRepeat = byId("voice-repeat");
const voiceStatus = byId("voice-status");
const COURSES = [BEGINNER_COURSE, ...CORE_COURSES];
const CHAPTERS = [...BEGINNER_COURSE.chapters, ...CORE_CHAPTERS];
const courseMap = new Map(COURSES.map(course => [course.id, course]));
const chapterMap = new Map(CHAPTERS.map(chapter => [chapter.id, chapter]));
const chapterIndex = new Map(CHAPTERS.map((item, i) => [item.id, i]));
const noteLabels = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"];
const fretNumbers = Array.from({ length: 13 }, (_, fret) => fret);
const compactFretNumbers = [0, 1, 3, 5, 7, 9, 12];
const noteLabel = midi => noteLabels[midi % 12] + (Math.floor(midi / 12) - 1);
const strings = ["#ffcb7f", "#f0be85", "#e7c699", "#e8d8af", "#efe7ca", "#f9efdd"];
const voiceRates = [0.86, 0.93, 1];
const defaults = { tone: "steel", mirror: true, points: false, fretMode: "hold", practiceMode: "wait",
  volume: 75, sensitivity: 50, voiceEnabled: true, voiceRate: 1, language: "hi" };
const dataKey = "airGuitarLab";
const audio = new GuitarAudio({ loadSampleBank: platform.loadSampleBank });
const screen = { width: 0, height: 0, dpr: 1 };
const completed = new Map();
const played = new Map();
const boardCursor = { string: 0, fret: 0 };
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
let chosenCourse = BEGINNER_COURSE;
let chapter = BEGINNER_COURSE.chapters[0];
let settings = { ...defaults };
let latched = Array(6).fill(0);
let held = new Map();
let handMarkers = [];
let drawingFrame;
let cameraPhase = "off";
let practicePhase = "idle";
let practiceTarget;
let tabActive;
let freePlay = false;
let userChanged = false;
let practiceStartedOn;
let pointerStroke;
let activeShape;
let cameraNoteLag = 0;
let guitarDirty = true;
let woodTexture;
let miniStep = 0;
let tutorRun;
let pausedTutor;
let practiceKind = "regular";
let recallScore;
let recallPassed = false;
let fingerState;
let guideIndex;
let demoCue;
let placementSpeechTimer;
let speakingPlacementCorrection = false;
let independentPlacement;
let independentWrongFinger = false;
let voiceTabMuted = false;
let voicePlaybackStatus = "off";
let feedbackCopy;
let targetCopy;
let recallResponse;
const isZero = () => chapter.courseId === BEGINNER_COURSE.id;
const simpleRun = () => isZero() && practiceKind !== "regular";
const isEnglish = () => settings.language === "en";
const tr = (hi, en) => isEnglish() ? en : hi;
const chapterCopy = (item = chapter) => isEnglish() ? englishCourse.translateChapter(item) : item;
const courseCopy = item => isEnglish() ? englishCourse.translateCourse(item) : item;
const speakPlacementCopy = state => isEnglish() ? englishPlacementSpeech(state) : placementSpeech(state);
const speakPracticeCopy = info => isEnglish() ? englishPracticeSpeech(info) : practiceSpeech(info);
const safeBpm = value => Math.max(40, Math.min(200, Math.round(Number(value) || chapter.bpm || 60)));
const guitarNumber = string => 6 - string;
const noteText = ({ string, fret }) => guitarNumber(string) + (fret ? " number ki taar, khaana " + fret : " number ki khuli taar");
const pairLabel = notes => notes.map(noteText).join(" · ");
const labelTab = ({ string, fret }) => guitarNumber(string) + ":" + fret;
const directionArrow = direction => direction === "up" ? "↑ " : direction === "down" ? "↓ " : "";
const currentFrets = () => {
  const frets = [...latched];
  for (const { string, fret } of held.values()) frets[string] = fret;
  return frets;
};

function buttonText(button, text) {
  if (button.textContent !== text) button.textContent = text;
}
function coach(hi, kind = "ready", en = hi) {
  feedbackCopy = [hi, en];
  feedback.dataset.kind = kind;
  buttonText(feedbackText, tr(hi, en));
}

function targetPrompt(hi, en) {
  targetCopy = [hi, en];
  buttonText(targetLabel, tr(hi, en));
}

const voice = new VoiceCoach({
  recordings: text => isEnglish() ? bundledEnglishVoice(text) : bundledVoice(text),
  locale: () => settings.language,
  onState({ status }) {
    voicePlaybackStatus = status;
    updateVoiceStatus();
  }
});

function updateVoiceStatus() {
  const status = settings.voiceEnabled && voiceTabMuted ? "muted" : voicePlaybackStatus;
  voiceStrip.dataset.status = status;
  const labels = {
    off: ["Band hai", "Off"], loading: ["Awaaz taiyaar ho rahi hai", "Getting voice ready"],
    ready: ["Practice mein bolkar batayega", "Ready to coach"], speaking: ["Bol raha hai", "Speaking"],
    muted: ["Chrome tab mute hai", "Chrome tab is muted"],
    unavailable: ["Awaaz load nahi hui. Phir suno dabao.", "Voice could not load. Try replaying."],
    error: ["Awaaz ruk gayi. Phir suno dabao.", "Voice paused. Try replaying."]
  };
  buttonText(voiceStatus, tr(...(labels[status] ?? ["", ""])));
  buttonText(voiceRepeat, status === "muted" ? tr("Tab unmute karke suno", "Unmute and replay") : tr("Phir suno", "Hear it again"));
}

function updateTabMute(muted) {
  voiceTabMuted = muted;
  if (muted) stopTeacher();
  updateVoiceStatus();
}

function updateVoiceControls() {
  voiceStrip.hidden = freePlay;
  voiceToggle.setAttribute("aria-pressed", String(settings.voiceEnabled));
  buttonText(voiceToggle, settings.voiceEnabled ? tr("Band karo", "Turn off") : tr("Chalu karo", "Turn on"));
  voiceRepeat.hidden = !settings.voiceEnabled;
  voiceRepeat.disabled = Boolean(tutorRun?.waiting) || practicePhase === "demo" || practicePhase === "count-in";
  updateVoiceStatus();
}

function speakTeacher(text, key, force = false) {
  if (!text || !settings.voiceEnabled || voiceTabMuted || freePlay || document.hidden ||
      practicePhase === "demo" || practicePhase === "count-in") return Promise.resolve(false);
  return voice.say(text, { key: settings.language + ":" + chapter.id + ":" + key, force });
}

function stopTeacher() {
  clearTimeout(placementSpeechTimer);
  speakingPlacementCorrection = false;
  independentWrongFinger = false;
  voice.stop();
}

function speakLesson(phase = "intro", force = false) {
  const text = isEnglish() ? englishCourse.englishLessonSpeech(chapter, phase) :
    phase === "intro" && !isZero() ? coreLessonSpeech(chapter) : lessonSpeech(chapter, phase);
  return speakTeacher(text, phase, force);
}

function spokenTarget(note, target = practiceTarget) {
  const remaining = target?.remaining;
  const next = remaining?.find(item => item.string === note?.string) ?? remaining?.[0];
  if (!next) return undefined;
  const event = chapter.events[target.index];
  return getFingering(event, chapter).find(item => item.string === next.string && item.fret === next.fret) ?? next;
}

function speakTarget(target = practiceTarget, force = false) {
  if (fingerCoach.step) {
    speakTeacher(speakPlacementCopy({ kind: "place", step: fingerCoach.step }),
      practiceKind + ":position:" + target?.index + ":" + fingerCoach.index + ":place", force);
    return;
  }
  const note = spokenTarget(undefined, target);
  speakTeacher(speakPracticeCopy({ type: "target", target: note, placed: fingerState?.done }),
    practiceKind + ":target:" + target?.index, force);
}

const placementProblems = new Set(["wrong-finger", "wrong-string", "wrong-fret", "adjust"]);
function speakPlacement(state, previous) {
  clearTimeout(placementSpeechTimer);
  if (!settings.voiceEnabled || practicePhase !== "practice" || !state.total) return;
  const key = practiceKind + ":position:" + practiceTarget?.index + ":" + state.index + ":" + state.kind;
  if (placementProblems.has(state.kind)) {
    const correct = () => {
      speakingPlacementCorrection = true;
      speakTeacher(speakPlacementCopy(state), key);
    };
    if (state.input === "camera") placementSpeechTimer = setTimeout(correct, 135);
    else correct();
    return;
  }
  if (speakingPlacementCorrection) {
    voice.stop();
    speakingPlacementCorrection = false;
  }
  if (state.kind === "done") speakTarget();
  else if (state.kind === "place" && state.step !== previous?.step) {
    speakTeacher(speakPlacementCopy(state), key);
  }
}

function watchPracticeFinger(values) {
  if (!settings.voiceEnabled || !independentPlacement || guideIndex !== undefined) return;
  const wrong = hasWrongFinger(values, independentPlacement);
  if (wrong === independentWrongFinger) return;
  independentWrongFinger = wrong;
  speakPlacement({ kind: wrong ? "wrong-finger" : "idle", total: 1, index: 0,
    input: "camera", step: independentPlacement });
}

function checkPracticeFret(string, fret) {
  if (!settings.voiceEnabled || !independentPlacement || guideIndex !== undefined) return;
  const step = independentPlacement;
  if (string === step.string && fret === step.fret) {
    if (speakingPlacementCorrection && !independentWrongFinger) stopTeacher();
  } else if (!independentWrongFinger) {
    const kind = string === step.string ? "wrong-fret" : "wrong-string";
    speakPlacement({ kind, total: 1, index: 0, step });
  }
}

function persist() {
  userChanged = true;
  const data = { settings, chapter: chapter.id, curriculum: 2, completed: Object.fromEntries(completed) };
  void platform.saveProgress(dataKey, data).catch(() =>
    coach("Is browser mein progress save nahi ho paayi.", "missed", "Progress could not be saved in this browser."));
}

function setupOptions() {
  for (const course of COURSES) options.add(new Option(courseCopy(course).title, course.id));
  chords.add(new Option("Open strings", ""));
  for (const shape of Object.keys(CHORDS)) chords.add(new Option(shape, shape));
  for (let string = 0; string < 6; string += 1) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "button";
    button.dataset.string = string;
    const key = document.createElement("kbd");
    key.textContent = guitarNumber(string);
    const label = document.createElement("span");
    button.append(key, label);
    button.addEventListener("click", () => void soundReady(() => pluck(string)));
    pitches.append(button);
  }
  paintFrets();
}

function labelCourses() {
  const count = CHAPTERS.length.toLocaleString("en-IN");
  buttonText(byId("lesson-count"), tr(count + " free paath", count + " free lessons"));
  for (const option of options.options) {
    const course = courseMap.get(option.value);
    if (course) option.text = courseCopy(course).title;
  }
}

function updateProgress() {
  const path = chosenCourse.chapters;
  const finished = path.reduce((sum, item) => sum + Number(completed.has(item.id)), 0);
  byId("progress").max = path.length;
  byId("progress").value = finished;
  byId("progress-text").textContent = finished + " / " + path.length.toLocaleString("en-IN");
  for (const button of chapterList.querySelectorAll("button")) {
    const done = completed.has(button.dataset.chapter);
    const check = button.querySelector(".done");
    if (check) {
      check.textContent = done ? "✓" : "";
      check.setAttribute("aria-label", done ? tr("Poora hua", "Completed") : "");
    }
  }
}

function scrollCurrentLesson() {
  if (!library.open) return;
  const selected = chapterList.querySelector('[aria-current="true"]');
  if (!selected) return;
  const bounds = chapterList.getBoundingClientRect();
  const row = selected.getBoundingClientRect();
  if (row.top < bounds.top || row.bottom > bounds.bottom) {
    chapterList.scrollTop += row.top - bounds.top - (bounds.height - row.height) / 2;
  }
}

function renderLibrary(ensureVisible = false) {
  const query = search.value.trim().toLowerCase();
  const list = query ? CHAPTERS.filter(item => {
    const local = chapterCopy(item);
    return String(item.number) === query ||
      [local.title, local.topic, local.level].join(" ").toLowerCase().includes(query);
  }) : chosenCourse.chapters;
  clearSearch.hidden = !search.value;
  buttonText(byId("result-count"), query && list.length ? list.length.toLocaleString("en-IN") +
    tr(" paath mile", list.length === 1 ? " lesson found" : " lessons found") : "");
  const fragment = document.createDocumentFragment();
  if (!list.length) {
    const empty = document.createElement("li");
    empty.className = "empty-results";
    empty.setAttribute("role", "status");
    empty.textContent = tr("Koi paath nahi mila. Doosra shabd ya paath ka number dhoondho.",
      "No lessons found. Try another word or lesson number.");
    fragment.append(empty);
  }
  let section;
  for (const item of list) {
    const local = chapterCopy(item);
    if (!query && local.section && local.section !== section) {
      section = local.section;
      const heading = document.createElement("li");
      heading.className = "course-section";
      heading.textContent = section;
      fragment.append(heading);
    }
    const li = document.createElement("li");
    const button = document.createElement("button");
    const number = document.createElement("span");
    const title = document.createElement("span");
    const done = document.createElement("span");
    number.className = "number";
    number.textContent = item.number;
    title.textContent = local.title;
    done.className = "done";
    done.setAttribute("aria-label", completed.has(item.id) ? tr("Poora hua", "Completed") : "");
    done.textContent = completed.has(item.id) ? "✓" : "";
    button.type = "button";
    button.dataset.chapter = item.id;
    if (item === chapter) button.setAttribute("aria-current", "true");
    button.append(number, title, done);
    button.addEventListener("click", () => selectFromLibrary(item));
    li.append(button);
    fragment.append(li);
  }
  chapterList.replaceChildren(fragment);
  if (ensureVisible) scrollCurrentLesson();
  else chapterList.scrollTop = 0;
}

function renderTab() {
  tab.replaceChildren(...chapter.events.map(event => {
    const chip = document.createElement("span");
    const label = event.notes.map(labelTab).join(" + ");
    const name = isEnglish() ? event.label?.replace(" ka bass", " bass note") : event.label;
    chip.textContent = directionArrow(event.direction) + (name ? name + " · " + label : label);
    chip.title = "Beat " + (event.beat + 1) + " · " + event.notes.map(isEnglish() ? englishNoteText : noteText).join(" · ");
    return chip;
  }));
  tabActive = undefined;
}

function markTab(index) {
  if (tabActive === index) return;
  tab.children[tabActive]?.removeAttribute("aria-current");
  const chip = tab.children[index];
  if (chip) {
    chip.setAttribute("aria-current", "true");
    if (chip.offsetLeft + chip.clientWidth > tab.offsetLeft + tab.scrollLeft + tab.clientWidth) {
      tab.scrollLeft = chip.offsetLeft - tab.offsetLeft;
    }
  }
  tabActive = index;
}

function renderExplanation() {
  const help = isEnglish() ? englishCourse.englishHelpFor(chapter) : helpFor(chapter);
  const example = byId("lesson-example");
  example.hidden = !help.example;
  buttonText(example, help.example ? tr("Socho ", "Think of it this way. ") + help.example : "");
  buttonText(byId("lesson-tip"), help.remember || chapterCopy().tip);
  const words = byId("lesson-words");
  words.replaceChildren(...help.words.flatMap(word => {
    const term = document.createElement("dt");
    const meaning = document.createElement("dd");
    term.textContent = word.term;
    meaning.textContent = word.meaning + (word.example ? " " + word.example : "");
    return [term, meaning];
  }));
}

function renderMini() {
  const show = isZero() && !freePlay;
  miniLesson.hidden = !show;
  recall.hidden = !show || miniStep !== 4 || !chapter.recall;
  workspaceUI.showRecall(!recall.hidden);
  if (!show) return;
  for (const [index, item] of miniPath.entries()) {
    if (index === miniStep) item.setAttribute("aria-current", "step");
    else item.removeAttribute("aria-current");
    item.dataset.done = String(index < miniStep || recallPassed);
  }
  const local = chapterCopy();
  const hasFrets = chapter.events.some(event => event.notes.some(note => note.fret > 0));
  const replaying = (tutorRun ?? pausedTutor?.run)?.replay;
  const displayStep = replaying ? 1 : miniStep;
  const title = replaying ? tr("Dheema demo phir dekho", "Slow demo replay") : [
    tr("Teacher ke saath paath", "Guided guitar lesson"), tr("Mujhe bajate dekho", "Watch the demo"),
    tr("Ab mere saath karo", "Now follow along"), tr("Ab tum khud", "Your turn"), tr("Ab yaad karo", "Recall check")
  ][displayStep];
  const copy = [
    local.explain,
    replaying ? tr("Chamakti taar dekho aur dhun suno.", "Watch the highlighted strings and listen to the phrase.") :
      tr("Chamakti taar dekho aur suno. Demo ke baad saath mein bajana shuru hoga.",
      "Watch the highlighted strings and listen. Practice starts after the demo."),
    hasFrets ? tr("Ek baar mein ek hi jagah. Pehle coach ki batayi ungli rakho, phir chamakti taar bajao.",
      "Take one spot at a time. Place the finger shown, then pluck the highlighted string.") :
      tr("Chamakti taar ko bina dabaye bajao.", "Pluck the highlighted string without pressing a fret."),
    tr("Ab wahi chhota tukda khud bajao. Koi baat nahi agar dobara dekhna pade.",
      "Play the same short phrase on your own. Replay the demo if you need it."),
    recallPassed ? tr("Shabaash. Tumne bajaya bhi aur yaad bhi rakha.", "Well done. You played it and remembered it.") :
      tr("Paath ke notes mein chhota sawaal hai. Ek baar yaad se jawab do.", "Answer the question in Lesson notes from memory.")
  ][displayStep];
  buttonText(byId("mini-heading"), title);
  buttonText(byId("mini-line"), copy);
  const example = byId("mini-example");
  example.hidden = miniStep !== 0 || !local.example;
  buttonText(example, local.example ? tr("Socho ", "Think of it this way. ") + local.example : "");
  miniRepeat.hidden = miniStep < 2 || miniStep === 4;
  miniRepeat.disabled = displayStep === 1;
  miniNext.hidden = miniStep === 4;
  const action = tutorRun ? tr("Pause karo", "Pause") :
    pausedTutor?.retry ? tr("Phir try karo", "Retry") :
      pausedTutor ? tr("Jaari rakho", "Resume") : tr("Tutor shuru karo", "Start with tutor");
  buttonText(miniNext, action);
  const flow = tutorRun?.waiting ? "waiting" : tutorRun ? "active" : pausedTutor ? "paused" : miniStep === 4 ? "recall" : "idle";
  miniLesson.dataset.flow = flow;
  const status = flow === "paused" && !pausedTutor.retry ? tr("Yahin se jaari rakh sakte ho.", "Resume to pick up here.") :
    flow === "waiting" && tutorRun.step === 0 && settings.voiceEnabled && !voiceTabMuted ?
      tr("Pehle teacher ki baat suno.", "Listen to the tutor's introduction.") :
      flow === "idle" ? tr("Teacher pehle dikhayega, phir tumhari practice khud aage badhegi.",
        "Watch the demo, then follow along and try it on your own.") : "";
  miniStatus.hidden = !status;
  buttonText(miniStatus, status);
}

function renderRecallCopy() {
  const question = chapterCopy().recall;
  if (!question) return;
  buttonText(byId("recall-question"), question.question);
  for (const [index, option] of [...byId("recall-options").children].entries()) buttonText(option, question.choices[index]);
  const hint = tr("Paath ka example yaad karo, phir ek aur baar chuno.", "Think back to the example and choose again.");
  const message = recallResponse === "correct" ? tr("Bilkul sahi. ", "That's right. ") + question.why :
    recallResponse === "wrong" ? tr("Koi baat nahi. ", "That's okay. ") + (question.hint ?? hint) : "";
  buttonText(byId("recall-feedback"), message);
}

function renderRecall() {
  const question = chapter.recall;
  recall.hidden = !isZero() || miniStep !== 4 || !question || freePlay;
  workspaceUI.showRecall(!recall.hidden);
  recallNext.hidden = !recallPassed;
  byId("recall-options").replaceChildren();
  recallResponse = undefined;
  buttonText(byId("recall-feedback"), "");
  if (!question) return;
  buttonText(byId("recall-question"), question.question);
  const container = byId("recall-options");
  for (const [index, choice] of question.choices.entries()) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "button secondary";
    button.textContent = choice;
    button.addEventListener("click", () => {
      if (recallPassed || miniStep !== 4) return;
      if (index !== question.answer) {
        button.classList.add("retry");
        recallResponse = "wrong";
        renderRecallCopy();
        speakLesson("recall-wrong");
        return;
      }
      recallPassed = true;
      button.classList.remove("retry");
      button.classList.add("correct");
      for (const option of container.children) option.disabled = true;
      recallResponse = "correct";
      renderRecallCopy();
      speakLesson("recall-right");
      completeChapter(chapter, recallScore ?? 1);
      renderMini();
      recallNext.hidden = false;
      recallNext.focus();
    });
    container.append(button);
  }
  renderRecallCopy();
}

function completeChapter(item, score) {
  completed.set(item.id, Math.max(score, completed.get(item.id) ?? 0));
  updateProgress();
  persist();
}

function goChapter(offset) {
  showChapter(CHAPTERS[chapterIndex.get(chapter.id) + offset]);
}

function selectFromLibrary(item) {
  if (!item) return false;
  search.value = "";
  showChapter(item);
  workspaceUI.onLessonSelected({ focusTitle: true });
  return true;
}

function revealGuitar() {
  if (window.innerWidth > 740) return;
  canvas.scrollIntoView({ block: "nearest", behavior: reduceMotion.matches ? "instant" : "auto" });
}

function startWatching() {
  const item = chapter;
  stopTeacher();
  stopPlacement();
  void soundReady(() => {
    if (item !== chapter || freePlay) return;
    session.playDemo(item, { bpm: safeBpm(byId("tempo").value), tuning: TUNING, tone: settings.tone });
  });
}

function startPracticing() {
  const item = chapter;
  stopTeacher();
  stopPlacement();
  void soundReady(() => {
    if (item !== chapter || freePlay) return;
    practiceKind = "regular";
    practiceStartedOn = item;
    session.start(item, { bpm: safeBpm(byId("tempo").value), mode: settings.practiceMode });
  });
}

function launchTutor(request = { step: miniStep }) {
  if (!isZero() || freePlay || document.hidden || settingsDialog.open || request.step >= 4) return;
  const run = { ...request, chapter, waiting: true };
  tutorRun = run;
  pausedTutor = undefined;
  miniStep = run.step;
  renderMini();
  updateVoiceControls();
  void prepareTutor(run);
}

async function prepareTutor(run) {
  const cue = run.replay ? undefined : run.cue ?? ["intro", undefined, "after-demo", "solo"][run.step];
  try {
    await Promise.all([audio.unlock(), cue ? speakLesson(cue, true) : undefined]);
    if (run !== tutorRun || run.chapter !== chapter) return;
    if (document.hidden || settingsDialog.open) {
      pauseGuidedLesson();
      return;
    }
    if (run.step === 0) {
      launchTutor({ step: 1 });
      return;
    }
    run.waiting = false;
    if (run.step === 1 || run.replay) {
      const bpm = Math.min(60, safeBpm(chapter.bpm));
      if (!session.playDemo(chapter, { bpm, tuning: TUNING, tone: settings.tone })) throw new Error("Invalid demonstration.");
    } else {
      stopPlacement();
      clearFrets();
      practiceKind = run.step === 2 ? "guided" : "solo";
      practiceStartedOn = chapter;
      const mode = practiceKind === "solo" && chapter.number >= 16 ? settings.practiceMode : "wait";
      const bpm = practiceKind === "guided" ? Math.min(60, safeBpm(chapter.bpm)) : safeBpm(byId("tempo").value);
      if (!session.start(chapter, { bpm, mode })) throw new Error("Invalid practice.");
    }
    revealGuitar();
  } catch {
    if (run !== tutorRun) return;
    tutorRun = undefined;
    pausedTutor = { run, retry: true };
    stopTeacher();
    coach("Paath shuru nahi hua. Phir try karo.", "missed", "The lesson couldn't start. Try again.");
    renderMini();
    updateVoiceControls();
  }
}

function pauseGuidedLesson() {
  if (!tutorRun) return false;
  const run = tutorRun;
  tutorRun = undefined;
  pausedTutor = { run };
  pausedTutor.inSession = !run.waiting && session.pause();
  stopTeacher();
  renderMini();
  updateVoiceControls();
  return true;
}

function replayTutorDemo() {
  if (!isZero() || miniStep < 2 || miniStep >= 4 || (tutorRun ?? pausedTutor?.run)?.replay) return;
  const resumeAfterReplay = Boolean(tutorRun);
  tutorRun = pausedTutor = undefined;
  session.stop();
  launchTutor({ step: miniStep, replay: true, resumeAfterReplay });
}

function updateMode() {
  byId("exercise").hidden = freePlay;
  workspaceUI.setNotesAvailable(!freePlay);
  room.dataset.free = String(freePlay);
  room.dataset.zero = String(isZero() && !freePlay);
  room.dataset.learnedStrum = String(chapter.events.some(event => event.notes.length > 1));
  room.dataset.rhythm = String(isZero() && chapter.number >= 16);
  byId("free-play").setAttribute("aria-pressed", String(freePlay));
  const local = chapterCopy();
  buttonText(byId("free-play"), freePlay ? tr("Lesson par jao", "Back to lesson") : "Free play");
  buttonText(byId("lesson-title"), freePlay ? tr("Apni dhun bajao", "Play your own tune") : local.title);
  const description = byId("lesson-intro");
  description.hidden = !freePlay && isZero();
  buttonText(description, freePlay ? tr("Camera, mouse aur keyboard se apni dhun bajao.",
    "Play your own tune with the camera, mouse or keyboard.") : local.explain);
  byId("lesson-level").hidden = freePlay;
  byId("lesson-index").hidden = freePlay;
  byId("tutor-jump").hidden = isZero() && !freePlay;
  buttonText(byId("tutor-jump"), tr("Tutor par jao", "Open tutor"));
  workspaceUI.updateLesson({ name: courseCopy(chosenCourse).title, title: local.title });
  updateVoiceControls();
  renderMini();
}

function renderChapterCopy() {
  const local = chapterCopy();
  const notesIntro = byId("notes-intro");
  notesIntro.hidden = isZero();
  buttonText(notesIntro, local.explain);
  buttonText(byId("lesson-level"), local.level);
  buttonText(byId("lesson-index"), (isZero() ? tr("Paath ", "Lesson ") : "Chapter ") + chapter.number + " / " +
    (isZero() ? BEGINNER_COURSE.chapters.length : CORE_CHAPTERS.length).toLocaleString("en-IN"));
  byId("lesson-steps").replaceChildren(...local.steps.map(step => {
    const li = document.createElement("li");
    li.textContent = step;
    return li;
  }));
  renderExplanation();
}

function showChapter(item, save = true) {
  if (!item) return;
  tutorRun = pausedTutor = undefined;
  stopTeacher();
  stopPlacement();
  session.stop();
  practiceStartedOn = undefined;
  practiceKind = "regular";
  miniStep = 0;
  recallScore = undefined;
  recallPassed = false;
  demoCue = undefined;
  const previousCourse = chosenCourse;
  chapter = item;
  chosenCourse = courseMap.get(item.courseId) ?? COURSES.find(course => course.chapters.includes(item)) ?? chosenCourse;
  if (chosenCourse !== previousCourse && search.value) search.value = "";
  options.value = chosenCourse.id;
  freePlay = false;
  byId("tempo").value = safeBpm(chapter.bpm);
  byId("previous").disabled = chapterIndex.get(chapter.id) === 0;
  byId("next").disabled = chapterIndex.get(chapter.id) === CHAPTERS.length - 1;
  renderChapterCopy();
  renderRecall();
  practiceTarget = undefined;
  updateMode();
  renderTab();
  renderLibrary(true);
  clearFrets();
  labelChords();
  targetPrompt(chapter.shape ? "Lesson ka chord " + chapter.shape + ". Zarurat ho toh chord selector use karo." :
    "Demo suno ya apni speed par practice shuru karo.", chapter.shape ? "Lesson chord: " + chapter.shape +
    ". Use the chord selector if you need it." : "Listen to the demo or start at your own pace.");
  coach(isZero() ? "Jab tayyar ho, paath shuru karo." :
    "Tab mein 6:0 ka matlab sabse moti, 6 number ki khuli taar.", "ready", isZero() ?
    "When you're ready, start the lesson." : "In the tab, 6:0 means play the thick sixth string open.");
  updateProgress();
  if (save) {
    persist();
    if (!isZero()) speakLesson();
  }
}

function labelChords() {
  for (const option of chords.options) {
    option.text = option.value && option.value === chapter.shape ? option.value + tr(" · paath", " · lesson") :
      option.value || tr("Khuli taaren", "Open strings");
  }
}

function applySettings() {
  byId("mirror").checked = settings.mirror;
  byId("hands").checked = settings.points;
  chords.value = activeShape ?? "";
  byId("fret-mode").value = settings.fretMode;
  byId("tone").value = settings.tone;
  byId("volume").value = settings.volume;
  byId("sensitivity").value = settings.sensitivity;
  audio.setVolume(settings.volume / 100);
  byId("practice-mode").value = settings.practiceMode;
  byId("voice-rate").value = String(settings.voiceRate);
  voice.setRate(settings.voiceRate);
  voice.setEnabled(settings.voiceEnabled);
  updateVoiceControls();
  board.dataset.mirror = String(settings.mirror);
}

function restore(saved) {
  if (!saved || typeof saved !== "object") return;
  if (saved.completed && typeof saved.completed === "object") {
    for (const [id, score] of Object.entries(saved.completed)) {
      if (chapterMap.has(id) && Number.isFinite(score) && score >= 0 && score <= 1) {
        completed.set(id, Math.max(score, completed.get(id) ?? 0));
      }
    }
  }
  if (userChanged) {
    updateProgress();
    persist();
    return;
  }
  const previous = saved.settings;
  if (previous && typeof previous === "object") {
    if (["steel", "nylon", "muted"].includes(previous.tone)) settings.tone = previous.tone;
    if (["hold", "latch"].includes(previous.fretMode)) settings.fretMode = previous.fretMode;
    if (["wait", "tempo"].includes(previous.practiceMode)) settings.practiceMode = previous.practiceMode;
    if (typeof previous.mirror === "boolean") settings.mirror = previous.mirror;
    if (typeof previous.points === "boolean") settings.points = previous.points;
    if (typeof previous.voiceEnabled === "boolean") settings.voiceEnabled = previous.voiceEnabled;
    if (["hi", "en"].includes(previous.language)) settings.language = previous.language;
    if (voiceRates.includes(previous.voiceRate)) settings.voiceRate = previous.voiceRate;
    else if (previous.voiceRate === 0.78) settings.voiceRate = 0.86;
    for (const key of ["volume", "sensitivity"]) {
      if (Number.isFinite(previous[key])) settings[key] = Math.min(100, Math.max(0, previous[key]));
    }
  }
  applySettings();
  translateInterface(settings.language);
  labelCourses();
  const startAtZero = new URLSearchParams(location.search).get("start") === "zero";
  const nextStarter = BEGINNER_COURSE.chapters.find(item => !completed.has(item.id)) ?? BEGINNER_COURSE.chapters[0];
  const requested = startAtZero || saved.curriculum !== 2 ? nextStarter : chapterMap.get(saved.chapter) ?? chapter;
  showChapter(requested, false);
  updateProgress();
}

function paintFrets() {
  const frets = currentFrets();
  for (const [string, button] of [...pitches.children].entries()) {
    const fret = frets[string];
    const label = button.querySelector("span");
    label.textContent = fret < 0 ? tr("Mute", "Muted") : noteLabel(TUNING[string] + fret);
    button.setAttribute("aria-label", tr(guitarNumber(string) + " number ki taar, ", "String " + guitarNumber(string) + ", ") +
      (fret < 0 ? tr("band", "muted") : label.textContent));
  }
  queuePaint();
}
function clearFrets() {
  hands.reset();
  held.clear();
  latched = Array(6).fill(0);
  activeShape = undefined;
  chords.value = "";
  paintFrets();
}
function chooseShape(key) {
  if (key && !Object.hasOwn(CHORDS, key)) return;
  hands.reset();
  held.clear();
  activeShape = key || undefined;
  latched = key ? [...CHORDS[key]] : Array(6).fill(0);
  paintFrets();
  if (key) coach(key + " chord ready. Ab right side strings par strum karo.", "ready", key +
    " chord ready. Strum the strings on the right.");
}
function setFret(string, fret) {
  if (fingerCoach.step) {
    if (practicePhase === "practice") fingerCoach.select(string, fret);
    return;
  }
  latched[string] = latched[string] === fret ? 0 : fret;
  activeShape = undefined;
  chords.value = "";
  paintFrets();
  if (latched[string] > 0) checkPracticeFret(string, fret);
}

function cameraFret({ string, fret, handId }) {
  if (guideIndex !== undefined) return;
  if (settings.fretMode === "latch") {
    latched[string] = fret ?? 0;
    activeShape = undefined;
    chords.value = "";
  } else if (fret === null) {
    held.delete(handId);
  } else {
    held.set(handId, { string, fret });
  }
  paintFrets();
  if (fret > 0) checkPracticeFret(string, fret);
}

function resize() {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  if (!width || !height || (width === screen.width && height === screen.height && dpr === screen.dpr)) return;
  Object.assign(screen, { width, height, dpr });
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  guitarDirty = true;
  queuePaint();
}
function fitCamera() {
  if (cameraPhase === "ready" && video.videoWidth && video.videoHeight) {
    board.style.setProperty("--stage-aspect", String(video.videoWidth / video.videoHeight));
  } else {
    board.style.removeProperty("--stage-aspect");
  }
  resize();
}
function queuePaint() {
  if (!drawingFrame) drawingFrame = requestAnimationFrame(draw);
}

function circle(x, y, radius, color, outline) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, 2 * Math.PI);
  ctx.fillStyle = color;
  ctx.fill();
  if (outline) {
    ctx.strokeStyle = outline;
    ctx.lineWidth = 1.7;
    ctx.stroke();
  }
}

function renderFingerGuide() {
  fingerPanel.hidden = !fingerState;
  if (!fingerState) return;
  const { kind, step, index, total, done, progress, message } = fingerState;
  fingerPanel.dataset.kind = kind;
  const title = step ? tr("Kadam ", "Step ") + (index + 1) + " / " + total + " · " +
    tr(FINGER_NAMES[step.finger], ENGLISH_FINGERS[step.finger]) : tr("Jagah mil gayi", "Placement complete");
  buttonText(byId("finger-title"), title);
  buttonText(byId("finger-message"), tr(message, englishPlacementText(fingerState)) + (step && cameraPhase !== "ready" ?
    tr(" Camera band ho toh usi gole ko dabao.", " With the camera off, tap or click the circle.") : ""));
  byId("finger-hold").value = done ? 1 : progress;
}

const fingerCoach = new FingerCoach({
  onUpdate(state) {
    const previous = fingerState;
    fingerState = state.total ? state : undefined;
    renderFingerGuide();
    speakPlacement(state, previous);
    queuePaint();
  },
  onPlace({ string, fret }) {
    latched[string] = fret;
    paintFrets();
  }
});

function stopPlacement() {
  guideIndex = undefined;
  fingerCoach.reset();
}

function freshPlacement(target, restart = false) {
  if (!target?.event || !restart && guideIndex === target.index) return;
  const lessonEvent = chapter.events[target.index] ?? target.event;
  const previous = guideIndex === undefined ? undefined : chapter.events[guideIndex];
  const sameNotes = previous?.notes.length === lessonEvent.notes.length &&
    lessonEvent.notes.every(note => latched[note.string] === note.fret &&
      previous.notes.some(prior => prior.string === note.string && prior.fret === note.fret && prior.finger === note.finger));
  guideIndex = target.index;
  if (!restart && !fingerCoach.step && sameNotes) {
    coach("Jagah wahi rahegi. Ab usi taar ko dobara bajao.", "ready", "Keep the same position. Pluck that string again.");
    return;
  }
  hands.reset();
  held.clear();
  activeShape = undefined;
  chords.value = "";
  latched = Array(6).fill(lessonEvent.notes.length > 1 ? -1 : 0);
  for (const note of lessonEvent.notes) if (note.fret === 0) latched[note.string] = 0;
  fingerCoach.setSteps(getFingering(lessonEvent, chapter));
  paintFrets();
}

function demoPick(note, now, width, height) {
  const phase = reduceMotion.matches ? 1 : Math.min(1, Math.max(0, (now - demoCue.at) / 460));
  const x = (PICK_MIN + (PICK_MAX - PICK_MIN) * .245) * width;
  const y = STRING_Y[note.string] * height;
  const lift = (phase - .5) * Math.min(height * .058, 24);
  const radius = Math.min(width * .010, 9);
  ctx.save();
  ctx.shadowColor = "#ebffac";
  ctx.shadowBlur = 9;
  ctx.beginPath();
  ctx.moveTo(x + radius * 1.4, y + lift + radius * 2);
  ctx.quadraticCurveTo(x + radius * .7, y + lift + radius * .65, x, y + lift);
  ctx.strokeStyle = "#ddecaa";
  ctx.lineWidth = Math.max(4, radius * .8);
  ctx.lineCap = "round";
  ctx.stroke();
  circle(x, y + lift, radius * .65, "#f1ffb2", "#335243");
  ctx.restore();
  if (phase < 1) queuePaint();
}

function drawGuitar(width, height) {
  if (guitarDirty) {
    if (guitarCanvas.width !== canvas.width || guitarCanvas.height !== canvas.height) {
      guitarCanvas.width = canvas.width;
      guitarCanvas.height = canvas.height;
    }
    guitarCtx.setTransform(screen.dpr, 0, 0, screen.dpr, 0, 0);
    guitarCtx.clearRect(0, 0, width, height);
    paintGuitar(guitarCtx, width, height, { live: cameraPhase === "ready", wood: woodTexture });
    guitarDirty = false;
  }
  ctx.drawImage(guitarCanvas, 0, 0, width, height);
  let labels = fretNumbers;
  if (width < 540) {
    const active = new Set(practiceTarget?.remaining.map(note => note.fret));
    if (document.activeElement === canvas) active.add(boardCursor.fret);
    const positions = Array.from(active, fretX);
    const spaced = compactFretNumbers.filter(fret =>
      !positions.some(target => Math.abs(target - fretX(fret)) * width < 14));
    labels = [...spaced, ...active];
  }
  ctx.textAlign = "center";
  ctx.font = width < 540 ? "650 9px ui-monospace, monospace" : "650 11px ui-monospace, monospace";
  ctx.fillStyle = "#fbecd2";
  const overCamera = cameraPhase === "ready";
  if (overCamera) {
    ctx.strokeStyle = "#221d18";
    ctx.lineWidth = 2;
  }
  const y = (STRING_Y[0] - .065) * height;
  for (const fret of labels) {
    const x = fretX(fret) * width;
    if (overCamera) ctx.strokeText(String(fret), x, y);
    ctx.fillText(String(fret), x, y);
  }
  ctx.textAlign = "start";
}

function draw(now) {
  drawingFrame = undefined;
  const { width, height } = screen;
  if (!width || !height) return;
  ctx.clearRect(0, 0, width, height);
  drawGuitar(width, height);

  const frets = currentFrets();
  const expected = practiceTarget?.remaining ?? [];
  const showBridgeNumbers = height * (STRING_Y[1] - STRING_Y[0]) >= 11;
  for (const [string, position] of STRING_Y.entries()) {
    const y = position * height;
    const targets = expected.filter(note => note.string === string);
    const active = played.get(string);
    const energy = active ? now - active.at : Infinity;
    if (active && energy > 580) {
      played.delete(string);
      pitches.children[string]?.classList.remove("active");
    }
    const wave = active && energy <= 580 && !reduceMotion.matches ?
      7 * Math.exp(-energy / 220) * Math.sin(energy / 15) * active.velocity : 0;
    const nut = FRETS[1] * width;
    const bridge = PICK_MAX * width;
    const tuner = TUNER_POINTS[string];
    ctx.beginPath();
    ctx.moveTo(tuner.x * width, tuner.y * height);
    ctx.lineTo(nut, y);
    ctx.bezierCurveTo(nut + (bridge - nut) * .33, y - wave, nut + (bridge - nut) * .66, y + wave, bridge, y);
    ctx.lineWidth = (5 - string) * 0.22 + (targets.length ? 1.16 : 0.86);
    ctx.strokeStyle = frets[string] < 0 ? "#c0b9ac75" : strings[string];
    ctx.shadowBlur = active && energy <= 580 ? 13 : 2;
    ctx.shadowColor = active ? "#ffe09a" : "#130d09b3";
    ctx.stroke();
    ctx.shadowBlur = 0;

    if (showBridgeNumbers) {
      ctx.font = "650 10px ui-monospace, monospace";
      ctx.strokeStyle = "#252018";
      ctx.lineWidth = 2.1;
      ctx.strokeText(String(guitarNumber(string)), bridge + 9, y + 3.5);
      ctx.fillStyle = "#fff4dd";
      ctx.fillText(String(guitarNumber(string)), bridge + 9, y + 3.5);
    }

    for (const { fret } of targets) {
      const radius = Math.min(11, width * 0.022);
      circle(fretX(fret) * width, y, radius, "#dcf49642", "#deef9b");
      circle((PICK_MIN + (PICK_MAX - PICK_MIN) * 0.245) * width, y, Math.min(5, width * 0.01), "#deef9b");
    }
    if (frets[string] > 0) {
      circle(fretX(frets[string]) * width, y, Math.min(6.5, width * 0.018), "#ffce7c", "#382b1e");
    }
  }
  if (document.activeElement === canvas && !pointerStroke) {
    circle(fretX(boardCursor.fret) * width, STRING_Y[boardCursor.string] * height, Math.min(9, width * 0.018), "#eeecff40", "#f6e8ff");
  }
  for (const hand of handMarkers) {
    const center = hand.pinching ? hand.pinch ?? hand.tip : hand.tip;
    if (settings.points && Array.isArray(hand.points)) {
      for (const point of hand.points) circle(point.x * width, point.y * height, 2.1, "#a1e9dbba");
    }
    if (center) circle(center.x * width, center.y * height, 5.5, "#163d3380", hand.pinching ? "#ffce7c" : "#bbf0db");
  }
  if (fingerState) paintFingerGuide(ctx, width, height, { ...fingerState, now: reduceMotion.matches ? undefined : now });
  if (demoCue && practicePhase === "demo") {
    const demo = demoCue.fingers;
    if (demo.length) paintFingerGuide(ctx, width, height, { step: demo[0], placed: demo.slice(1), progress: 1 });
    for (const note of demoCue.event.notes) demoPick(note, now, width, height);
  }
  if (played.size || fingerState?.step && !reduceMotion.matches) queuePaint();
}

function flash(string, velocity) {
  played.set(string, { at: performance.now(), velocity });
  pitches.children[string]?.classList.add("active");
  queuePaint();
}

async function soundReady(play) {
  try {
    await audio.unlock();
    play();
  } catch {
    coach("Guitar audio load nahi ho paaya. Ek baar phir dabao.", "missed", "Guitar audio could not load. Tap or click again to retry.");
  }
}
function pluck(string, { velocity = 0.74, position = 0.27, delay = 0, noteLag = 0 } = {}) {
  if (fingerCoach.step && practicePhase === "practice") {
    coach("Pehle chamakte gole par ungli rakho. Phir taar bajana.", "wait", "Place your finger on the highlighted circle, then pluck.");
    if (!speakingPlacementCorrection) speakTarget();
    return;
  }
  const fret = currentFrets()[string];
  if (fret < 0) return;
  const when = audio.currentTime + delay;
  audio.pluck(TUNING[string] + fret, { velocity, position, when, tone: settings.tone, pan: (string - 2.5) * 0.12 });
  session.hit({ string, fret }, when - noteLag);
  if (delay) setTimeout(() => flash(string, velocity), delay * 1000);
  else flash(string, velocity);
}
function strum(reverse = false) {
  const order = [0, 1, 2, 3, 4, 5];
  if (reverse) order.reverse();
  for (const [tick, string] of order.entries()) {
    pluck(string, { velocity: 0.82 - tick * 0.049, delay: tick * 0.023, position: 0.22 });
  }
}

const hands = new GuitarHands({
  onFret: cameraFret,
  onPluck({ string, velocity, position, delay }) { pluck(string, { velocity, position, delay, noteLag: cameraNoteLag }); },
  onHands(values) {
    if (fingerCoach.step && practicePhase === "practice" && cameraPhase === "ready") fingerCoach.update(values, performance.now());
    else watchPracticeFinger(values);
    if (!values.length && !handMarkers.length) return;
    handMarkers = values;
    queuePaint();
  }
});

const cameraErrors = new Map([
  ["Allow camera access in your browser, then try again.", "Browser mein camera ki permission do, phir try karo."],
  ["No camera was found. You can still tap or click the strings.", "Camera nahi mila. Taar dabaa kar baja sakte ho."],
  ["The browser couldn’t read the camera. Check if another app is using it.", "Browser camera khol nahi paaya. Dekho koi doosri app camera chala rahi hai kya."],
  ["The camera couldn’t start. Try again or tap or click the strings to play.", "Camera nahi chala. Phir try karo ya taar dabaa kar bajao."],
  ["Camera hand tracking needs a compatible browser. You can still tap the strings and take lessons.",
    "Is browser mein camera hand tracking nahi chalti. Taar dabaa kar baja sakte ho aur lessons kar sakte ho."],
  ["Camera access ended. Start the camera to continue.", "Camera band ho gaya. Jaari rakhne ke liye camera phir chalu karo."],
  ["Hand tracking couldn’t load. Restart the camera to try again.", "Haath tracking load nahi hui. Camera phir chalu karo."],
  ["Hand tracking took too long to load. Restart the camera to try again.", "Haath tracking mein zyada waqt laga. Camera phir chalu karo."],
  ["Hand tracking stopped. Restart the camera to try again.", "Haath tracking ruk gayi. Camera phir chalu karo."],
  ["Hand tracking stopped responding. Restart the camera to try again.", "Haath tracking ka response ruk gaya. Camera phir chalu karo."],
  ["The camera frame couldn’t be read. Restart the camera to try again.", "Camera frame nahi padha gaya. Camera phir chalu karo."]
]);

function renderCameraControls() {
  const live = cameraPhase === "ready";
  const starting = cameraPhase === "starting" || cameraPhase === "loading";
  const labels = {
    off: ["Camera band hai", "Camera off"], starting: ["Camera khul raha hai", "Starting camera"],
    loading: ["Haath tracking load ho rahi hai", "Loading hand tracking"],
    ready: ["Haath tracking live", "Hand tracking on"], error: ["Camera available nahi hai", "Camera unavailable"]
  };
  buttonText(cameraState, tr(...(labels[cameraPhase] ?? labels.off)));
  cameraPrivacy.hidden = live || starting;
  buttonText(cameraButton, live || starting ? tr("Camera band karo", "Turn camera off") : tr("Camera on karo", "Turn camera on"));
  buttonText(boardStatus, live ? tr("Haath se bajao", "Play with hand tracking") :
    tr("Touch, mouse ya keyboard se bajao", "Play with touch, mouse or keyboard"));
}

const camera = new HandCamera(video, {
  onFrame(values, time) {
    if (cameraPhase === "ready" && !document.hidden && screen.width && screen.height) {
      // Grade the gesture at its camera exposure; play the sound as soon as it arrives.
      cameraNoteLag = Math.max(0, Math.min(0.095, (performance.now() - time) / 1000));
      hands.update(values, time, {
        mirror: settings.mirror, fretMode: settings.fretMode,
        aspect: screen.width / screen.height, sensitivity: settings.sensitivity
      });
    }
  },
  onState(state, detail) {
    cameraPhase = state;
    guitarDirty = true;
    queuePaint();
    const live = state === "ready";
    board.dataset.live = String(live);
    cameraState.dataset.state = state;
    renderCameraControls();
    if (!live) {
      hands.reset();
      held.clear();
      handMarkers = [];
      paintFrets();
    }
    if (state === "error") coach(cameraErrors.get(detail) ?? "Camera on nahi hua. Taar dabaa kar practice kar sakte ho.", "missed",
      detail || "The camera could not start. You can still tap or click the strings to practise.");
    fitCamera();
    renderFingerGuide();
  }
});

function renderPracticeControls() {
  const running = practicePhase === "practice" || practicePhase === "count-in";
  buttonText(practiceButton, running ? tr("Practice roko", "Stop practice") :
    practicePhase === "done" ? tr("Phir practice karo", "Practise again") : tr("Practice shuru", "Start practice"));
  buttonText(demoButton, practicePhase === "demo" ? tr("Demo roko", "Stop demo") : tr("Demo suno", "Play demo"));
  byId("tempo").disabled = running || practicePhase === "demo";
  byId("practice-mode").disabled = running;
}

const session = new PracticeSession(audio, {
  onState({ phase }) {
    practicePhase = phase;
    room.dataset.phase = phase;
    renderPracticeControls();
    if (phase === "count-in") coach("Pehle count suno. Uske baad pehli note bajao.", "ready", "Listen to the count-in, then play the first note.");
    if (phase === "demo") coach("Demo chal raha hai. Green circles mein note dekho.", "ready", "Watch for the notes in the green circles.");
    if (phase === "practice") {
      const guided = isZero() && practiceKind === "guided";
      coach(guided ? "Hara gola dekho. Ek baar mein ek hi taar par dhyaan do." : "Ab apni pehli awaaz bajao.",
        "ready", guided ? "Follow the green circle. Focus on one string at a time." : "Play your first note.");
    }
    if (phase === "paused") {
      coach("Paath pause par hai.", "ready", "Lesson paused.");
      beats.replaceChildren();
    }
    if (phase === "idle" || phase === "done") {
      stopTeacher();
      stopPlacement();
      demoCue = undefined;
      markTab(undefined);
      practiceTarget = undefined;
      independentPlacement = undefined;
      beats.replaceChildren();
      queuePaint();
    }
    updateVoiceControls();
    renderMini();
  },
  onDemoFinish() {
    const run = tutorRun;
    if (!run) {
      if (!isZero()) {
        coach("Ab wahi chhoti harkat khud try karo.", "ready", "Now try the same movement yourself.");
        speakLesson("after-demo");
      }
      return;
    }
    if (!run.replay || run.resumeAfterReplay) {
      launchTutor({ step: run.replay ? run.step : 2 });
      return;
    }
    tutorRun = undefined;
    pausedTutor = { run: { step: run.step } };
    renderMini();
  },
  onBeat({ beat, beats: count = 4, phase }) {
    if (!beat || phase === "idle") {
      beats.replaceChildren();
      return;
    }
    if (beats.children.length !== count) {
      beats.replaceChildren(...Array.from({ length: count }, () => document.createElement("i")));
    }
    for (const [i, mark] of [...beats.children].entries()) mark.classList.toggle("active", i + 1 === beat);
  },
  onTarget(target) {
    const newEvent = target.index !== practiceTarget?.index;
    if (newEvent && practiceTarget) stopTeacher();
    practiceTarget = target.event ? target : undefined;
    const event = target.event && (chapter.events[target.index] ?? target.event);
    independentPlacement = practicePhase === "practice" && session.state.mode === "wait" && event?.notes.length === 1 ?
      getFingering(event, chapter)[0] : undefined;
    byId("assist").hidden = practicePhase !== "practice" || !event || !event.notes.some(note => note.fret > 0);
    markTab(target.event ? target.index : undefined);
    if (target.event) {
      const notes = target.remaining?.length ? target.remaining : target.event.notes;
      if (practicePhase === "demo") {
        demoCue = { event, fingers: getFingering(event, chapter), at: performance.now() };
      } else if (practicePhase === "practice" && simpleRun() && practiceKind === "guided") {
        freshPlacement(target);
        if (newEvent && !fingerCoach.step) speakTarget(target);
      } else if (guideIndex !== undefined && target.index !== guideIndex) {
        stopPlacement();
      }
      const arrow = directionArrow(target.event.direction);
      targetPrompt("Ab bajao " + arrow + pairLabel(notes), "Play " + arrow + notes.map(englishNoteText).join(" · "));
    } else if (practicePhase !== "demo") {
      stopPlacement();
    }
    queuePaint();
  },
  onFeedback({ type, message, note, accepted, offsetMs }) {
    const remaining = practiceTarget?.remaining;
    const direction = practiceTarget?.event.direction;
    const en = englishPracticeText({ type, note, remaining, accepted, offsetMs, direction });
    if (isZero() && note && remaining?.length && type === "wrong-string") {
      coach("Koi baat nahi. " + guitarNumber(note.string) + " number ki taar baji. Ab " +
        noteText(remaining[0]) + " bajao. Hara gola wahi dikh raha hai.", type, en);
    } else if (isZero() && note && remaining?.length && type === "wrong-fret") {
      const target = remaining.find(item => item.string === note.string) ?? remaining[0];
      coach("Taar sahi mili. " + (target.fret ?
        "Ab ungli khaane " + target.fret + " ke hare gole par rakho." : "Baaye haath ki ungli utha lo, phir wahi taar bajao."), type, en);
    } else if (message) {
      coach(message, type, en);
    }
    if (type === "partial") stopTeacher();
    if (!settings.voiceEnabled || accepted || type === "missed") return;
    const target = spokenTarget(note);
    speakTeacher(speakPracticeCopy({ type, note, target, direction }),
      practiceKind + ":practice:" + practiceTarget?.index + ":" + type + ":" + target?.string + ":" + target?.fret);
  },
  onFinish(summary) {
    const item = practiceStartedOn;
    const run = tutorRun;
    const guidedDone = run?.step === 2 && summary.passed;
    if (item && summary.passed) {
      const score = Number.isFinite(summary.accuracy) ? Math.min(1, Math.max(0, summary.accuracy / 100)) : 1;
      if (run?.step === 3) {
        tutorRun = undefined;
        miniStep = 4;
        recallScore = score;
        recallPassed = false;
        renderRecall();
        byId("recall-question").focus({ preventScroll: window.innerWidth > 740 });
      } else if (!isZero()) {
        completeChapter(item, score);
      }
    } else if (run) {
      tutorRun = undefined;
      pausedTutor = { run, retry: true };
    }
    const result = !summary.passed ? "Demo suno aur dobara try karo." : isZero() ?
      practiceKind === "guided" ? "Saath wali practice ho gayi. Ab khud bajao." : "Shabaash. Ab paath ka sawaal dekho." :
      "Chapter complete!";
    const enResult = !summary.passed ? "Replay the demo and try again." : isZero() ?
      practiceKind === "guided" ? "Guided practice done. Try it on your own." : "Well done. Try the recall question." :
      "Chapter complete!";
    const scoreLabel = summary.correct + " / " + summary.total;
    targetPrompt(scoreLabel + " sahi. " + result, scoreLabel + " correct. " + enResult);
    const count = [summary.wrong ? summary.wrong + " galat inputs" : "", summary.missed ? summary.missed + " miss" : "",
      summary.early ? summary.early + " jaldi" : "", summary.late ? summary.late + " late" : ""].filter(Boolean).join(" · ");
    const enCount = [summary.wrong ? summary.wrong + " incorrect" : "", summary.missed ? summary.missed + " missed" : "",
      summary.early ? summary.early + " early" : "", summary.late ? summary.late + " late" : ""].filter(Boolean).join(" · ");
    coach(count || (summary.passed ? result : "Dheere bajao. Green note ko follow karo."),
      summary.passed ? "correct" : "missed", enCount || (summary.passed ? enResult : "Slow down and follow the highlighted note."));
    if (guidedDone) launchTutor({ step: 3, cue: "guided-done" });
    else speakLesson(!summary.passed ? "retry" : isZero() ? "recall" : "finish", true);
    renderMini();
  }
});

function canvasPoint(event) {
  const box = canvas.getBoundingClientRect();
  return { x: (event.clientX - box.left) / box.width, y: (event.clientY - box.top) / box.height };
}
function playPointerNotes(notes) {
  void soundReady(() => notes.forEach(({ string, position }, index) => pluck(string, { position, delay: index * .014 })));
}
function hitPointerNotes(notes) {
  for (const { string } of notes) pointerStroke.played.add(string);
  if (pointerStroke.pending) pointerStroke.pending.push(...notes);
  else playPointerNotes(notes);
}
canvas.addEventListener("pointerdown", event => {
  if (event.button !== 0 || pointerStroke) return;
  const point = canvasPoint(event);
  if (point.x >= PICK_MIN && point.x <= PICK_MAX) {
    const string = stringAt(point.y);
    // Touch and pen unlock audio on release. Once it is running, pluck as soon as a string is hit.
    const pending = event.pointerType !== "mouse" && audio.context?.state !== "running" ? [] : undefined;
    pointerStroke = { id: event.pointerId, last: point, played: new Set(), pending };
    canvas.setPointerCapture(event.pointerId);
    if (string >= 0) {
      hitPointerNotes([{ string, position: (point.x - PICK_MIN) / (PICK_MAX - PICK_MIN) }]);
    }
  } else {
    const at = fretAt(point.x, point.y);
    if (at) {
      Object.assign(boardCursor, at);
      setFret(at.string, at.fret);
    }
  }
});
canvas.addEventListener("pointermove", event => {
  if (pointerStroke?.id !== event.pointerId) return;
  const point = canvasPoint(event);
  const { last, played } = pointerStroke;
  pointerStroke.last = point;
  if (point.x < PICK_MIN || point.x > PICK_MAX || last.x < PICK_MIN || last.x > PICK_MAX || point.y === last.y) return;
  const hits = STRING_Y.map((y, string) => ({ string, t: (y - last.y) / (point.y - last.y) }))
    .filter(({ t, string }) => t > 0 && t <= 1 && !played.has(string)).sort((a, b) => a.t - b.t);
  if (hits.length) hitPointerNotes(hits);
});
for (const event of ["pointerup", "pointercancel", "lostpointercapture"]) {
  canvas.addEventListener(event, ({ pointerId, type }) => {
    if (pointerStroke?.id !== pointerId) return;
    const { pending } = pointerStroke;
    pointerStroke = undefined;
    if (type === "pointerup" && pending?.length) playPointerNotes(pending);
  });
}
canvas.addEventListener("focus", queuePaint);
canvas.addEventListener("blur", queuePaint);
canvas.addEventListener("keydown", event => {
  if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Enter"].includes(event.key)) return;
  event.preventDefault();
  if (event.key === "Enter") setFret(boardCursor.string, boardCursor.fret);
  else {
    const deltaString = Number(event.key === "ArrowDown") - Number(event.key === "ArrowUp");
    const deltaFret = Number(event.key === "ArrowRight") - Number(event.key === "ArrowLeft");
    boardCursor.string = Math.max(0, Math.min(5, boardCursor.string + deltaString));
    boardCursor.fret = Math.max(0, Math.min(12, boardCursor.fret + deltaFret));
    coach(noteText(boardCursor) + " select karne ke liye Enter dabao.", "ready", "Press Enter to select " + englishNoteText(boardCursor) + ".");
    queuePaint();
  }
});
window.addEventListener("keydown", event => {
  if (event.defaultPrevented || settingsDialog.open || event.repeat || event.ctrlKey || event.altKey || event.metaKey ||
      event.target.closest?.("input,select,button,summary,[contenteditable]")) return;
  if (/^[1-6]$/.test(event.key)) {
    void soundReady(() => pluck(6 - Number(event.key)));
  } else if (event.code === "Space") {
    event.preventDefault();
    void soundReady(() => strum(event.shiftKey));
  }
});

search.addEventListener("input", () => renderLibrary());
clearSearch.addEventListener("click", () => {
  search.value = "";
  renderLibrary(true);
  search.focus();
});
library.addEventListener("toggle", scrollCurrentLesson);
options.addEventListener("change", event => {
  const course = courseMap.get(event.target.value) ?? chosenCourse;
  if (!selectFromLibrary(course.chapters[0])) options.value = chosenCourse.id;
});
byId("previous").addEventListener("click", () => goChapter(-1));
byId("next").addEventListener("click", () => goChapter(1));
function openTutor() {
  const first = BEGINNER_COURSE.chapters.find(item => !completed.has(item.id)) ?? BEGINNER_COURSE.chapters[0];
  if (selectFromLibrary(first)) miniNext.focus();
}
byId("start-zero").addEventListener("click", openTutor);
byId("tutor-jump").addEventListener("click", openTutor);
recallNext.addEventListener("click", () => {
  if (!recallPassed) return;
  goChapter(1);
  byId("lesson-title").focus();
});
miniNext.addEventListener("click", () => {
  if (pauseGuidedLesson()) return;
  if (!pausedTutor?.inSession) {
    launchTutor(pausedTutor?.run);
    return;
  }
  tutorRun = pausedTutor.run;
  pausedTutor = undefined;
  if (!session.resume()) {
    launchTutor(tutorRun);
    return;
  }
  if (practicePhase === "practice" && practiceKind === "guided") speakTarget(practiceTarget, true);
});
miniRepeat.addEventListener("click", replayTutorDemo);
byId("settings-open").addEventListener("click", pauseGuidedLesson, { capture: true });

function repeatVoice() {
  if (tutorRun?.waiting) return;
  if (practicePhase === "practice") speakTarget(practiceTarget, true);
  else if (isZero() && miniStep > 0) {
    speakLesson(["intro", "after-demo", "guided", "solo", recallPassed ? "recall-right" : "recall"][miniStep], true);
  } else speakLesson("intro", true);
}

function changeLanguage(language) {
  if (settings.language === language) return;
  const currentTab = tabActive;
  const waiting = tutorRun?.waiting ? tutorRun : undefined;
  stopTeacher();
  settings.language = language;
  translateInterface(language);
  labelCourses();
  labelChords();
  renderChapterCopy();
  updateMode();
  renderRecallCopy();
  renderLibrary(true);
  renderTab();
  markTab(currentTab);
  renderCameraControls();
  renderPracticeControls();
  renderFingerGuide();
  if (feedbackCopy) buttonText(feedbackText, tr(...feedbackCopy));
  if (targetCopy) buttonText(targetLabel, tr(...targetCopy));
  paintFrets();
  persist();
  if (waiting) launchTutor(waiting);
  else if (settings.voiceEnabled && (!isZero() || tutorRun || miniStep === 4)) repeatVoice();
}
byId("language-hi").addEventListener("click", () => changeLanguage("hi"));
byId("language-en").addEventListener("click", () => changeLanguage("en"));

voiceToggle.addEventListener("click", () => {
  settings.voiceEnabled = !settings.voiceEnabled;
  if (!settings.voiceEnabled) stopTeacher();
  voice.setEnabled(settings.voiceEnabled);
  updateVoiceControls();
  persist();
  if (settings.voiceEnabled) repeatVoice();
});
voiceRepeat.addEventListener("click", () => {
  if (!voiceTabMuted) {
    repeatVoice();
    return;
  }
  if (!platform.unmuteTab) return;
  void platform.unmuteTab().then(muted => {
    if (muted === undefined) return;
    updateTabMute(muted);
    if (!voiceTabMuted) repeatVoice();
  }).catch(() => {});
});
byId("voice-rate").addEventListener("change", event => {
  settings.voiceRate = Number(event.target.value);
  voice.setRate(settings.voiceRate);
  persist();
});
byId("free-play").addEventListener("click", () => {
  tutorRun = pausedTutor = undefined;
  session.stop();
  stopTeacher();
  freePlay = !freePlay;
  if (freePlay) updateMode();
  else showChapter(chapter, false);
});
byId("reset-frets").addEventListener("click", () => {
  if (practicePhase === "paused") return;
  if (guideIndex !== undefined && practiceTarget) freshPlacement(practiceTarget, true);
  else clearFrets();
});
byId("strum").addEventListener("click", event => void soundReady(() => strum(event.shiftKey)));
byId("assist").addEventListener("click", () => {
  if (!practiceTarget || practicePhase !== "practice") return;
  freshPlacement(practiceTarget, true);
  revealGuitar();
});
byId("show-placement").addEventListener("click", () => {
  if (practicePhase === "practice" && practiceTarget) freshPlacement(practiceTarget, true);
});
chords.addEventListener("change", event => chooseShape(event.target.value));
byId("tempo").addEventListener("change", event => { event.target.value = safeBpm(event.target.value); });
for (const key of ["volume", "sensitivity"]) {
  byId(key).addEventListener("input", event => {
    settings[key] = Number(event.target.value);
    if (key === "volume") audio.setVolume(settings.volume / 100);
  });
  byId(key).addEventListener("change", persist);
}
for (const [id, key] of [["tone", "tone"], ["fret-mode", "fretMode"], ["practice-mode", "practiceMode"],
  ["mirror", "mirror"], ["hands", "points"]]) {
  byId(id).addEventListener("change", event => {
    const input = event.target;
    if (key === "mirror" || key === "fretMode") {
      hands.reset();
      held.clear();
      handMarkers = [];
    }
    settings[key] = input.type === "checkbox" ? input.checked : input.value;
    applySettings();
    paintFrets();
    persist();
  });
}
practiceButton.addEventListener("click", () => {
  if (isZero()) return;
  if (practicePhase === "practice" || practicePhase === "count-in") {
    session.stop();
    coach("Practice ruk gayi. Ready ho toh dobara start karo.", "ready", "Practice stopped. Start again when you're ready.");
    return;
  }
  startPracticing();
});
demoButton.addEventListener("click", () => {
  if (isZero()) return;
  if (practicePhase === "demo") {
    session.stop();
    coach("Demo ruk gaya. Ab khud try karo.", "ready", "Demo stopped. Try it yourself.");
    return;
  }
  startWatching();
});
cameraButton.addEventListener("click", () => {
  if (["ready", "starting", "loading"].includes(cameraPhase)) camera.stop();
  else {
    void soundReady(() => {});
    void camera.start();
  }
});
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) return;
  if (!pauseGuidedLesson()) stopTeacher();
  hands.reset();
  held.clear();
  handMarkers = [];
  if (!["idle", "done", "paused"].includes(practicePhase)) session.stop();
  paintFrets();
});
window.addEventListener("pagehide", () => {
  tutorRun = pausedTutor = undefined;
  stopTeacher();
  camera.stop();
  session.stop();
});
video.addEventListener("resize", fitCamera);
new ResizeObserver(resize).observe(board);

const wood = new Image();
wood.addEventListener("load", () => {
  woodTexture = wood;
  guitarDirty = true;
  queuePaint();
}, { once: true });
wood.src = new URL("./assets/spruce.jpg", import.meta.url).href;

setupOptions();
applySettings();
labelCourses();
showChapter(chapter, false);
void platform.loadProgress(dataKey).then(restore).catch(() => {});
if (platform.watchTabMute) void platform.watchTabMute(updateTabMute).catch(() => {});
