"use strict";

importScripts("vendor/vision.js", "vendor/vision-factory.js");

const localURL = path => new URL(path, self.location.href).href;
let tracker;
let started = false;
let lastTime = -1;

async function start() {
  if (started) return;
  started = true;
  self.ModuleFactory = self.snapVisionFactory;
  tracker = await self.SnapVision.HandLandmarker.createFromOptions({
    wasmBinaryPath: localURL("vendor/vision.wasm")
  }, {
    baseOptions: { modelAssetPath: localURL("models/hand_landmarker.task") },
    runningMode: "VIDEO",
    numHands: 2,
    minHandDetectionConfidence: 0.5,
    minHandPresenceConfidence: 0.46,
    minTrackingConfidence: 0.48
  });
  self.postMessage({ type: "ready" });
}

function track(image, time) {
  try {
    if (!tracker || !(image instanceof ImageBitmap) || !Number.isFinite(time)) return;
    lastTime = Math.max(time, lastTime + 1);
    const result = tracker.detectForVideo(image, lastTime);
    const hands = result.landmarks?.map((points, index) => ({
      points,
      handedness: result.handedness?.[index]?.[0]?.categoryName
    })) ?? [];
    self.postMessage({ type: "frame", hands, time });
  } finally {
    image?.close();
  }
}

self.addEventListener("message", async ({ data }) => {
  try {
    if (data?.type === "start") await start();
    if (data?.type === "frame") track(data.image, data.time);
  } catch {
    self.postMessage({ type: "error" });
  }
});
