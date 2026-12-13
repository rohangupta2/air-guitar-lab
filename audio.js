import { sampleIndex } from "./sounds/index.js";

const limit = (value, low, high, fallback) => Number.isFinite(value)
  ? Math.min(high, Math.max(low, value)) : fallback;
const maxVoices = 24;
const amp = { steel: 0.76, nylon: 0.82, muted: 0.8 };

function createOutput(context, level) {
  const output = context.createGain();
  const compressor = context.createDynamicsCompressor();
  compressor.threshold.value = -14;
  compressor.knee.value = 16;
  compressor.ratio.value = 6;
  compressor.attack.value = 0.003;
  compressor.release.value = 0.105;
  output.gain.value = level;
  output.connect(compressor).connect(context.destination);
  return output;
}

function tuning(data, sampleRate, onset, note) {
  const stride = 3;
  const pitch = 440 * 2 ** ((note - 69) / 12);
  const period = sampleRate / (pitch * stride);
  const center = Math.round(period);
  const radius = Math.max(2, Math.ceil(period * 0.05));
  const first = onset + Math.round(sampleRate * 0.075);
  const last = Math.min(data.length - (center + radius) * stride, first + Math.round(sampleRate * 0.10));
  if (last - first < sampleRate * 0.05) return 1;
  const scores = [];
  let best = 0;
  for (let lag = center - radius; lag <= center + radius; lag += 1) {
    let same = 0, left = 0, right = 0;
    const offset = lag * stride;
    for (let i = first; i < last; i += stride) {
      const a = data[i], b = data[i + offset];
      same += a * b;
      left += a * a;
      right += b * b;
    }
    const coefficient = same / Math.max(1e-10, Math.sqrt(left * right));
    if (coefficient > (scores[best] ?? -Infinity)) best = scores.length;
    scores.push(coefficient);
  }
  if (scores[best] < 0.64 || best === 0 || best === scores.length - 1) return 1;
  const [left, mid, right] = scores.slice(best - 1, best + 2);
  const correction = limit(0.5 * (left - right) / (left + right - 2 * mid), -0.5, 0.5, 0);
  return limit((center - radius + best + correction) / period, 0.973, 1.027, 1);
}

async function decode(context, bytes, note) {
  let buffer = await context.decodeAudioData(bytes);
  const data = buffer.getChannelData(0);
  const initial = Math.min(data.length, Math.floor(buffer.sampleRate * 0.30));
  let peak = 0;
  for (let index = 0; index < initial; index += 1) peak = Math.max(peak, Math.abs(data[index]));
  const threshold = peak * 0.025;
  let onset = 0;
  while (onset < initial && Math.abs(data[onset]) <= threshold) onset += 1;
  if (!peak) throw new Error("The guitar recording contains no attack.");
  const pitchCorrection = tuning(data, buffer.sampleRate, onset, note);
  const longest = Math.floor(buffer.sampleRate * 4.8);
  if (buffer.length > longest) {
    const trimmed = context.createBuffer(buffer.numberOfChannels, longest, buffer.sampleRate);
    const fade = Math.round(buffer.sampleRate * 0.32);
    for (let channel = 0; channel < trimmed.numberOfChannels; channel += 1) {
      trimmed.copyToChannel(buffer.getChannelData(channel).subarray(0, longest), channel);
      const tail = trimmed.getChannelData(channel);
      for (let index = longest - fade; index < longest; index += 1) tail[index] *= (longest - 1 - index) / fade;
    }
    buffer = trimmed;
  }
  return {
    buffer,
    pitchCorrection,
    offset: Math.max(0, onset / buffer.sampleRate - 0.0017),
    level: limit(0.43 / peak, 0.46, 3.1, 1)
  };
}

function connectVoice(context, output, source, filter, volume, pan, when, envelope, onEnd) {
  const panner = context.createStereoPanner();
  const gain = context.createGain();
  panner.pan.value = pan;
  gain.gain.setValueAtTime(0, when);
  gain.gain.linearRampToValueAtTime(volume, when + 0.002);
  if (envelope) {
    gain.gain.setValueAtTime(volume, when + envelope.hold);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + envelope.end);
  }
  source.connect(filter).connect(gain).connect(panner).connect(output);
  source.onended = () => {
    source.disconnect();
    filter.disconnect();
    gain.disconnect();
    panner.disconnect();
    onEnd?.();
  };
  return () => {
    const time = context.currentTime;
    try {
      if (time >= when) {
        gain.gain.cancelScheduledValues(time);
        gain.gain.setTargetAtTime(0, time, 0.005);
      }
      source.stop(time + (time >= when ? 0.024 : 0));
    } catch {
      // A naturally finished source is already silent.
    }
  };
}

function wav(buffer) {
  const channels = buffer.numberOfChannels;
  const frameSize = 2 * channels;
  const bytes = buffer.length * frameSize;
  const file = new ArrayBuffer(44 + bytes);
  const view = new DataView(file);
  const text = (offset, value) => {
    for (let index = 0; index < value.length; index += 1) view.setUint8(offset + index, value.charCodeAt(index));
  };
  text(0, "RIFF");
  view.setUint32(4, 36 + bytes, true);
  text(8, "WAVE");
  text(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, channels, true);
  view.setUint32(24, buffer.sampleRate, true);
  view.setUint32(28, buffer.sampleRate * frameSize, true);
  view.setUint16(32, frameSize, true);
  view.setUint16(34, 16, true);
  text(36, "data");
  view.setUint32(40, bytes, true);
  const tracks = Array.from({ length: channels }, (_, index) => buffer.getChannelData(index));
  for (let frame = 0; frame < buffer.length; frame += 1) {
    for (let channel = 0; channel < channels; channel += 1) {
      const sample = limit(tracks[channel][frame], -1, 1, 0);
      view.setInt16(44 + (frame * channels + channel) * 2, Math.round(sample * (sample < 0 ? 32768 : 32767)), true);
    }
  }
  return new Blob([file], { type: "audio/wav" });
}

export class GuitarAudio {
  constructor({ loadSampleBank } = {}) {
    this.loadSampleBank = loadSampleBank;
    this.volume = 0.75;
    this.banks = { steel: new Map(), nylon: new Map() };
    this.active = new Map();
  }

  get currentTime() {
    return this.context?.currentTime ?? 0;
  }

  async unlock() {
    if (!this.context) {
      this.context = new AudioContext({ latencyHint: "interactive" });
      this.output = createOutput(this.context, this.volume);
    }
    const resume = this.context.state === "running" ? Promise.resolve() : this.context.resume();
    this.ready ??= this.load().catch(error => {
      this.ready = undefined;
      throw error;
    });
    await Promise.all([resume, this.ready]);
  }

  async load() {
    const format = await this.loadSampleBank?.();
    const loadLayers = await this.openSampleBank(format?.starter ?? format);
    await loadLayers([2]);

    // On the website, start with a handful of real guitar samples. Fill in the
    // remaining pitches and dynamics as the full recordings finish downloading.
    this.dynamicReady = (async () => {
      const loadFullLayers = format?.starter ? await this.openSampleBank(format) : loadLayers;
      if (format?.starter) await loadFullLayers([2]);
      await loadFullLayers([1, 3]);
    })().catch(error => console.warn("Guitar recordings could not finish loading.", error));
  }

  async openSampleBank({ index = sampleIndex, suffix = "" } = {}) {
    const files = await Promise.all(Object.keys(this.banks).map(async tone => {
      const response = await fetch(new URL(`./sounds/${tone}${suffix}.bin`, import.meta.url), {
        signal: AbortSignal.timeout?.(30000)
      });
      if (!response.ok) throw new Error("Could not open the local guitar recordings.");
      const bytes = await response.arrayBuffer();
      const expected = index[tone].at(-1);
      if (!expected || bytes.byteLength !== expected[2] + expected[3]) {
        throw new Error("The local guitar recordings are incomplete.");
      }
      return { tone, bytes };
    }));
    return async layers => {
      const samples = files.flatMap(({ tone, bytes }) => index[tone]
        .filter(([, layer]) => layers.includes(layer))
        .map(([note, layer, start, length]) => ({ tone, note, layer, start, length, bytes })));
      for (let index = 0; index < samples.length; index += 6) {
        await Promise.all(samples.slice(index, index + 6).map(async sample => {
          const { tone, note, layer, start, length, bytes } = sample;
          const recording = await decode(this.context, bytes.slice(start, start + length), note);
          this.banks[tone].set(note * 4 + layer, { ...recording, note, layer });
        }));
      }
    };
  }

  setVolume(value) {
    this.volume = limit(value, 0, 1, this.volume);
    if (this.output) this.output.gain.setTargetAtTime(this.volume, this.currentTime, 0.012);
  }

  pick(note, tone, velocity) {
    const layer = velocity < 0.40 ? 1 : velocity < 0.77 ? 2 : 3;
    const recordings = this.banks[tone === "nylon" ? "nylon" : "steel"];
    const direct = recordings.get(note * 4 + layer);
    if (direct) return direct;
    let nearest;
    let best = Infinity;
    for (const recording of recordings.values()) {
      const score = Math.abs(recording.note - note) * 3 + Math.abs(recording.layer - layer);
      if (score >= best) continue;
      nearest = recording;
      best = score;
    }
    return nearest;
  }

  createPluck(context, output, midi, options, onEnd) {
    if (!Number.isFinite(midi)) return undefined;
    const note = Math.round(limit(midi, 40, 88, 64));
    const velocity = limit(options.velocity, 0.06, 1, 0.75);
    const position = limit(options.position, 0.03, 0.97, 0.30);
    const pan = limit(options.pan, -1, 1, 0);
    const tone = Object.hasOwn(amp, options.tone) ? options.tone : "steel";
    const when = Math.max(context.currentTime, Number.isFinite(options.when) ? options.when : context.currentTime);
    const recording = this.pick(note, tone, velocity);
    if (!recording) return undefined;
    const source = context.createBufferSource();
    source.buffer = recording.buffer;
    source.playbackRate.value = recording.pitchCorrection * 2 ** ((note - recording.note) / 12);
    const filter = context.createBiquadFilter();
    const edge = Math.abs(position - 0.5) * 2;
    filter.type = "lowpass";
    filter.Q.value = Math.SQRT1_2;
    filter.frequency.value = tone === "muted" ? 1700 + velocity * 1000 :
      (tone === "nylon" ? 3100 : 5000) + 6400 * (edge * 0.48 + velocity * 0.52);
    const volume = amp[tone] * recording.level * (0.12 + 0.88 * velocity ** 1.18);
    const envelope = tone === "muted" ? { hold: 0.028, end: 0.155 + velocity * 0.22 } : undefined;
    const cancel = connectVoice(context, output, source, filter, volume, pan, when, envelope, onEnd);
    source.start(when, recording.offset);
    if (envelope) source.stop(when + envelope.end);
    return cancel;
  }

  pluck(midi, options = {}) {
    if (this.context?.state !== "running") return undefined;
    if (this.active.size >= maxVoices) {
      const oldest = this.active.entries().next().value;
      oldest[1]();
      this.active.delete(oldest[0]);
    }
    const token = {};
    const voice = this.createPluck(this.context, this.output, midi, options, () => this.active.delete(token));
    if (!voice) return undefined;
    this.active.set(token, voice);
    return voice;
  }

  tick(when = this.currentTime, accent = false) {
    if (this.context?.state !== "running") return undefined;
    const oscillator = this.context.createOscillator();
    const filter = this.context.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.value = 400;
    oscillator.frequency.value = accent ? 1570 : 1050;
    const start = Math.max(this.currentTime, Number.isFinite(when) ? when : this.currentTime);
    const cancel = connectVoice(this.context, this.output, oscillator, filter, accent ? 0.21 : 0.13,
      0, start, { hold: 0.006, end: 0.055 });
    oscillator.start(start);
    oscillator.stop(start + 0.055);
    return cancel;
  }

  async render(events, duration) {
    await this.unlock();
    await this.dynamicReady;
    const seconds = limit(duration, 0.125, 120, 1);
    const rate = 44100;
    const context = new OfflineAudioContext(2, Math.ceil(seconds * rate), rate);
    const output = createOutput(context, this.volume);
    output.gain.setValueAtTime(this.volume, Math.max(0, seconds - 0.015));
    output.gain.linearRampToValueAtTime(0, seconds);
    for (const event of events.slice(0, 4800)) {
      if (!event || !Number.isFinite(event.offset) || event.offset < 0 || event.offset >= seconds) continue;
      this.createPluck(context, output, event.midi, { ...event, when: event.offset });
    }
    return wav(await context.startRendering());
  }
}
