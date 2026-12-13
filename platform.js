export const platform = {
  version: "1.8.0",

  async loadProgress(key) {
    const value = localStorage.getItem(key);
    return value === null ? undefined : JSON.parse(value);
  },

  async saveProgress(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },

  async loadSampleBank() {
    if (document.createElement("audio").canPlayType('audio/ogg; codecs="vorbis"')) return undefined;
    const { sampleIndex } = await import("./sounds/index-aac.js");
    return { index: sampleIndex, suffix: "-aac" };
  }
};
