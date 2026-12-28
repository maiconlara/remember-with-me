import { ReactNode } from "react";

import { StyleSheet, View } from "react-native";

import { ART, type TSceneName } from "@/shared/art";

import { BundledImage } from "./bundled-image";
import { SceneColorFill } from "./scene-color-fill";

interface IPaintedBackgroundProps {
    sceneName: TSceneName;
    children: ReactNode;
}

/**
 * Full-screen painted scene drawn behind the screen content.
 */
export const PaintedBackground = ({ sceneName, children }: IPaintedBackgroundProps) => (
    <View className="flex-1">
        <SceneColorFill sceneName={sceneName} />
        <BundledImage
            source={ART[sceneName]}
            contentFit="cover"
            priority="high"
            style={StyleSheet.absoluteFill}
            accessible={false}
        />
        {children}
    </View>
);
