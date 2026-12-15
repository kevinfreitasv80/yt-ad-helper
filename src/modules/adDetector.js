import { CONFIG } from "../config.js";

export function detectAd() {
  const player = document.querySelector(CONFIG.selectors.adPlayer);

  const bar = document.querySelector(CONFIG.selectors.adBar);

  const isAdShowing = player?.classList.contains("ad-showing");

  return Boolean(bar || isAdShowing);
}
