/**
 * Preferences the player changes in the settings window.
 *
 * `musicVolume` and `tapSoundVolume` are the positions of the music slider and
 * of the button sound slider, from 0 (silent) to 1 (the loudest the game
 * allows).
 */
type TAppSettings = {
    musicVolume: number;
    tapSoundVolume: number;
};
