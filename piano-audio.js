const LOWEST_NOTE = 21; // A0
const HIGHEST_NOTE = 108; // C8
const SAMPLE_SPACING = 3;
const SAMPLE_COUNT = (HIGHEST_NOTE - LOWEST_NOTE) / SAMPLE_SPACING + 1;
// Pitch offsets measured in the recordings, ordered in minor thirds from A0.
const TUNING_CENTS = [
  -24.2, -24.1, -17.2, -10.5, -7.3, -11, -11, -5.4, -5.5,
  -4.1, 3.5, 1.2, 5.7, 4.6, 8.5, 3.5, 7.7, 10.1, 13, 4.8, 8.1, 7.9,
  11.5, 13.7, 12, 22.6, 18.6, 27.4, 38.5, 99.4
];
const BANK_MAGIC = 0x41475032; // AGP2
const BANK_HEADER_SIZE = 4 + 4 * SAMPLE_COUNT;
const MAX_VOICES = 24;
const limit = (value, minimum, maximum) => Math.max(minimum, Math.min(maximum, value));

function sampleLevel(buffer) {
  const initialFrames = Math.min(buffer.length, Math.floor(buffer.sampleRate * 0.36));
  let peak = 0;
  for (let channel = 0; channel < buffer.numberOfChannels; channel++) {
    const data = buffer.getChannelData(channel);
    for (let index = 0; index < initialFrames; index++) {
      peak = Math.max(peak, Math.abs(data[index]));
    }
  }
  if (peak < 0.001) throw new Error("A piano recording is empty.");
  return limit(0.57 / peak, 0.6, 2.6);
}

async function decodeBank(context, bytes) {
  if (bytes.byteLength < BANK_HEADER_SIZE) throw new Error("The piano recordings are incomplete.");
  const header = new DataView(bytes);
  if (header.getUint32(0) !== BANK_MAGIC) throw new Error("The piano recordings are invalid.");

  let offset = BANK_HEADER_SIZE;
  const encodings = [];
  for (let index = 0; index < SAMPLE_COUNT; index++) {
    const length = header.getUint32(4 + 4 * index, true);
    if (!length || offset + length > bytes.byteLength) throw new Error("A piano recording is incomplete.");
    encodings.push(bytes.slice(offset, offset + length));
    offset += length;
  }
  if (offset !== bytes.byteLength) throw new Error("The piano recordings do not match their index.");

  return Promise.all(encodings.map(async (encoding, index) => {
    const buffer = await context.decodeAudioData(encoding);
    const note = LOWEST_NOTE + index * SAMPLE_SPACING;
    return { tunedPitch: note + TUNING_CENTS[index] / 100, buffer, level: sampleLevel(buffer) };
  }));
}

export class PianoAudio {
  constructor() {
    this.volume = 0.75;
    this.voices = new Map();
  }

  get currentTime() {
    return this.context?.currentTime ?? 0;
  }

  preload() {
    if (this.samples) return Promise.resolve();
    this.bankRequest ??= (async () => {
      const url = new URL("./sounds/piano.bin?v=2", import.meta.url);
      const response = await fetch(url, { signal: AbortSignal.timeout?.(18000) });
      if (!response.ok) throw new Error("The piano recordings could not load.");
      return response.arrayBuffer();
    })().catch(error => {
      this.bankRequest = undefined;
      throw error;
    });
    return this.bankRequest;
  }

  async unlock() {
    if (!this.context) {
      this.context = new AudioContext({ latencyHint: "interactive" });
      this.output = this.context.createGain();
      this.output.gain.value = this.volume;
      const compressor = this.context.createDynamicsCompressor();
      compressor.threshold.value = -11;
      compressor.knee.value = 14;
      compressor.ratio.value = 5;
      compressor.attack.value = 0.003;
      compressor.release.value = 0.13;
      this.output.connect(compressor).connect(this.context.destination);
    }
    // Ask for playback during the tap or key press, before waiting on the recording bank.
    const resume = this.context.state === "running" ? Promise.resolve() : this.context.resume();
    this.ready ??= this.preload().then(bytes => decodeBank(this.context, bytes)).then(samples => {
      this.samples = samples;
      this.bankRequest = undefined;
    }).catch(error => {
      this.bankRequest = undefined;
      this.ready = undefined;
      throw error;
    });
    await Promise.all([resume, this.ready]);
  }

  setVolume(level) {
    if (!Number.isFinite(level)) return;
    this.volume = limit(level, 0, 1);
    this.output?.gain.setTargetAtTime(this.volume, this.currentTime, 0.025);
  }

  play(midi, { when, velocity = 0.78, duration } = {}) {
    const { context, samples } = this;
    if (context?.state !== "running" || !samples ||
        !Number.isInteger(midi) || midi < LOWEST_NOTE || midi > HIGHEST_NOTE) return undefined;
    when = Number.isFinite(when) ? Math.max(when, context.currentTime) : context.currentTime;
    velocity = Number.isFinite(velocity) ? limit(velocity, 0.05, 1) : 0.78;
    if (this.voices.size >= MAX_VOICES) this.voices.values().next().value(true);

    const sample = samples[Math.round((midi - LOWEST_NOTE) / SAMPLE_SPACING)];
    const source = context.createBufferSource();
    source.buffer = sample.buffer;
    source.playbackRate.value = 2 ** ((midi - sample.tunedPitch) / 12);
    const tone = context.createBiquadFilter();
    tone.type = "lowpass";
    tone.frequency.value = Math.min(context.sampleRate * 0.47, 1900 + 13500 * velocity ** 1.65);
    tone.Q.value = 0.15;
    const level = context.createGain();
    level.gain.value = sample.level * velocity ** 1.4;
    source.connect(tone).connect(level).connect(this.output);

    const naturalRelease = 0.032 + (HIGHEST_NOTE - midi) * 0.00052;
    let stopAt = Infinity;
    if (Number.isFinite(duration)) {
      const releaseAt = when + Math.max(0.035, duration);
      level.gain.setTargetAtTime(0, releaseAt, naturalRelease);
      stopAt = releaseAt + naturalRelease * 5.5;
    }

    const release = (immediate = false) => {
      if (!this.voices.delete(source)) return;
      const current = context.currentTime;
      if (current < when) {
        source.stop(current);
        return;
      }
      const decay = immediate ? 0.012 : naturalRelease;
      level.gain.cancelScheduledValues(current);
      level.gain.setTargetAtTime(0, current, decay);
      source.stop(Math.min(stopAt, current + decay * 5.5));
    };

    source.onended = () => {
      this.voices.delete(source);
      source.disconnect();
      tone.disconnect();
      level.disconnect();
    };
    this.voices.set(source, release);
    source.start(when);
    if (Number.isFinite(stopAt)) source.stop(stopAt);
    return () => release();
  }

  stopAll() {
    for (const release of this.voices.values()) release(true);
  }
}
