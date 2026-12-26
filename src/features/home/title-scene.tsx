import { type ReactNode, useState } from "react";

import { type LayoutChangeEvent, StyleSheet, View, useWindowDimensions } from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ART } from "@/shared/art";
import { BundledImage } from "@/shared/components";

import { type IScreenSize, type ITitleSceneLayout, MAX_MENU_WIDTH, getTitleSceneLayout } from "./title-scene-layout";

interface ITitleSceneProps {
    renderHeader?: (layout: ITitleSceneLayout) => ReactNode;
    renderMenu: (layout: ITitleSceneLayout) => ReactNode;
    renderBottomBar: (layout: ITitleSceneLayout) => ReactNode;
    onLayout?: () => void;
}

/**
 * Painted title scene with the mascot, sized from the space the screen really
 * gets so it always reaches every edge. `renderHeader` draws the area at the
 * top, `renderMenu` the one under the mascot and `renderBottomBar` the one
 * that touches the bottom of the screen, all from the computed layout. The
 * header and the bottom bar keep their height whatever is drawn in them.
 */
export const TitleScene = ({ renderHeader, renderMenu, renderBottomBar, onLayout }: ITitleSceneProps) => {
    const insets = useSafeAreaInsets();
    const windowSize = useWindowDimensions();
    const [measuredScreenSize, setMeasuredScreenSize] = useState<IScreenSize | null>(null);

    const layout = getTitleSceneLayout(measuredScreenSize ?? windowSize, insets);

    const storeScreenSize = (event: LayoutChangeEvent) => {
        const { width, height } = event.nativeEvent.layout;
        setMeasuredScreenSize({ width, height });
        onLayout?.();
    };

    return (
        <View className="flex-1 bg-background" onLayout={storeScreenSize}>
            <BundledImage
                source={ART.pageBackground}
                contentFit="cover"
                style={StyleSheet.absoluteFill}
                accessible={false}
            />

            <View className="flex-1 self-center overflow-hidden" style={{ width: layout.sceneWidth }}>
                <BundledImage
                    source={ART.homeBackground}
                    contentFit="cover"
                    priority="high"
                    style={{ position: "absolute", ...layout.sceneFrame }}
                    accessible={false}
                />

                <View
                    className="flex-1 items-center justify-between px-5"
                    style={{ paddingTop: layout.paddingTop, paddingBottom: layout.menuBottomGap }}
                >
                    <View
                        className="w-full items-center"
                        style={{ height: layout.headerHeight, maxWidth: MAX_MENU_WIDTH }}
                    >
                        {renderHeader?.(layout)}
                    </View>

                    {renderMenu(layout)}
                </View>

                <View style={{ height: layout.bottomBarHeight }}>{renderBottomBar(layout)}</View>
            </View>
        </View>
    );
};
