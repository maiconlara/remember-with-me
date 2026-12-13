import { Image, type ImageStyle, type StyleProp } from "react-native";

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
    <Image
        source={ILLUSTRATIONS[name]}
        style={[{ width: size, height: size }, style]}
        resizeMode="contain"
        accessibilityIgnoresInvertColors
        accessible={false}
    />
);
