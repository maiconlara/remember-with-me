import { Platform } from "react-native";

import type { EdgeInsets } from "react-native-safe-area-context";

import { type ISceneFrame, LOGO_ASPECT_RATIO, getHomeSceneFrame } from "@/shared/art";
import { BUTTON_DEPTH } from "@/shared/components/ui";

import { PLAYER_STATUS_BAR_HEIGHT } from "@/features/rewards";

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
    headerHeight: number;
    menuBottomGap: number;
    menuHeight: number;
    mainButtonHeight: number;
    secondaryButtonHeight: number;
    buttonGap: number;
    bottomBarHeight: number;
    bottomBarIconSize: number;
}

/** Only Android lets an app close itself; iOS and the web have no exit button. */
export const CAN_EXIT_APP = Platform.OS === "android";
export const MAX_MENU_WIDTH = 420;

const SECONDARY_BUTTON_COUNT = 2;
const MAX_SCENE_ASPECT_RATIO = 0.75;
const LOGO_WIDTH_RATIO = 0.84;
const SCREEN_TOP_GAP = 12;
const HEADER_TO_MASCOT_GAP = 12;
const MIN_MASCOT_AREA_HEIGHT = 170;
const MENU_BOTTOM_GAP_RATIO = 0.045;
const MIN_MENU_BOTTOM_GAP = 12;
const MAIN_BUTTON_HEIGHT_RATIO = 0.1;
const MIN_MAIN_BUTTON_HEIGHT = 64;
const MAX_MAIN_BUTTON_HEIGHT = 88;
const SECONDARY_BUTTON_HEIGHT_RATIO = 0.068;
const MIN_SECONDARY_BUTTON_HEIGHT = 50;
const MAX_SECONDARY_BUTTON_HEIGHT = 62;
const BUTTON_GAP_RATIO = 0.018;
const MIN_BUTTON_GAP = 10;
const MAX_BUTTON_GAP = 16;

const BOTTOM_BAR_ICON_SIZE_RATIO = 0.19;
const MIN_BOTTOM_BAR_ICON_SIZE = 60;
const MAX_BOTTOM_BAR_ICON_SIZE = 78;
const BOTTOM_BAR_PADDING = 6;

/** Room for the name under each picture of the bottom bar, with larger system text too. */
export const BOTTOM_BAR_LABEL_HEIGHT = 27;

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

/**
 * Lays out the title screen (painted scene, header, menu and bottom bar) for
 * the space the screen really has. The menu floats above the bottom bar, and
 * gets closer to it on short screens to leave room for the mascot. The loading
 * screen puts its logo where the menu goes, so the mascot is in the same spot
 * on both screens.
 *
 * @param screen - Size of the area the title screen fills.
 * @param insets - Safe area insets (notch, rounded corners, system bars).
 */
export const getTitleSceneLayout = (screen: IScreenSize, insets: EdgeInsets): ITitleSceneLayout => {
    const sceneWidth = Math.min(screen.width, screen.height * MAX_SCENE_ASPECT_RATIO);
    const paddingTop = insets.top + SCREEN_TOP_GAP;

    const mainButtonHeight = clamp(
        Math.round(screen.height * MAIN_BUTTON_HEIGHT_RATIO),
        MIN_MAIN_BUTTON_HEIGHT,
        MAX_MAIN_BUTTON_HEIGHT,
    );
    const secondaryButtonHeight = clamp(
        Math.round(screen.height * SECONDARY_BUTTON_HEIGHT_RATIO),
        MIN_SECONDARY_BUTTON_HEIGHT,
        MAX_SECONDARY_BUTTON_HEIGHT,
    );
    const buttonGap = clamp(Math.round(screen.height * BUTTON_GAP_RATIO), MIN_BUTTON_GAP, MAX_BUTTON_GAP);
    const menuHeight =
        mainButtonHeight + BUTTON_DEPTH + SECONDARY_BUTTON_COUNT * (secondaryButtonHeight + BUTTON_DEPTH + buttonGap);

    const bottomBarIconSize = clamp(
        Math.round(sceneWidth * BOTTOM_BAR_ICON_SIZE_RATIO),
        MIN_BOTTOM_BAR_ICON_SIZE,
        MAX_BOTTOM_BAR_ICON_SIZE,
    );
    const bottomBarHeight = bottomBarIconSize + BOTTOM_BAR_LABEL_HEIGHT + BOTTOM_BAR_PADDING + insets.bottom;

    const headerBottom = paddingTop + PLAYER_STATUS_BAR_HEIGHT;
    const menuAreaBottom = screen.height - bottomBarHeight;
    const largestMenuBottomGap = menuAreaBottom - menuHeight - headerBottom - MIN_MASCOT_AREA_HEIGHT;
    const menuBottomGap = Math.max(
        MIN_MENU_BOTTOM_GAP,
        Math.min(Math.round(screen.height * MENU_BOTTOM_GAP_RATIO), largestMenuBottomGap),
    );
    const menuTop = menuAreaBottom - menuBottomGap - menuHeight;

    const logoWidth = Math.min(sceneWidth * LOGO_WIDTH_RATIO, menuHeight * LOGO_ASPECT_RATIO);
    const logoHeight = logoWidth / LOGO_ASPECT_RATIO;

    const sceneFrame = getHomeSceneFrame(
        { width: sceneWidth, height: screen.height },
        { top: headerBottom + HEADER_TO_MASCOT_GAP, bottom: menuTop },
    );

    return {
        sceneWidth,
        sceneFrame,
        logoWidth,
        logoHeight,
        paddingTop,
        headerHeight: PLAYER_STATUS_BAR_HEIGHT,
        menuBottomGap,
        menuHeight,
        mainButtonHeight,
        secondaryButtonHeight,
        buttonGap,
        bottomBarHeight,
        bottomBarIconSize,
    };
};
