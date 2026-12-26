import { View } from "react-native";

import { ART } from "@/shared/art";

import { BundledImage } from "./bundled-image";
import { GOLD_STOPS } from "./gold-stops";
import { type IGradientStop, VerticalGradient } from "./vertical-gradient";

interface IMascotAvatarProps {
    size: number;
}

const OUTLINE_WIDTH = 2.5;
const INNER_OUTLINE_WIDTH = 2;
const GOLD_WIDTH_RATIO = 0.075;
const BACKGROUND_STOPS: readonly IGradientStop[] = [
    { offset: 0, color: "#FFE89A" },
    { offset: 1, color: "#FFB53A" },
];

const VISIBLE_PORTRAIT = { left: 0.11, top: 0.09, side: 0.78 };

/**
 * Face of the elephant in a round golden medal, used as the player's picture.
 * The portrait looks straight ahead and has its whole canvas free around the
 * head, so clothes drawn on the same canvas fit over it.
 */
export const MascotAvatar = ({ size }: IMascotAvatarProps) => {
    const goldWidth = Math.round(size * GOLD_WIDTH_RATIO);
    const pictureSize = size - 2 * (OUTLINE_WIDTH + goldWidth + INNER_OUTLINE_WIDTH);
    const portraitSize = pictureSize / VISIBLE_PORTRAIT.side;

    return (
        <View
            className="overflow-hidden rounded-full border-outline"
            style={{ width: size, height: size, borderWidth: OUTLINE_WIDTH, padding: goldWidth }}
        >
            <VerticalGradient stops={GOLD_STOPS} />
            <View
                className="flex-1 overflow-hidden rounded-full border-outline"
                style={{ borderWidth: INNER_OUTLINE_WIDTH }}
            >
                <VerticalGradient stops={BACKGROUND_STOPS} />
                <BundledImage
                    source={ART.mascotPortrait}
                    contentFit="contain"
                    style={{
                        position: "absolute",
                        left: -VISIBLE_PORTRAIT.left * portraitSize,
                        top: -VISIBLE_PORTRAIT.top * portraitSize,
                        width: portraitSize,
                        height: portraitSize,
                    }}
                    accessible={false}
                />
            </View>
        </View>
    );
};
