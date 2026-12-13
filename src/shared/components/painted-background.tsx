import { ReactNode } from "react";

import { StyleSheet, View } from "react-native";

import { BundledImage } from "./bundled-image";

interface IPaintedBackgroundProps {
    source: number;
    children: ReactNode;
}

/**
 * Full-screen painted scene drawn behind the screen content.
 */
export const PaintedBackground = ({ source, children }: IPaintedBackgroundProps) => (
    <View className="flex-1 bg-background">
        <BundledImage source={source} contentFit="cover" style={StyleSheet.absoluteFill} accessible={false} />
        {children}
    </View>
);
