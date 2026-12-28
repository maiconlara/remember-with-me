/**
 * What browsers accept as the player asking for sound. A touch only counts
 * when the finger lifts.
 */
const PLAYER_ACTION_EVENTS = ["pointerup", "touchend", "click", "keydown"] as const;

let browserAudioContext: AudioContext | null = null;

/**
 * Runs an action on every tap or key press, inside the event itself, which is
 * the only moment browsers let sound start.
 */
export const runOnPlayerActions = (action: () => void) => {
    PLAYER_ACTION_EVENTS.forEach((eventName) =>
        document.addEventListener(eventName, action, { capture: true, passive: true }),
    );
};

/**
 * Sound output shared by the music and the effects on the web. The volume of
 * every sound is set in it, since the iPhone ignores the volume of a page
 * audio element and would play everything at the loudest. It wakes up on the
 * first tap, and again after a call or another app silences the page.
 */
export const getBrowserAudioContext = (): AudioContext => {
    if (browserAudioContext) return browserAudioContext;

    const audioContext = new AudioContext();
    const wakeUpAudio = () => {
        if (audioContext.state === "running" || document.hidden) return;
        audioContext.resume().catch(() => undefined);
    };

    runOnPlayerActions(wakeUpAudio);
    document.addEventListener("visibilitychange", wakeUpAudio);
    browserAudioContext = audioContext;

    return audioContext;
};
