export interface ISceneFrame {
    width: number;
    height: number;
    left: number;
    top: number;
}

const SCENE_ASPECT_RATIO = 756 / 1344;
const MASCOT_TOP = 0.46;
const MASCOT_BOTTOM = 0.645;
const MAX_ZOOM = 1.5;

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

/**
 * Sizes and places the painted home scene so it covers the screen and the
 * mascot painted in it falls between the logo and the buttons.
 *
 * @param viewportWidth - Width of the area the scene must cover.
 * @param viewportHeight - Height of the area the scene must cover.
 * @param freeTop - Y where the free space starts, under the logo.
 * @param freeBottom - Y where the free space ends, above the buttons.
 * @returns Size and offset of the scene image inside the area.
 */
export const getHomeSceneFrame = (
    viewportWidth: number,
    viewportHeight: number,
    freeTop: number,
    freeBottom: number,
): ISceneFrame => {
    const mascotCenter = (MASCOT_TOP + MASCOT_BOTTOM) / 2;
    const targetCenter = (freeTop + freeBottom) / 2;
    const coverHeight = Math.max(viewportHeight, viewportWidth / SCENE_ASPECT_RATIO);
    const heightToPlaceMascot = Math.max(
        targetCenter / mascotCenter,
        (viewportHeight - targetCenter) / (1 - mascotCenter),
    );
    const height = clamp(heightToPlaceMascot, coverHeight, coverHeight * MAX_ZOOM);
    const width = height * SCENE_ASPECT_RATIO;
    const top = clamp(targetCenter - mascotCenter * height, viewportHeight - height, 0);

    return {
        width: Math.ceil(width),
        height: Math.ceil(height),
        left: Math.floor((viewportWidth - width) / 2),
        top: Math.floor(top),
    };
};
