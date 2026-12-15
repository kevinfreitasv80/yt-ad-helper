import { CONFIG } from "../config.js";

const originalRates = new WeakMap();

export function controlPlayback(video, isAd) {
  if (!video) return;

  if (isAd) {
    if (!originalRates.has(video)) {
      originalRates.set(video, video.playbackRate);
    }

    if (video.playbackRate !== CONFIG.adPlaybackRate) {
      video.playbackRate = CONFIG.adPlaybackRate;
    }
  } else if (originalRates.has(video)) {
    video.playbackRate = originalRates.get(video);
    originalRates.delete(video);
  }
}
