import videoUrl from './assets/RUNNING SKELETON-GREEN SCREEN.mp4';
import audioUrl from './assets/Bad To The Bone Riff Sound Effect.mp3';

const HOUR_MS = 60 * 60 * 1000;
const EVENT_CHANCE = 0.10;
const EVENT_DURATION_MS = 5000;

let active = false;
let rafId = null;
let timeoutId = null;
let intervalId = null;

let overlay = null;
let canvas = null;
let ctx = null;
let video = null;
let audio = null;

function ensureOverlay() {
  if (overlay) return;

  overlay = document.createElement('div');
  overlay.id = 'easter-egg-overlay';
  overlay.style.position = 'fixed';
  overlay.style.inset = '0';
  overlay.style.width = '100vw';
  overlay.style.height = '100vh';
  overlay.style.display = 'none';
  overlay.style.alignItems = 'center';
  overlay.style.justifyContent = 'center';
  overlay.style.background = 'transparent';
  overlay.style.zIndex = '2147483647';
  overlay.style.pointerEvents = 'none';
  overlay.style.overflow = 'hidden';

  canvas = document.createElement('canvas');
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.display = 'block';
  canvas.style.objectFit = 'contain';
  overlay.appendChild(canvas);

  video = document.createElement('video');
  video.src = videoUrl;
  video.preload = 'auto';
  video.loop = false;
  video.muted = true;
  video.playsInline = true;
  video.style.display = 'none';

  audio = document.createElement('audio');
  audio.src = audioUrl;
  audio.preload = 'auto';
  audio.loop = false;
  audio.style.display = 'none';

  document.body.appendChild(overlay);
  document.body.appendChild(video);
  document.body.appendChild(audio);

  ctx = canvas.getContext('2d');
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
}

function resizeCanvas() {
  if (!canvas) return;
  const width = window.innerWidth;
  const height = window.innerHeight;
  canvas.width = width;
  canvas.height = height;
}

function chromaKeyFrame() {
  if (!video || !ctx || !canvas) return;
  if (video.readyState < 2) {
    rafId = window.requestAnimationFrame(chromaKeyFrame);
    return;
  }

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imageData.data;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    const isGreenBackground = g > 100 && r < 140 && b < 140 && g > r * 1.2 && g > b * 1.2;
    if (isGreenBackground) {
      data[i + 3] = 0;
    }
  }

  ctx.putImageData(imageData, 0, 0);
  rafId = window.requestAnimationFrame(chromaKeyFrame);
}

function stopEvent() {
  if (!active) return;

  active = false;
  if (rafId) {
    window.cancelAnimationFrame(rafId);
    rafId = null;
  }
  if (timeoutId) {
    window.clearTimeout(timeoutId);
    timeoutId = null;
  }
  if (overlay) {
    overlay.style.display = 'none';
  }
  if (video) {
    video.pause();
    video.currentTime = 0;
  }
  if (audio) {
    audio.pause();
    audio.currentTime = 0;
  }
}

function startEvent() {
  if (active) return;
  ensureOverlay();

  active = true;
  overlay.style.display = 'flex';
  overlay.style.opacity = '1';

  video.currentTime = 0;
  audio.currentTime = 0;

  const playVideo = () => {
    video.play().catch(() => {});
    audio.play().catch(() => {});
  };

  if (video.readyState >= 2) {
    playVideo();
  } else {
    video.addEventListener('canplaythrough', playVideo, { once: true });
  }

  chromaKeyFrame();
  timeoutId = window.setTimeout(stopEvent, EVENT_DURATION_MS);
}

function maybeTriggerEvent() {
  if (active) return;
  if (Math.random() <= EVENT_CHANCE) {
    startEvent();
  }
}

export function initRandomEasterEgg() {
  ensureOverlay();
  intervalId = window.setInterval(maybeTriggerEvent, HOUR_MS);
}

export function cleanupRandomEasterEgg() {
  if (intervalId) {
    window.clearInterval(intervalId);
    intervalId = null;
  }
  stopEvent();
  if (overlay && overlay.parentNode) {
    overlay.parentNode.removeChild(overlay);
  }
  if (video && video.parentNode) {
    video.parentNode.removeChild(video);
  }
  if (audio && audio.parentNode) {
    audio.parentNode.removeChild(audio);
  }
  overlay = null;
  canvas = null;
  ctx = null;
  video = null;
  audio = null;
}
