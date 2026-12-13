import type { ImageStyle, StyleProp } from "react-native";

import { BundledImage } from "@/shared/components";

import { ILLUSTRATIONS, type TIllustrationName } from "./illustrations";

interface IIllustrationProps {
    name: TIllustrationName;
    size: number;
    style?: StyleProp<ImageStyle>;
}

/**
 * Square 3D illustration. Decorative: the element around it carries the
 * accessible name.
 */
export const Illustration = ({ name, size, style }: IIllustrationProps) => (
    <BundledImage
        source={ILLUSTRATIONS[name]}
        style={[{ width: size, height: size }, style]}
        contentFit="contain"
        accessible={false}
    />
);
