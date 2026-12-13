export const platform = {
  version: "1.9.1",

  async loadProgress(key) {
    const value = localStorage.getItem(key);
    return value === null ? undefined : JSON.parse(value);
  },

  async saveProgress(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },

  async loadSampleBank() {
    if (document.createElement("audio").canPlayType('audio/ogg; codecs="vorbis"')) {
      const { sampleIndex } = await import("./sounds/index-quick.js");
      return { starter: { index: sampleIndex, suffix: "-quick" } };
    }
    const [{ sampleIndex }, { sampleIndex: starterIndex }] = await Promise.all([
      import("./sounds/index-aac.js"), import("./sounds/index-aac-quick.js")
    ]);
    return {
      index: sampleIndex,
      suffix: "-aac",
      starter: { index: starterIndex, suffix: "-aac-quick" }
    };
  }
};
