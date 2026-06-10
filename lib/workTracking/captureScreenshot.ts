import { formatElapsed } from "./format";

const MAX_CAPTURE_WIDTH = 1280;
const MAX_BASE64_LENGTH = 1_800_000;

/** Hidden video element kept alive for repeated desktop frame grabs. */
let captureVideo: HTMLVideoElement | null = null;

function drawProgressOverlay(ctx: CanvasRenderingContext2D, elapsedSeconds: number) {
  const label = `Tracked: ${formatElapsed(elapsedSeconds)}`;
  const timeLabel = new Date().toLocaleString();
  const pad = 12;
  ctx.font = "bold 16px monospace";
  const w = Math.max(ctx.measureText(label).width, ctx.measureText(timeLabel).width) + pad * 2;
  const h = 56;
  ctx.fillStyle = "rgba(5, 150, 105, 0.92)";
  ctx.fillRect(pad, pad, w, h);
  ctx.fillStyle = "#ffffff";
  ctx.fillText(label, pad * 2, pad + 22);
  ctx.font = "12px monospace";
  ctx.fillText(timeLabel, pad * 2, pad + 42);
}

function canvasToJpeg(canvas: HTMLCanvasElement, elapsedSeconds?: number): string {
  const out = document.createElement("canvas");
  const scale = Math.min(1, MAX_CAPTURE_WIDTH / canvas.width);
  out.width = Math.max(1, Math.round(canvas.width * scale));
  out.height = Math.max(1, Math.round(canvas.height * scale));
  const ctx = out.getContext("2d");
  if (!ctx) return canvas.toDataURL("image/jpeg", 0.5);

  ctx.drawImage(canvas, 0, 0, out.width, out.height);
  if (typeof elapsedSeconds === "number") {
    drawProgressOverlay(ctx, elapsedSeconds);
  }

  for (const quality of [0.55, 0.45, 0.35, 0.25]) {
    const dataUrl = out.toDataURL("image/jpeg", quality);
    if (dataUrl.length <= MAX_BASE64_LENGTH) return dataUrl;
  }
  return out.toDataURL("image/jpeg", 0.2);
}

function ensureCaptureVideo(): HTMLVideoElement {
  if (captureVideo) return captureVideo;
  captureVideo = document.createElement("video");
  captureVideo.muted = true;
  captureVideo.playsInline = true;
  captureVideo.setAttribute("playsinline", "true");
  captureVideo.style.cssText =
    "position:fixed;left:-9999px;top:-9999px;width:1px;height:1px;opacity:0;pointer-events:none;";
  document.body.appendChild(captureVideo);
  return captureVideo;
}

async function attachStreamToVideo(stream: MediaStream): Promise<HTMLVideoElement> {
  const video = ensureCaptureVideo();
  if (video.srcObject !== stream) {
    video.srcObject = stream;
  }
  if (video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) {
    await new Promise<void>((resolve, reject) => {
      const timeout = window.setTimeout(() => reject(new Error("video timeout")), 10000);
      const onReady = () => {
        window.clearTimeout(timeout);
        video.removeEventListener("loadeddata", onReady);
        resolve();
      };
      video.addEventListener("loadeddata", onReady);
      video.onerror = () => {
        window.clearTimeout(timeout);
        reject(new Error("video error"));
      };
    });
  }
  await video.play().catch(() => undefined);
  return video;
}

async function captureFromDisplayStream(stream: MediaStream): Promise<HTMLCanvasElement | null> {
  const track = stream.getVideoTracks()[0];
  if (!track || track.readyState === "ended") return null;

  try {
    const video = await attachStreamToVideo(stream);
    await new Promise((r) => requestAnimationFrame(r));

    const w = video.videoWidth;
    const h = video.videoHeight;
    if (!w || !h) return null;

    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.drawImage(video, 0, 0, w, h);
    return canvas;
  } catch {
    return null;
  }
}

type DisplayMediaOptions = DisplayMediaStreamOptions & {
  preferCurrentTab?: boolean;
  selfBrowserSurface?: "include" | "exclude";
  monitorTypeSurfaces?: "include" | "exclude";
  surfaceSwitching?: "include" | "exclude";
};

/**
 * Prompt user to share their **entire screen** (desktop).
 * They must pick "Entire Screen" / monitor in the browser dialog.
 */
export async function requestDisplayCaptureStream(): Promise<MediaStream | null> {
  if (!navigator.mediaDevices?.getDisplayMedia) return null;
  try {
    const options: DisplayMediaOptions = {
      video: {
        displaySurface: { ideal: "monitor" },
        width: { ideal: 1920, max: 3840 },
        height: { ideal: 1080, max: 2160 },
        frameRate: { ideal: 5, max: 15 },
      } as MediaTrackConstraints,
      audio: false,
      selfBrowserSurface: "exclude",
      monitorTypeSurfaces: "include",
      surfaceSwitching: "include",
    };
    return await navigator.mediaDevices.getDisplayMedia(options);
  } catch {
    try {
      return await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: false,
      });
    } catch {
      return null;
    }
  }
}

export function getDisplaySurfaceType(stream: MediaStream | null): string | null {
  const track = stream?.getVideoTracks()[0];
  if (!track) return null;
  const settings = track.getSettings() as MediaTrackSettings & { displaySurface?: string };
  return settings.displaySurface ?? null;
}

export function isDesktopCaptureStream(stream: MediaStream | null): boolean {
  const surface = getDisplaySurfaceType(stream);
  return surface === "monitor";
}

export function stopDisplayCaptureStream(stream: MediaStream | null | undefined) {
  stream?.getTracks().forEach((t) => t.stop());
  if (captureVideo) {
    captureVideo.srcObject = null;
  }
}

/**
 * Capture desktop/screen from an active getDisplayMedia stream.
 * Works even when the user switches to another app (tab may be hidden).
 */
export async function capturePageScreenshot(
  elapsedSeconds?: number,
  displayStream?: MediaStream | null,
): Promise<string | null> {
  if (typeof window === "undefined") return null;

  if (!displayStream?.active) return null;

  const canvas = await captureFromDisplayStream(displayStream);
  if (!canvas || canvas.width < 50 || canvas.height < 50) return null;

  return canvasToJpeg(canvas, elapsedSeconds);
}
