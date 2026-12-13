import { Platform } from "react-native";

import type { EdgeInsets } from "react-native-safe-area-context";

import { type ISceneFrame, LOGO_ASPECT_RATIO, getHomeSceneFrame } from "@/shared/art";

export interface IScreenSize {
    width: number;
    height: number;
}

export interface ITitleSceneLayout {
    sceneWidth: number;
    sceneFrame: ISceneFrame;
    logoWidth: number;
    logoHeight: number;
    paddingTop: number;
    paddingBottom: number;
    menuHeight: number;
    buttonHeight: number;
    buttonGap: number;
}

/** Only Android lets an app close itself; iOS and the web have no exit button. */
export const CAN_EXIT_APP = Platform.OS === "android";
export const MENU_BUTTON_COUNT = CAN_EXIT_APP ? 4 : 3;
export const MENU_BUTTON_DEPTH = 7;
export const MAX_MENU_WIDTH = 420;

const MAX_SCENE_ASPECT_RATIO = 0.75;
const MAX_LOGO_WIDTH = 440;
const LOGO_WIDTH_RATIO = 0.84;
const LOGO_HEIGHT_RATIO = 0.24;
const LOGO_TOP_GAP = 12;
const MENU_BOTTOM_GAP = 24;
const BUTTON_HEIGHT_RATIO = 0.085;
const MIN_BUTTON_HEIGHT = 56;
const MAX_BUTTON_HEIGHT = 76;
const BUTTON_GAP_RATIO = 0.022;
const MIN_BUTTON_GAP = 10;
const MAX_BUTTON_GAP = 20;

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

/**
 * Lays out the title screen (painted scene, logo and menu) for the space the
 * screen really has. Buttons shrink a little on short screens, so the logo,
 * the mascot and every button always fit without cutting the scene.
 *
 * @param screen - Size of the area the title screen fills.
 * @param insets - Safe area insets (notch, rounded corners, system bars).
 */
export const getTitleSceneLayout = (screen: IScreenSize, insets: EdgeInsets): ITitleSceneLayout => {
    const sceneWidth = Math.min(screen.width, screen.height * MAX_SCENE_ASPECT_RATIO);
    const logoWidth = Math.min(
        sceneWidth * LOGO_WIDTH_RATIO,
        MAX_LOGO_WIDTH,
        screen.height * LOGO_HEIGHT_RATIO * LOGO_ASPECT_RATIO,
    );
    const logoHeight = logoWidth / LOGO_ASPECT_RATIO;
    const paddingTop = insets.top + LOGO_TOP_GAP;
    const paddingBottom = insets.bottom + MENU_BOTTOM_GAP;

    const buttonHeight = clamp(Math.round(screen.height * BUTTON_HEIGHT_RATIO), MIN_BUTTON_HEIGHT, MAX_BUTTON_HEIGHT);
    const buttonGap = clamp(Math.round(screen.height * BUTTON_GAP_RATIO), MIN_BUTTON_GAP, MAX_BUTTON_GAP);
    const menuHeight = MENU_BUTTON_COUNT * (buttonHeight + MENU_BUTTON_DEPTH) + (MENU_BUTTON_COUNT - 1) * buttonGap;

    const sceneFrame = getHomeSceneFrame(
        sceneWidth,
        screen.height,
        paddingTop + logoHeight,
        screen.height - paddingBottom - menuHeight,
    );

    return {
        sceneWidth,
        sceneFrame,
        logoWidth,
        logoHeight,
        paddingTop,
        paddingBottom,
        menuHeight,
        buttonHeight,
        buttonGap,
    };
};
