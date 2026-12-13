const STANDARD_TUNING = [40, 45, 50, 55, 59, 64];
const STRING_NAMES = ["moti E", "A", "D", "G", "B", "patli E"];
const LOOK_AHEAD = 0.14;
const PUMP_MS = 24;
const LEAD = 0.085;
const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
const noteKey = ({ string, fret }) => string * 24 + fret;
const validNote = note => Number.isInteger(note?.string) && note.string >= 0 && note.string < 6 &&
  Number.isInteger(note.fret) && note.fret >= 0 && note.fret <= 12;

function createLesson(chapter, bpm) {
  if (!Array.isArray(chapter?.events) || !chapter.events.length || chapter.events.length > 512) return null;
  const tempo = Math.round(clamp(Number.isFinite(bpm) ? bpm : Number.isFinite(chapter.bpm) ? chapter.bpm : 76, 36, 220));
  const secondsPerBeat = 60 / tempo;
  const events = [];
  for (const event of chapter.events) {
    if (!Number.isFinite(event?.beat) || event.beat < 0 || event.beat > 128 ||
        (events.length && event.beat <= events.at(-1).beat) ||
        !Array.isArray(event.notes) || !event.notes.length || event.notes.length > 6 ||
        event.notes.some(note => !validNote(note)) || new Set(event.notes.map(note => note.string)).size < event.notes.length) {
      return null;
    }
    const notes = event.notes.map(({ string, fret }) => ({ string, fret }));
    const direction = ["up", "down"].includes(event.direction) ? event.direction : undefined;
    if (direction) notes.sort((a, b) => direction === "down" ? a.string - b.string : b.string - a.string);
    events.push({ beat: event.beat, notes, label: typeof event.label === "string" ? event.label : undefined, direction });
  }
  const meterText = typeof chapter.meter === "string" ? /^([2-7])\/([48])$/.exec(chapter.meter) : null;
  const meterValue = meterText ? Number(meterText[1]) : chapter.meter?.beats ?? chapter.meter;
  const meter = Number.isInteger(meterValue) && meterValue >= 2 && meterValue <= 7 ? meterValue : 4;
  // Chapter beats and BPM are in quarter notes, even when the click counts eighths.
  const quartersPerClick = meterText?.[2] === "8" ? 0.5 : 1;
  const secondsPerClick = secondsPerBeat * quartersPerClick;
  const compound = meter === 6 && quartersPerClick === 0.5;
  const beats = Math.max(events.at(-1).beat + 0.5, Number.isFinite(chapter.beats) ?
    clamp(chapter.beats, 1, 129) : meter * quartersPerClick);
  const targets = events.map((event, index) => {
    const chord = event.notes.length > 1;
    const center = event.beat * secondsPerBeat;
    const previousGap = index > 0 ? (event.beat - events[index - 1].beat) * secondsPerBeat : Infinity;
    const nextGap = index < events.length - 1 ? (events[index + 1].beat - event.beat) * secondsPerBeat : Infinity;
    const early = Math.min(chord ? 0.16 : 0.19, secondsPerBeat * 0.32, previousGap * 0.44);
    const late = Math.min(chord ? 0.31 : 0.19, secondsPerBeat * (chord ? 0.48 : 0.32), nextGap * 0.53);
    return { center, early, late };
  });
  return { events, targets, meter, beats, secondsPerBeat, quartersPerClick, secondsPerClick, compound, bpm: tempo };
}

function describe({ string, fret }) {
  return STRING_NAMES[string] + " string " + (fret ? "par fret " + fret : "khuli");
}

function series(notes) {
  return notes.map(describe).join(", ");
}

export class PracticeSession {
  #lesson;
  #phase = "idle";
  #mode;
  #index = 0;
  #remaining = new Set();
  #groupOffset;
  #correct = 0;
  #wrong = 0;
  #missed = 0;
  #early = 0;
  #late = 0;
  #timer;
  #start = 0;
  #countStart = 0;
  #clickBeat = 0;
  #displayBeat = -1;
  #demoAudioIndex = 0;
  #demoDisplayIndex = -1;
  #voices = [];
  #tuning = STANDARD_TUNING;
  #demoTone = "steel";
  #lastMiss;
  #paused;

  constructor(audio, { onState = () => {}, onBeat = () => {}, onFeedback = () => {},
    onTarget = () => {}, onFinish = () => {}, onDemoFinish = () => {} } = {}) {
    this.audio = audio;
    this.onState = onState;
    this.onBeat = onBeat;
    this.onFeedback = onFeedback;
    this.onTarget = onTarget;
    this.onFinish = onFinish;
    this.onDemoFinish = onDemoFinish;
  }

  get state() {
    return { phase: this.#phase, mode: this.#mode, bpm: this.#lesson?.bpm };
  }

  start(chapter, { bpm, mode = "wait" } = {}) {
    const lesson = createLesson(chapter, bpm);
    if (!lesson || !["wait", "tempo"].includes(mode)) return false;
    this.#prepare(lesson, mode);
    if (mode === "wait") {
      this.#setPhase("practice");
    } else {
      this.#countStart = this.audio.currentTime + LEAD;
      this.#start = this.#countStart + lesson.meter * lesson.secondsPerClick;
      this.#setPhase("count-in");
      this.#timer = setInterval(() => this.#pump(), PUMP_MS);
    }
    this.#setTarget(0);
    if (mode === "tempo") this.#pump();
    return true;
  }

  playDemo(chapter, { bpm, tuning = STANDARD_TUNING, tone = "steel" } = {}) {
    const lesson = createLesson(chapter, bpm);
    if (!lesson || !Array.isArray(tuning) || tuning.length !== 6 ||
        tuning.some(midi => !Number.isInteger(midi) || midi < 24 || midi > 84)) return false;
    this.#prepare(lesson, "demo");
    this.#tuning = tuning.slice();
    this.#demoTone = ["steel", "nylon", "muted"].includes(tone) ? tone : "steel";
    this.#start = this.audio.currentTime + LEAD;
    this.#setPhase("demo");
    this.#setTarget(0);
    this.#timer = setInterval(() => this.#pump(), PUMP_MS);
    this.#pump();
    return true;
  }

  stop() {
    this.#cancel(true);
    this.#paused = undefined;
    this.#lesson = undefined;
    this.#mode = undefined;
    this.#setPhase("idle");
    this.#setTarget(0);
    this.onBeat({ beat: 0, bar: 0, phase: "idle", accent: false });
  }

  pause() {
    if (!["demo", "count-in", "practice"].includes(this.#phase)) return false;
    const at = this.audio.currentTime;
    if (this.#phase === "demo") {
      // Requeue notes that were scheduled ahead but have not sounded.
      const { events, secondsPerBeat } = this.#lesson;
      this.#demoAudioIndex = this.#demoDisplayIndex + 1;
      while (this.#demoAudioIndex < events.length &&
          this.#start + events[this.#demoAudioIndex].beat * secondsPerBeat <= at) this.#demoAudioIndex += 1;
    }
    if (this.#mode === "tempo") {
      const seconds = this.#lesson.secondsPerClick;
      this.#clickBeat = Math.min(this.#clickBeat, Math.max(0, Math.floor((at - this.#countStart) / seconds) + 1));
    }
    this.#paused = { phase: this.#phase, at };
    this.#cancel(true);
    this.#setPhase("paused");
    return true;
  }

  resume() {
    if (!this.#paused) return false;
    const { phase, at } = this.#paused;
    const duration = this.audio.currentTime - at;
    this.#paused = undefined;
    this.#start += duration;
    this.#countStart += duration;
    this.#setPhase(phase);
    if (this.#mode === "demo" || this.#mode === "tempo") {
      this.#timer = setInterval(() => this.#pump(), PUMP_MS);
      this.#pump();
    }
    return true;
  }

  hit(note, when = this.audio.currentTime) {
    if (!validNote(note) || !Number.isFinite(when) || !this.#lesson) return false;
    if (this.#phase === "count-in") {
      if (when < this.#start) {
        this.onFeedback({ type: "wait", message: "Count-in suno. Pehli beat se shuru karo.", note });
        return false;
      }
      this.#setPhase("practice");
    }
    if (this.#phase !== "practice") return false;
    const timed = this.#mode === "tempo";
    const elapsed = when - this.#start;
    if (timed) this.#expireTargets(elapsed);
    const event = this.#lesson.events[this.#index];
    const timing = this.#lesson.targets[this.#index];
    const currentMatch = event?.notes.some(target => noteKey(target) === noteKey(note));
    const offset = timing ? elapsed - timing.center : Infinity;
    if (timed && (!currentMatch || offset < -timing.early) && this.#reportLate(note, elapsed)) return false;
    if (!event) {
      if (timed) this.#wrongNote("extra", "Phrase poori ho gayi. Agli beat se pehle ruk jao.", note);
      return false;
    }

    const offsetMs = timed ? Math.round(offset * 1000) : undefined;
    if (timed && offset < -timing.early) {
      this.#early += 1;
      this.#wrongNote("early", "Thoda jaldi. " + Math.abs(offsetMs) + " ms baad beat aayegi.", note, offsetMs);
      return false;
    }
    const targetNote = event.notes.find(item => item.string === note.string);
    if (!targetNote) {
      this.#wrongNote("wrong-string", describe(note) + " baji. Ab " + series(this.#notesLeft(event)) + " bajao.", note);
      return false;
    }
    if (targetNote.fret !== note.fret) {
      const instruction = targetNote.fret ? "Fret " + targetNote.fret + " pakdo." : "Fret chhodo aur khuli string bajao.";
      this.#wrongNote("wrong-fret", STRING_NAMES[note.string] + " string sahi hai. " + instruction, note);
      return false;
    }
    const key = noteKey(note);
    if (!this.#remaining.has(key)) {
      this.#wrongNote("extra", "Ye note baj chuki hai. Ab " + series(this.#notesLeft(event)) + " bajao.", note);
      return false;
    }
    if (event.direction) {
      const next = this.#notesLeft(event)[0];
      if (noteKey(next) !== key) {
        const sweep = event.direction === "down" ? "Down strum mein moti se patli taraf jao." :
          "Up strum mein patli se moti taraf jao.";
        this.#wrongNote("wrong-direction", sweep + " Ab " + describe(next) + " bajao.", note);
        return false;
      }
    }
    this.#remaining.delete(key);
    this.#groupOffset ??= offsetMs;

    if (this.#remaining.size) {
      this.#publishTarget();
      this.onFeedback({ type: "partial", message: "Sahi! Ab " + series(this.#notesLeft(event)) + " bhi bajao.", note,
        offsetMs, accepted: true });
      return true;
    }
    this.#correct += 1;
    const onset = this.#groupOffset;
    const early = timed && onset < -50;
    const late = timed && onset > 50;
    this.#early += Number(early);
    this.#late += Number(late);
    const type = early ? "early" : late ? "late" : "correct";
    const message = early || late ? "Note sahi hai. " + Math.abs(onset) + " ms " + (early ? "jaldi." : "late.") :
      timed ? "Sahi note, sahi beat!" : "Bilkul sahi!";
    this.onFeedback({ type, message, note, offsetMs: onset, accepted: true });
    this.#setTarget(this.#index + 1);
    if (!timed && this.#index >= this.#lesson.events.length) this.#finish();
    return true;
  }

  #prepare(lesson, mode) {
    this.#cancel(true);
    this.#paused = undefined;
    this.#lesson = lesson;
    this.#mode = mode;
    this.#index = 0;
    this.#remaining.clear();
    this.#correct = 0;
    this.#wrong = 0;
    this.#missed = 0;
    this.#early = 0;
    this.#late = 0;
    this.#lastMiss = undefined;
    this.#clickBeat = 0;
    this.#displayBeat = -1;
    this.#demoAudioIndex = 0;
    this.#demoDisplayIndex = -1;
  }

  #setPhase(phase) {
    this.#phase = phase;
    this.#displayBeat = -1;
    this.onState(this.state);
  }

  #notesLeft(event) {
    return event.notes.filter(note => this.#remaining.has(noteKey(note)));
  }

  #publishTarget() {
    const events = this.#lesson?.events;
    const event = events?.[this.#index] ?? null;
    this.onTarget({ event, index: this.#index, total: events?.length ?? 0, remaining: event ? this.#notesLeft(event) : [] });
  }

  #setTarget(index) {
    this.#index = index;
    this.#groupOffset = undefined;
    this.#remaining = new Set(this.#lesson?.events[index]?.notes.map(noteKey));
    this.#publishTarget();
  }

  #wrongNote(type, message, note, offsetMs) {
    this.#wrong += 1;
    this.onFeedback({ type, message, note, offsetMs, accepted: false });
  }

  #reportLate(note, elapsed) {
    const missed = this.#lastMiss;
    if (!missed || elapsed - missed.center > Math.min(0.42, this.#lesson.secondsPerBeat * 0.65) ||
        !missed.remaining.some(target => noteKey(target) === noteKey(note))) return false;
    const offsetMs = Math.round((elapsed - missed.center) * 1000);
    this.#late += 1;
    this.#wrongNote("late", "Note sahi thi, par " + offsetMs + " ms late. Click ke saath bajao.", note, offsetMs);
    return true;
  }

  #expireTargets(elapsed) {
    const { targets, events } = this.#lesson;
    while (this.#index < events.length && elapsed > targets[this.#index].center + targets[this.#index].late) {
      const remaining = this.#notesLeft(events[this.#index]);
      this.#lastMiss = { center: targets[this.#index].center, remaining };
      this.#missed += 1;
      this.onFeedback({ type: "missed", message: "Beat nikal gayi. Yahan " + series(remaining) + " bajani thi.",
        note: remaining[0], accepted: false });
      this.#setTarget(this.#index + 1);
    }
  }

  #finish() {
    const total = this.#lesson.events.length;
    const accuracy = Math.round(100 * this.#correct / (total + this.#wrong));
    const result = { mode: this.#mode, correct: this.#correct, total, wrong: this.#wrong, missed: this.#missed,
      early: this.#early, late: this.#late, accuracy, passed: this.#mode === "wait" ? this.#correct === total : accuracy >= 75 };
    this.#cancel(false);
    this.#setPhase("done");
    this.onBeat({ beat: 0, bar: 0, phase: "done", accent: false });
    this.onFinish(result);
  }

  #cancel(stopVoices) {
    clearInterval(this.#timer);
    this.#timer = undefined;
    if (stopVoices) {
      for (const voice of this.#voices) voice.cancel();
      this.#voices.length = 0;
    }
  }

  #queueVoice(cancel, when, lifetime) {
    if (typeof cancel === "function") this.#voices.push({ cancel, until: when + lifetime });
  }

  #playDemoFrame(now) {
    const { events, secondsPerBeat, beats } = this.#lesson;
    while (this.#demoAudioIndex < events.length) {
      const event = events[this.#demoAudioIndex];
      const when = this.#start + event.beat * secondsPerBeat;
      if (when > now + LOOK_AHEAD) break;
      this.#demoAudioIndex += 1;
      if (when < now - 0.13) continue;
      const rake = Math.min(0.027, secondsPerBeat * 0.045);
      for (const [i, note] of event.notes.entries()) {
        const at = Math.max(now, when + rake * i);
        const cancel = this.audio.pluck(this.#tuning[note.string] + note.fret, {
          velocity: event.notes.length === 1 ? 0.73 : 0.64,
          position: 0.36, tone: this.#demoTone, when: at, pan: (note.string - 2.5) * 0.065
        });
        this.#queueVoice(cancel, at, 3.5);
      }
    }
    while (this.#demoDisplayIndex + 1 < events.length &&
        now >= this.#start + events[this.#demoDisplayIndex + 1].beat * secondsPerBeat) {
      this.#demoDisplayIndex += 1;
      this.#setTarget(this.#demoDisplayIndex);
    }
    if (now >= this.#start + beats * secondsPerBeat + 0.18) {
      this.stop();
      this.onDemoFinish();
    }
  }

  #pump() {
    if (!this.#lesson) return;
    const now = this.audio.currentTime;
    this.#voices = this.#voices.filter(voice => voice.until > now);
    const { beats, meter, secondsPerBeat, quartersPerClick, secondsPerClick, targets } = this.#lesson;
    if (this.#phase === "demo") {
      this.#playDemoFrame(now);
      if (this.#phase === "demo") this.#showBeat(now, this.#start);
      return;
    }
    const lastClick = meter + Math.ceil(beats / quartersPerClick);
    while (this.#clickBeat < lastClick) {
      const when = this.#countStart + this.#clickBeat * secondsPerClick;
      if (when > now + LOOK_AHEAD) break;
      const accent = this.#accent(this.#clickBeat);
      this.#clickBeat += 1;
      if (when < now - 0.05) continue;
      this.#queueVoice(this.audio.tick?.(Math.max(now, when), accent), when, 0.3);
    }
    if (now >= this.#start && this.#phase === "count-in") this.#setPhase("practice");
    const counting = this.#phase === "count-in";
    if (counting) {
      this.#showBeat(now, this.#countStart, true);
      return;
    }
    const elapsed = now - this.#start;
    this.#expireTargets(elapsed);
    const end = targets.at(-1).center + targets.at(-1).late;
    if (elapsed >= Math.max(end + 0.01, beats * secondsPerBeat)) this.#finish();
    else this.#showBeat(now, this.#start);
  }

  #accent(index) {
    const { compound, meter } = this.#lesson;
    const place = index % meter;
    return place === 0 || (compound && place === 3);
  }

  #showBeat(now, start, counting = false) {
    const { meter, secondsPerClick } = this.#lesson;
    const elapsed = now - start;
    const index = elapsed >= 0 ? Math.floor(elapsed / secondsPerClick + 0.000001) : -1;
    if (index < 0 || index === this.#displayBeat) return;
    this.#displayBeat = index;
    this.onBeat({ beat: index % meter + 1, beats: meter, bar: counting ? 0 : Math.floor(index / meter) + 1,
      phase: this.#phase, accent: this.#accent(index) });
  }
}
