(() => {
  // src/config.js
  var CONFIG = {
    checkInterval: 250,
    adPlaybackRate: 16,
    selectors: {
      video: "video",
      adBar: ".ytp-ad-persistent-progress-bar",
      adPlayer: ".html5-video-player",
      skipButton: [
        ".ytp-skip-ad-button",
        ".ytp-ad-skip-button",
        ".ytp-ad-skip-button-modern"
      ].join(", ")
    }
  };

  // src/modules/adDetector.js
  function detectAd() {
    const player = document.querySelector(CONFIG.selectors.adPlayer);
    const bar = document.querySelector(CONFIG.selectors.adBar);
    const isAdShowing = player?.classList.contains("ad-showing");
    return Boolean(bar || isAdShowing);
  }

  // src/modules/adSkipper.js
  function skipAd() {
    const button = document.querySelector(
      CONFIG.selectors.skipButton
    );
    if (!button) return false;
    const visible = button.getClientRects().length > 0;
    const disabled = button.disabled || button.getAttribute("aria-disabled") === "true";
    if (!visible || disabled) return false;
    button.click();
    return true;
  }

  // src/modules/playbackController.js
  var originalRates = /* @__PURE__ */ new WeakMap();
  function controlPlayback(video, isAd) {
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

  // src/main.js
  function check() {
    const video = document.querySelector(CONFIG.selectors.video);
    if (!video) return;
    const isAd = detectAd();
    controlPlayback(video, isAd);
    if (isAd) {
      skipAd();
    }
  }
  check();
  setInterval(check, CONFIG.checkInterval);
  document.addEventListener("yt-navigate-finish", check);
  document.addEventListener("yt-page-data-updated", check);
  console.log("[AdHelper] Iniciado com sucesso!");
})();
