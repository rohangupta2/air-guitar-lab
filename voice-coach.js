const hindiLocale = /^hi(?:[-_]|$)/i;
const englishLocale = /^en(?:[-_]|$)/i;
const voiceLoadMs = 6000;
const recordingLoadMs = 4500;

export class VoiceCoach {
  #synth = globalThis.speechSynthesis;
  #enabled = false;
  #rate = 1;
  #active;
  #recent = new Map();
  #waitingForVoices;
  #lastState;
  #onState;
  #recordings;
  #locale;
  #context;
  #buffers = new Map();

  constructor({ recordings, locale = () => "hi", onState = () => {} } = {}) {
    this.#recordings = recordings;
    this.#locale = locale;
    this.#onState = onState;
    this.#synth?.addEventListener("voiceschanged", () => {
      if (!this.#enabled) return;
      if (this.#active?.waitingForVoice && this.#voice()) this.#speak(this.#active);
      else if (!this.#active) this.#idleState();
    });
  }

  setEnabled(enabled) {
    this.#enabled = Boolean(enabled);
    if (!this.#enabled) {
      this.stop();
      return;
    }
    if (this.#active) return;
    this.#idleState();
  }

  setRate(rate) {
    if (!Number.isFinite(rate)) return;
    this.#rate = Math.min(1.2, Math.max(0.65, rate));
  }

  stop() {
    const job = this.#active;
    if (job) this.#finish(job, false, true);
    else this.#idleState();
  }

  say(text, { key, force = false } = {}) {
    const line = text?.trim();
    if (!this.#enabled || !line) return Promise.resolve(false);
    const cue = key ?? line;
    const now = performance.now();
    if (!force && (this.#active?.cue === cue || now - this.#recent.get(cue) < 1800)) {
      return Promise.resolve(false);
    }
    this.#recent.delete(cue);
    this.#recent.set(cue, now);
    if (this.#recent.size > 24) this.#recent.delete(this.#recent.keys().next().value);
    if (this.#active) this.#finish(this.#active, false, true, false);

    return new Promise(resolve => {
      const job = { cue, line, resolve };
      this.#active = job;
      const segments = this.#recordings?.(line);
      if (segments?.length && globalThis.AudioContext) this.#playRecording(job, segments);
      else this.#speak(job);
    });
  }

  #voice() {
    const voices = this.#synth?.getVoices() ?? [];
    if (this.#locale() === "en") {
      return voices.find(voice => voice.localService && voice.lang.toLowerCase() === "en-in") ??
        voices.find(voice => voice.localService && englishLocale.test(voice.lang));
    }
    return voices.find(voice => voice.localService && hindiLocale.test(voice.lang));
  }

  #idleState() {
    clearTimeout(this.#waitingForVoices);
    if (!this.#enabled) {
      this.#publish("off");
    } else if (this.#recordings && globalThis.AudioContext) {
      this.#publish("ready");
    } else if (globalThis.SpeechSynthesisUtterance && this.#voice()) {
      this.#publish("ready");
    } else if (this.#synth && globalThis.SpeechSynthesisUtterance) {
      this.#publish("loading");
      this.#waitingForVoices = setTimeout(() => {
        if (this.#enabled && !this.#active) this.#publish("unavailable");
      }, voiceLoadMs);
    } else {
      this.#publish("unavailable");
    }
  }

  #loadBuffer(context, url) {
    let buffer = this.#buffers.get(url);
    if (!buffer) {
      buffer = fetch(url).then(response => {
        if (!response.ok) throw new Error("Voice recording could not load.");
        return response.arrayBuffer();
      }).then(bytes => context.decodeAudioData(bytes)).catch(error => {
        if (this.#buffers.get(url) === buffer) this.#buffers.delete(url);
        throw error;
      });
    }
    this.#buffers.delete(url);
    this.#buffers.set(url, buffer);
    if (this.#buffers.size > 5) this.#buffers.delete(this.#buffers.keys().next().value);
    return buffer;
  }

  #playRecording(job, segments) {
    const fallBack = () => {
      if (this.#active !== job || job.nativeFallback) return;
      job.nativeFallback = true;
      this.#cancelRecording(job);
      this.#speak(job);
    };
    this.#publish("loading");
    job.timer = setTimeout(fallBack, recordingLoadMs);

    try {
      if (!this.#context) {
        try {
          this.#context = new AudioContext({ latencyHint: "interactive", sampleRate: 22050 });
        } catch (error) {
          if (error?.name !== "NotSupportedError") throw error;
          this.#context = new AudioContext({ latencyHint: "interactive" });
        }
      }
      const context = this.#context;
      const resume = context.state === "running" ? Promise.resolve() : context.resume();
      // Resume from the initiating click, before reading the files.
      const decoded = segments.map(({ url }) => this.#loadBuffer(context, url));
      void Promise.all([resume, ...decoded]).then(([, ...buffers]) => {
        if (this.#active !== job || job.nativeFallback) return;
        clearTimeout(job.timer);
        let when = context.currentTime + 0.012;
        const rate = this.#rate;
        const gain = context.createGain();
        gain.connect(context.destination);
        job.gain = gain;
        job.sources = [];
        for (const [index, { start, end }] of segments.entries()) {
          const buffer = buffers[index];
          const duration = Math.min(end, buffer.duration) - start;
          if (!Number.isFinite(start) || start < 0 || !(duration > 0)) throw new Error("Voice clip is out of range.");
          const source = context.createBufferSource();
          source.buffer = buffer;
          source.playbackRate.value = rate;
          source.connect(gain);
          source.start(when, start, duration);
          job.sources.push(source);
          when += duration / rate;
        }
        job.sources.at(-1).onended = () => this.#finish(job, true);
        this.#publish("speaking", "recording");
      }).catch(fallBack);
    } catch {
      fallBack();
    }
  }

  #cancelRecording(job) {
    if (!job.gain) return;
    const gain = job.gain;
    job.gain = undefined;
    gain.disconnect();
    for (const source of job.sources) {
      source.onended = null;
      source.stop();
      source.disconnect();
    }
  }

  #speak(job) {
    if (this.#active !== job) return;
    clearTimeout(job.timer);
    const voice = this.#voice();
    const Utterance = globalThis.SpeechSynthesisUtterance;
    if (!voice || !Utterance) {
      if (this.#synth && Utterance && !job.waitingForVoice) {
        job.waitingForVoice = true;
        this.#publish("loading");
        job.timer = setTimeout(() => this.#speak(job), voiceLoadMs);
      } else {
        this.#finish(job, false, false, false);
        this.#publish("unavailable");
      }
      return;
    }
    job.waitingForVoice = false;
    const line = job.line;
    const utterance = new Utterance(line);
    job.utterance = utterance;
    utterance.voice = voice;
    utterance.lang = voice.lang;
    utterance.rate = this.#rate;
    utterance.onstart = () => {
      if (this.#active === job) this.#publish("speaking", "local", voice.name);
    };
    utterance.onend = () => this.#finish(job, true);
    utterance.onerror = event => {
      if (this.#active !== job) return;
      this.#finish(job, false, false, false);
      this.#publish("error", "local", voice.name, event.error);
    };
    this.#publish("loading");
    job.timer = setTimeout(() => {
      if (this.#active !== job) return;
      this.#finish(job, false, true, false);
      this.#publish("error", "local", voice.name, "timeout");
    }, Math.max(4500, line.length * 200 / this.#rate));
    try {
      this.#synth.speak(utterance);
    } catch {
      this.#finish(job, false, false, false);
      this.#publish("error", "local", voice.name, "unavailable");
    }
  }

  #finish(job, played, cancel = false, showIdle = true) {
    if (this.#active !== job) return;
    this.#active = undefined;
    clearTimeout(job.timer);
    if (cancel) this.#cancelRecording(job);
    else job.gain?.disconnect();
    if (job.utterance) {
      job.utterance.onstart = null;
      job.utterance.onend = null;
      job.utterance.onerror = null;
      if (cancel) this.#synth.cancel();
    }
    job.resolve(played);
    if (showIdle) this.#idleState();
  }

  #publish(status, source, voice, error) {
    const prior = this.#lastState;
    if (prior?.status === status && prior.source === source && prior.voice === voice && prior.error === error) return;
    this.#lastState = { status, source, voice, error };
    this.#onState(this.#lastState);
  }
}
