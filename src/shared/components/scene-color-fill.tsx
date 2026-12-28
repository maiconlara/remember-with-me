import { SCENE_COLORS, type TSceneName } from "@/shared/art";

import { VerticalGradient } from "./vertical-gradient";

interface ISceneColorFillProps {
    sceneName: TSceneName;
}

/**
 * Fills its parent with the colors of a painted scene. It goes under the
 * painting, which the phone always draws a moment after the rest.
 */
export const SceneColorFill = ({ sceneName }: ISceneColorFillProps) => {
    const sceneColors = SCENE_COLORS[sceneName];

    return (
        <VerticalGradient
            stops={sceneColors.map((color, colorIndex) => ({
                offset: colorIndex / (sceneColors.length - 1),
                color,
            }))}
        />
    );
};
