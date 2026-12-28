import type { StyleProp } from "react-native";

import type { ImageStyle } from "expo-image";

import { ART, type TArtName } from "@/shared/art";

import { BundledImage } from "./bundled-image";

interface IArtPictureProps {
    artName: TArtName;
    size: number;
    style?: StyleProp<ImageStyle>;
}

/**
 * Square picture of the painted art, such as an icon or a pose of the mascot.
 * It only decorates, so screen readers skip it.
 */
export const ArtPicture = ({ artName, size, style }: IArtPictureProps) => (
    <BundledImage
        source={ART[artName]}
        contentFit="contain"
        style={[{ width: size, height: size }, style]}
        accessible={false}
    />
);
