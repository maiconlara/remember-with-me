import type { TArtName } from "./art";

/**
 * Colors of each painted scene, from top to bottom. They fill the screen while
 * the phone still draws the painting, so it never comes out of a blank page.
 */
export const SCENE_COLORS = {
    homeBackground: ["#FDAC91", "#FDCD8F", "#CFA776", "#DD9D50", "#AF6B28"],
    scenePark: ["#FAAE93", "#FBCF94", "#EBA85F", "#DDA257", "#B06D2C"],
    sceneNames: ["#939C99", "#A5B9BA", "#BDC9C0", "#AEB5A8", "#C99864"],
    sceneShopping: ["#A7AE91", "#E0D8AD", "#F9E9C3", "#DFBF94", "#AB8E73"],
    scenePhone: ["#E4C693", "#F1DDAF", "#F7E6BA", "#DFC091", "#BA8658"],
    scenePairs: ["#BCA5B2", "#D8C3C0", "#E2CEC7", "#CFB5B2", "#9D6642"],
} as const satisfies Partial<Record<TArtName, readonly string[]>>;

export type TSceneName = keyof typeof SCENE_COLORS;
