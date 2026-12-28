import { View } from "react-native";

import { LetteringText } from "./lettering-text";
import { type IGradientStop, VerticalGradient } from "./vertical-gradient";

interface IGoldenTitlePlateProps {
    title: string;
}

export const GOLDEN_TITLE_PLATE_HEIGHT = 63;

const PLATE_DEPTH = 5;
const PLATE_RADIUS = 16;
const TITLE_FONT_SIZE = 27;
const TITLE_MAX_FONT_SCALE = 1.2;

const PLATE_STOPS: readonly IGradientStop[] = [
    { offset: 0, color: "#FFD75E" },
    { offset: 0.5, color: "#FBB034" },
    { offset: 1, color: "#F08A1C" },
];

/**
 * Thick golden plate with the title of a window, laid over the top of its
 * frame. It fills the width of its parent.
 */
export const GoldenTitlePlate = ({ title }: IGoldenTitlePlateProps) => (
    <View style={{ height: GOLDEN_TITLE_PLATE_HEIGHT, paddingBottom: PLATE_DEPTH }}>
        <View
            className="absolute bottom-0 left-0 right-0 border-[3px] border-outline bg-[#B75F26]"
            style={{ top: PLATE_DEPTH, borderRadius: PLATE_RADIUS }}
        />
        <View
            className="flex-1 justify-center overflow-hidden border-[3px] border-outline px-3"
            style={{ borderRadius: PLATE_RADIUS }}
        >
            <VerticalGradient stops={PLATE_STOPS} />
            <LetteringText
                text={title}
                largestFontSize={TITLE_FONT_SIZE}
                maxFontScale={TITLE_MAX_FONT_SCALE}
                accessibilityRole="header"
            />
        </View>
    </View>
);
