const FRAME_INTERVAL = 1000 / 30;
const TRACKER_TIMEOUT = 18000;
const FRAME_TIMEOUT = 3000;
const MAX_FRAME_EDGE = 512;
const CAMERA_UNSUPPORTED = "Camera hand tracking needs a compatible browser. You can still tap the strings and take lessons.";

function describeCameraError(error) {
  switch (error?.name) {
    case "NotAllowedError": return "Allow camera access in your browser, then try again.";
    case "NotFoundError": return "No camera was found. You can still tap or click the strings.";
    case "NotReadableError": return "The browser couldn’t read the camera. Check if another app is using it.";
    default: return "The camera couldn’t start. Try again or tap or click the strings to play.";
  }
}

export class HandCamera {
  constructor(video, { onFrame, onState }) {
    this.video = video;
    this.onFrame = onFrame;
    this.onState = onState;
  }

  async start() {
    if (this.session) return false;
    if (!navigator.mediaDevices?.getUserMedia || typeof Worker !== "function" ||
        typeof OffscreenCanvas === "undefined" || !OffscreenCanvas.prototype.transferToImageBitmap) {
      this.onState("error", CAMERA_UNSUPPORTED);
      return false;
    }
    const session = { lastSent: -Infinity, lastFrameId: -1 };
    this.session = session;
    this.onState("starting");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: { width: { ideal: 1280 }, height: { ideal: 720 }, frameRate: { ideal: 30, max: 30 },
          facingMode: "user" }
      });
      if (this.session !== session) {
        for (const track of stream.getTracks()) track.stop();
        return false;
      }
      session.stream = stream;
      const track = stream.getVideoTracks()[0];
      if (!track || track.readyState !== "live") throw new Error("Camera stopped");
      track.addEventListener("ended", () => {
        this.fail(session, "Camera access ended. Start the camera to continue.");
      }, { once: true });
      this.video.muted = true;
      this.video.playsInline = true;
      this.video.srcObject = stream;
      await this.video.play();
      if (this.session !== session) return false;
      this.onState("loading");
      session.canvas = new OffscreenCanvas(1, 1);
      session.context = session.canvas.getContext("2d", { alpha: false });
      session.worker = new Worker(new URL("./hand-worker.js", import.meta.url));
      session.worker.addEventListener("message", event => this.receive(session, event.data));
      session.worker.addEventListener("error", event => {
        event.preventDefault();
        this.fail(session, "Hand tracking couldn’t load. Restart the camera to try again.");
      });
      session.timeout = setTimeout(() => {
        this.fail(session, "Hand tracking took too long to load. Restart the camera to try again.");
      }, TRACKER_TIMEOUT);
      session.worker.postMessage({ type: "start" });
      return true;
    } catch (error) {
      this.fail(session, describeCameraError(error));
      return false;
    }
  }

  receive(session, data) {
    if (this.session !== session) return;
    if (data?.type === "ready" && !session.ready) {
      clearTimeout(session.timeout);
      session.ready = true;
      this.onState("ready");
      this.schedule(session);
    } else if (data?.type === "frame" && session.busy) {
      clearTimeout(session.timeout);
      session.busy = false;
      if (!document.hidden && Array.isArray(data.hands) && Number.isFinite(data.time)) {
        this.onFrame(data.hands, data.time);
      }
      // If a newer decoded frame arrived while inference was busy, start on
      // that frame now instead of waiting until the next display callback.
      const next = session.latestFrame;
      if (next) this.submit(session, next.time, next.id);
    } else if (data?.type === "error") {
      this.fail(session, "Hand tracking stopped. Restart the camera to try again.");
    }
  }

  schedule(session) {
    if (this.session !== session) return;
    const { video } = this;
    if (typeof video.requestVideoFrameCallback === "function") {
      session.videoCallback = video.requestVideoFrameCallback((now, frame) => {
        this.schedule(session);
        // WebKit can report the same media time for successive live camera frames.
        this.nextFrame(session, now, frame.presentedFrames ?? frame.mediaTime);
      });
    } else {
      session.animation = requestAnimationFrame(now => {
        this.schedule(session);
        this.nextFrame(session, now, video.currentTime);
      });
    }
  }

  nextFrame(session, time, id) {
    session.latestFrame = { time, id };
    this.submit(session, time, id);
  }

  submit(session, now, frameId) {
    if (this.session !== session || session.busy || document.hidden || this.video.readyState < 2 ||
        frameId === session.lastFrameId || now - session.lastSent < FRAME_INTERVAL - 3) return;
    const { videoWidth, videoHeight } = this.video;
    if (!videoWidth || !videoHeight) return;
    const scale = Math.min(1, MAX_FRAME_EDGE / Math.max(videoWidth, videoHeight));
    const width = Math.max(1, Math.round(videoWidth * scale));
    const height = Math.max(1, Math.round(videoHeight * scale));
    const { canvas, context } = session;
    let image;
    try {
      if (canvas.width !== width) canvas.width = width;
      if (canvas.height !== height) canvas.height = height;
      context.drawImage(this.video, 0, 0, width, height);
      image = canvas.transferToImageBitmap();
      session.worker.postMessage({ type: "frame", image, time: now }, [image]);
      session.lastSent = now;
      session.lastFrameId = frameId;
      session.busy = true;
      session.timeout = setTimeout(() => {
        this.fail(session, "Hand tracking stopped responding. Restart the camera to try again.");
      }, FRAME_TIMEOUT);
    } catch {
      image?.close();
      this.fail(session, "The camera frame couldn’t be read. Restart the camera to try again.");
    }
  }

  fail(session, detail) {
    if (this.session !== session) return;
    this.release(session);
    this.onState("error", detail);
  }

  stop() {
    if (!this.session) return;
    this.release(this.session);
    this.onState("off");
  }

  release(session) {
    this.session = undefined;
    if (session.videoCallback !== undefined) this.video.cancelVideoFrameCallback(session.videoCallback);
    if (session.animation !== undefined) cancelAnimationFrame(session.animation);
    clearTimeout(session.timeout);
    session.worker?.terminate();
    for (const track of session.stream?.getTracks() ?? []) track.stop();
    if (this.video.srcObject === session.stream) {
      this.video.pause();
      this.video.srcObject = null;
    }
    this.onFrame([], performance.now());
  }
}
