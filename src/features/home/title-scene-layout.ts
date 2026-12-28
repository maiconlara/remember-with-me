import type { EdgeInsets } from "react-native-safe-area-context";

import { type ISceneFrame, LOGO_ASPECT_RATIO, getHomeSceneFrame } from "@/shared/art";

import { getMainTabBarLayout } from "@/features/main-tabs";
import { PLAYER_STATUS_BAR_HEIGHT, PLAYER_STATUS_HEADER_TOP_GAP } from "@/features/rewards";

import { TRAINING_BOARD_HEIGHT } from "./training-board-measures";

export interface IScreenSize {
    width: number;
    height: number;
}

export interface ITitleSceneLayout {
    sceneWidth: number;
    sceneFrame: ISceneFrame;
    logoWidth: number;
    logoHeight: number;
    boardBottomGap: number;
    boardHeight: number;
    bottomBarHeight: number;
}

const MAX_SCENE_ASPECT_RATIO = 0.75;
const LOGO_WIDTH_RATIO = 0.84;
const HEADER_TO_MASCOT_GAP = 12;
const MIN_MASCOT_AREA_HEIGHT = 190;
const BOARD_BOTTOM_GAP_RATIO = 0.028;
const MIN_BOARD_BOTTOM_GAP = 12;

/**
 * Lays out the title screen (painted scene, header, training board and bottom
 * bar) for the space the screen really has. The board floats above the bottom
 * bar, and gets closer to it on short screens to leave room for the mascot. The
 * loading screen puts its logo where the board goes, so the mascot is in the
 * same spot on both screens.
 *
 * @param screen - Size of the area the title screen fills.
 * @param insets - Safe area insets (notch, rounded corners, system bars).
 */
export const getTitleSceneLayout = (screen: IScreenSize, insets: EdgeInsets): ITitleSceneLayout => {
    const sceneWidth = Math.min(screen.width, screen.height * MAX_SCENE_ASPECT_RATIO);
    const bottomBarHeight = getMainTabBarLayout(screen.width, insets.bottom).height;

    const headerBottom = insets.top + PLAYER_STATUS_HEADER_TOP_GAP + PLAYER_STATUS_BAR_HEIGHT;
    const boardAreaBottom = screen.height - bottomBarHeight;
    const largestBoardBottomGap = boardAreaBottom - TRAINING_BOARD_HEIGHT - headerBottom - MIN_MASCOT_AREA_HEIGHT;
    const boardBottomGap = Math.max(
        MIN_BOARD_BOTTOM_GAP,
        Math.min(Math.round(screen.height * BOARD_BOTTOM_GAP_RATIO), largestBoardBottomGap),
    );
    const boardTop = boardAreaBottom - boardBottomGap - TRAINING_BOARD_HEIGHT;

    const logoWidth = Math.min(sceneWidth * LOGO_WIDTH_RATIO, TRAINING_BOARD_HEIGHT * LOGO_ASPECT_RATIO);

    return {
        sceneWidth,
        sceneFrame: getHomeSceneFrame(
            { width: sceneWidth, height: screen.height },
            { top: headerBottom + HEADER_TO_MASCOT_GAP, bottom: boardTop },
        ),
        logoWidth,
        logoHeight: logoWidth / LOGO_ASPECT_RATIO,
        boardBottomGap,
        boardHeight: TRAINING_BOARD_HEIGHT,
        bottomBarHeight,
    };
};
