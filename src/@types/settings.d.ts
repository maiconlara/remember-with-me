/**
 * Answer about the noon reminder: not given yet, reminder on, or reminder off.
 */
type TDailyReminderChoice = "undecided" | "enabled" | "disabled";

/**
 * Preferences the player changes in the settings window.
 *
 * `musicVolume` and `tapSoundVolume` are the positions of the music slider and
 * of the game sounds slider (buttons and rewards), from 0 (silent) to 1 (the
 * loudest the game allows). `dailyReminderChoice` tells whether the phone reminds the player at
 * noon on the days the training is still undone.
 */
type TAppSettings = {
    musicVolume: number;
    tapSoundVolume: number;
    dailyReminderChoice: TDailyReminderChoice;
};
