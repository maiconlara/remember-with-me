import { type ReactNode, useState } from "react";

import { type LayoutChangeEvent, StyleSheet, View, useWindowDimensions } from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ART } from "@/shared/art";
import { BundledImage } from "@/shared/components";

import { type IScreenSize, type ITitleSceneLayout, getTitleSceneLayout } from "./title-scene-layout";

interface ITitleSceneProps {
    renderMenu: (layout: ITitleSceneLayout) => ReactNode;
    renderSideButton?: (layout: ITitleSceneLayout) => ReactNode;
    onLayout?: () => void;
}

/**
 * Painted title scene with the mascot and the logo, sized from the space the
 * screen really gets so it always reaches every edge. The menu area at the
 * bottom is drawn by `renderMenu`, which receives the computed layout, and
 * `renderSideButton` draws on the left, halfway between the logo and the menu.
 */
export const TitleScene = ({ renderMenu, renderSideButton, onLayout }: ITitleSceneProps) => {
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
                    className="flex-1 items-center px-5"
                    style={{ paddingTop: layout.paddingTop, paddingBottom: layout.paddingBottom }}
                >
                    <BundledImage
                        source={ART.logo}
                        contentFit="contain"
                        priority="high"
                        style={{ width: layout.logoWidth, height: layout.logoHeight }}
                        accessibilityRole="header"
                        accessibilityLabel="Lembra Comigo"
                    />

                    <View className="w-full flex-1 items-start justify-center">{renderSideButton?.(layout)}</View>

                    {renderMenu(layout)}
                </View>
            </View>
        </View>
    );
};
