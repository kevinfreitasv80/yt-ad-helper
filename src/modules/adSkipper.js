import { CONFIG } from "../config.js";

export function skipAd() {
    const button = document.querySelector(
        CONFIG.selectors.skipButton
    );

    if (!button) return false;

    const visible = button.getClientRects().length > 0;
    const disabled = button.disabled ||
        button.getAttribute("aria-disabled") === "true";

    if (!visible || disabled) return false;

    button.click();

    return true;
}