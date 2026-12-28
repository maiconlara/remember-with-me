export interface ISceneFrame {
    width: number;
    height: number;
    left: number;
    top: number;
}

interface ISceneViewport {
    width: number;
    height: number;
}

interface IFreeArea {
    top: number;
    bottom: number;
}

const SCENE_ASPECT_RATIO = 756 / 1344;
const HOME_MAX_ZOOM = 1.2;
const SHARE_CARD_MAX_ZOOM = 1.5;
const PEEKING_MASCOT = { top: 0.383, bottom: 0.675 };
const STANDING_MASCOT = { top: 0.46, bottom: 0.645 };

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

const getCoverHeight = (viewport: ISceneViewport): number =>
    Math.max(viewport.height, viewport.width / SCENE_ASPECT_RATIO);

const getSceneTop = (viewport: ISceneViewport, freeArea: IFreeArea, mascotCenter: number, height: number): number =>
    Math.floor(clamp((freeArea.top + freeArea.bottom) / 2 - mascotCenter * height, viewport.height - height, 0));

/**
 * Sizes and places the scene of the home so the mascot peeking in from the
 * right stands between the top of the screen and the training board. The right
 * edges stay together, or the mascot would lose its face on narrow screens. The
 * scene goes up when the board would cover the mascot, so it may end above the
 * bottom of the screen. When the free area is too short, the ears stay below
 * its top and the board may cover the hand.
 *
 * @param freeArea - Where the space for the mascot starts and ends.
 * @returns Size and offset of the scene image inside the viewport.
 */
export const getHomeSceneFrame = (viewport: ISceneViewport, freeArea: IFreeArea): ISceneFrame => {
    const mascotCenter = (PEEKING_MASCOT.top + PEEKING_MASCOT.bottom) / 2;
    const coverHeight = getCoverHeight(viewport);
    const heightToFitMascot = Math.min(
        (viewport.height - freeArea.top) / (1 - PEEKING_MASCOT.top),
        (viewport.height - freeArea.bottom) / (1 - PEEKING_MASCOT.bottom),
    );
    const height = Math.ceil(clamp(heightToFitMascot, coverHeight, coverHeight * HOME_MAX_ZOOM));
    const width = Math.ceil(height * SCENE_ASPECT_RATIO);

    const topToCoverScreen = getSceneTop(viewport, freeArea, mascotCenter, height);
    const topToShowHand = Math.floor(freeArea.bottom - PEEKING_MASCOT.bottom * height);
    const topToShowEars = Math.ceil(freeArea.top - PEEKING_MASCOT.top * height);

    return {
        width,
        height,
        left: viewport.width - width,
        top: Math.min(topToCoverScreen, Math.max(topToShowHand, topToShowEars)),
    };
};

/**
 * Sizes and places the scene of the share card so it covers the card and the
 * mascot standing in the middle falls between the logo and the week panel.
 *
 * @param freeArea - Where the space for the mascot starts and ends.
 * @returns Size and offset of the scene image inside the card.
 */
export const getShareCardSceneFrame = (viewport: ISceneViewport, freeArea: IFreeArea): ISceneFrame => {
    const mascotCenter = (STANDING_MASCOT.top + STANDING_MASCOT.bottom) / 2;
    const freeAreaCenter = (freeArea.top + freeArea.bottom) / 2;
    const coverHeight = getCoverHeight(viewport);
    const heightToPlaceMascot = Math.max(
        freeAreaCenter / mascotCenter,
        (viewport.height - freeAreaCenter) / (1 - mascotCenter),
    );
    const height = clamp(heightToPlaceMascot, coverHeight, coverHeight * SHARE_CARD_MAX_ZOOM);
    const width = Math.ceil(height * SCENE_ASPECT_RATIO);

    return {
        width,
        height: Math.ceil(height),
        left: Math.floor((viewport.width - width) / 2),
        top: getSceneTop(viewport, freeArea, mascotCenter, height),
    };
};
