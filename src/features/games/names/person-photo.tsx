import type { ImageStyle, StyleProp } from "react-native";

import { BundledImage } from "@/shared/components";

interface IPersonPhotoProps {
    photo: number;
    size: number;
    isRound?: boolean;
    style?: StyleProp<ImageStyle>;
}

const CORNER_RADIUS_RATIO = 0.16;

/**
 * Portrait of a person of the names game. Decorative: the name next to it
 * or the question around it carries the accessible text.
 */
export const PersonPhoto = ({ photo, size, isRound = false, style }: IPersonPhotoProps) => (
    <BundledImage
        source={photo}
        style={[
            { width: size, height: size, borderRadius: isRound ? size / 2 : Math.round(size * CORNER_RADIUS_RATIO) },
            style,
        ]}
        contentFit="cover"
        accessible={false}
    />
);
