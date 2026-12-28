import type { ReactNode } from "react";

import { Text, View } from "react-native";

import Svg, { Path } from "react-native-svg";

import { colors } from "@/shared/utils";

import { Mascot } from "./mascot";
import type { TMascotPose } from "./mascot-poses";

interface IMascotSpeechProps {
    children: ReactNode;
    pose?: TMascotPose;
}

const MASCOT_SIZE = 84;
const TAIL_WIDTH = 16;
const TAIL_HEIGHT = 24;
const BORDER_WIDTH = 3;
const TEXT_MAX_FONT_SCALE = 1.35;

/**
 * The elephant beside a white balloon with what it says. Every instruction of
 * the games comes from it, so the player always looks at the same place.
 *
 * @param children - Text of the balloon, with a nested bold `Text` for a name.
 */
export const MascotSpeech = ({ children, pose = "portrait" }: IMascotSpeechProps) => (
    <View className="w-full max-w-[480px] flex-row items-center self-center">
        <Mascot pose={pose} size={MASCOT_SIZE} />

        <View className="ml-3 flex-1 justify-center">
            <View className="min-h-[68px] justify-center rounded-[20px] border-[3px] border-outline bg-white px-3.5 py-2.5">
                <Text
                    className="font-semibold text-[17.5px] leading-[23px] text-outline"
                    maxFontSizeMultiplier={TEXT_MAX_FONT_SCALE}
                >
                    {children}
                </Text>
            </View>
            <View
                className="absolute"
                style={{ left: BORDER_WIDTH - TAIL_WIDTH, top: "50%", marginTop: -TAIL_HEIGHT / 2 }}
            >
                <Svg width={TAIL_WIDTH + 1} height={TAIL_HEIGHT}>
                    <Path
                        d={`M${TAIL_WIDTH + 1} 1.5L3 ${TAIL_HEIGHT / 2}L${TAIL_WIDTH + 1} ${TAIL_HEIGHT - 1.5}`}
                        fill="#FFFFFF"
                        stroke={colors.outline}
                        strokeWidth={BORDER_WIDTH}
                        strokeLinejoin="round"
                    />
                </Svg>
            </View>
        </View>
    </View>
);
