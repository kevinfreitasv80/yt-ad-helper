export const CONFIG = {
  checkInterval: 250,
  adPlaybackRate: 16,

  selectors: {
    video: "video",
    adBar: ".ytp-ad-persistent-progress-bar",
    adPlayer: ".html5-video-player",
    skipButton: [
      ".ytp-skip-ad-button",
      ".ytp-ad-skip-button",
      ".ytp-ad-skip-button-modern",
    ].join(", "),
  },
};
