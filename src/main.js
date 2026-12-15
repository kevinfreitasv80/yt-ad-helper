import { CONFIG } from "./config.js";

import { detectAd } from "./modules/adDetector.js";
import { skipAd } from "./modules/adSkipper.js";
import { controlPlayback } from "./modules/playbackController.js";

function check() {
  const video = document.querySelector(CONFIG.selectors.video);

  if (!video) return;

  const isAd = detectAd();

  controlPlayback(video, isAd);

  if (isAd) {
    skipAd();
  }
}

// Primeira verificação
check();

// Verificação contínua
setInterval(check, CONFIG.checkInterval);

// Eventos de navegação do YouTube
document.addEventListener("yt-navigate-finish", check);
document.addEventListener("yt-page-data-updated", check);

console.log("[AdHelper] Iniciado com sucesso!");
