export interface ISceneFrame {
    width: number;
    height: number;
    left: number;
    top: number;
}

export type TSceneAlignment = "center" | "right";

const SCENE_ASPECT_RATIO = 756 / 1344;
const MASCOT_TOP = 0.46;
const MASCOT_BOTTOM = 0.645;
const MAX_ZOOM = 1.5;

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

/**
 * Sizes and places a painted park scene so it covers the area and the mascot
 * painted in it falls between the logo and the content below it.
 *
 * @param viewportWidth - Width of the area the scene must cover.
 * @param viewportHeight - Height of the area the scene must cover.
 * @param freeTop - Y where the free space starts, under the logo.
 * @param freeBottom - Y where the free space ends, above the buttons.
 * @param alignment - `right` keeps the scene's right edge on the area's right
 *                    edge, for a mascot that peeks in from that side and would
 *                    lose its face if centered on narrow screens. `center`
 *                    centers the scene, for a mascot standing in the middle.
 * @returns Size and offset of the scene image inside the area.
 */
export const getHomeSceneFrame = (
    viewportWidth: number,
    viewportHeight: number,
    freeTop: number,
    freeBottom: number,
    alignment: TSceneAlignment,
): ISceneFrame => {
    const mascotCenter = (MASCOT_TOP + MASCOT_BOTTOM) / 2;
    const targetCenter = (freeTop + freeBottom) / 2;
    const coverHeight = Math.max(viewportHeight, viewportWidth / SCENE_ASPECT_RATIO);
    const heightToPlaceMascot = Math.max(
        targetCenter / mascotCenter,
        (viewportHeight - targetCenter) / (1 - mascotCenter),
    );
    const height = clamp(heightToPlaceMascot, coverHeight, coverHeight * MAX_ZOOM);
    const width = Math.ceil(height * SCENE_ASPECT_RATIO);
    const top = clamp(targetCenter - mascotCenter * height, viewportHeight - height, 0);

    return {
        width,
        height: Math.ceil(height),
        left: alignment === "right" ? viewportWidth - width : Math.floor((viewportWidth - width) / 2),
        top: Math.floor(top),
    };
};
