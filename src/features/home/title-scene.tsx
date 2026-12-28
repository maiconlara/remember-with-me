import { type ReactNode, useState } from "react";

import { type LayoutChangeEvent, StyleSheet, View } from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ART } from "@/shared/art";
import { BundledImage, SceneColorFill } from "@/shared/components";
import { useGetGameScreenSize } from "@/shared/hooks";

import { useGetOutfits } from "@/services";

import { HOME_SCENE_PLACES, OutfitOverBody } from "@/features/mascot";

import { type IScreenSize, type ITitleSceneLayout, getTitleSceneLayout } from "./title-scene-layout";

interface ITitleSceneProps {
    header?: ReactNode;
    renderBoard: (layout: ITitleSceneLayout) => ReactNode;
    renderBottomBar: (layout: ITitleSceneLayout) => ReactNode;
    onLayout?: () => void;
}

const MAX_BOARD_WIDTH = 440;
const SCENE_SEAM_OVERLAP = 1;

/**
 * Painted title scene with the mascot, sized from the space the screen really
 * gets so it always reaches every edge. `header` goes at the top, `renderBoard`
 * draws the area under the mascot and `renderBottomBar` the one that touches
 * the bottom of the screen, both from the computed layout. The board and the
 * bottom bar keep their height whatever is drawn in them.
 *
 * An upside-down copy of the scene goes on from its bottom edge, so the grass
 * still reaches the bottom of the screen when the scene ends before it.
 */
export const TitleScene = ({ header, renderBoard, renderBottomBar, onLayout }: ITitleSceneProps) => {
    const { wornOutfit } = useGetOutfits();
    const insets = useSafeAreaInsets();
    const gameScreenSize = useGetGameScreenSize();
    const [measuredScreenSize, setMeasuredScreenSize] = useState<IScreenSize | null>(null);

    const layout = getTitleSceneLayout(measuredScreenSize ?? gameScreenSize, insets);

    const storeScreenSize = (event: LayoutChangeEvent) => {
        const { width, height } = event.nativeEvent.layout;
        setMeasuredScreenSize({ width, height });
        onLayout?.();
    };

    return (
        <View className="flex-1" onLayout={storeScreenSize}>
            <SceneColorFill sceneName="homeBackground" />
            <BundledImage
                source={ART.pageBackground}
                contentFit="cover"
                style={StyleSheet.absoluteFill}
                accessible={false}
            />

            <View className="absolute inset-0 items-center" pointerEvents="none">
                <View className="h-full overflow-hidden" style={{ width: layout.sceneWidth }}>
                    <BundledImage
                        source={ART.homeBackground}
                        contentFit="cover"
                        style={{
                            position: "absolute",
                            ...layout.sceneFrame,
                            top: layout.sceneFrame.top + layout.sceneFrame.height - SCENE_SEAM_OVERLAP,
                            transform: [{ scaleY: -1 }],
                        }}
                        accessible={false}
                    />
                    <BundledImage
                        source={ART.homeBackground}
                        contentFit="cover"
                        priority="high"
                        style={{ position: "absolute", ...layout.sceneFrame }}
                        accessible={false}
                    />
                    <View className="absolute" style={{ left: layout.sceneFrame.left, top: layout.sceneFrame.top }}>
                        <OutfitOverBody
                            outfit={wornOutfit}
                            places={HOME_SCENE_PLACES}
                            pictureWidth={layout.sceneFrame.width}
                        />
                    </View>
                </View>
            </View>

            {header}

            <View className="flex-1 items-center justify-end px-3.5" style={{ paddingBottom: layout.boardBottomGap }}>
                <View className="w-full" style={{ height: layout.boardHeight, maxWidth: MAX_BOARD_WIDTH }}>
                    {renderBoard(layout)}
                </View>
            </View>

            <View style={{ height: layout.bottomBarHeight }}>{renderBottomBar(layout)}</View>
        </View>
    );
};
