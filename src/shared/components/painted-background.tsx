import { ReactNode } from "react";

import { Image, type ImageSourcePropType, StyleSheet, View } from "react-native";

interface IPaintedBackgroundProps {
    source: ImageSourcePropType;
    children: ReactNode;
}

const FILL_STYLE = [StyleSheet.absoluteFill, { width: "100%", height: "100%" }] as const;

/**
 * Full-screen painted scene drawn behind the screen content.
 */
export const PaintedBackground = ({ source, children }: IPaintedBackgroundProps) => (
    <View className="flex-1 bg-background">
        <Image source={source} resizeMode="cover" style={FILL_STYLE} accessible={false} />
        {children}
    </View>
);
