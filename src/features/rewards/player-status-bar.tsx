import { type Ref, useState } from "react";

import { type HostInstance, type LayoutChangeEvent, Text, View } from "react-native";

import Animated from "react-native-reanimated";

import { ART } from "@/shared/art";
import { OutlinedText } from "@/shared/components";
import { useFontScale } from "@/shared/hooks";
import { cartoonLabelShadow, getFittingFontSize } from "@/shared/utils";

import { GlossyFill } from "./glossy-fill";
import { GOLDEN_FRAME_BORDER, GOLDEN_FRAME_HEIGHT, GoldenFrame } from "./golden-frame";
import type { IPlayerLevel } from "./player-level";
import { RewardIcon } from "./reward-icon";

interface IPlayerStatusBarProps {
    playerLevel: IPlayerLevel;
    peanuts: number;
    peanutLandingCount?: number;
    peanutIconRef?: Ref<HostInstance>;
}

export const PLAYER_STATUS_BAR_HEIGHT = 52;

/** How long the experience bar takes to move to a new amount. */
export const EXPERIENCE_FILL_MS = 700;

const ICON_SIZE = PLAYER_STATUS_BAR_HEIGHT;
const STAR_LIFT = 2;
const FRAME_TOP = (PLAYER_STATUS_BAR_HEIGHT - GOLDEN_FRAME_HEIGHT) / 2;
const FRAME_LEFT = 22;
const ICON_TO_AMOUNT_OVERLAP = 4;
const CHANNEL_WIDTH_UNDER_ICON = ICON_SIZE - FRAME_LEFT - GOLDEN_FRAME_BORDER - ICON_TO_AMOUNT_OVERLAP;
const MAX_EXPERIENCE_WIDTH = 260;
const AMOUNT_FONT_SIZE = 18;
const AMOUNT_SIDE_PADDING = 7;
const MIN_PEANUT_AMOUNT_WIDTH = 46;
const TEXT_MAX_FONT_SCALE = 1.2;
const LEVEL_FONT_SIZE = 22;
const LONG_LEVEL_FONT_SIZE = 17;

const formatAmount = (amount: number): string => amount.toLocaleString("pt-BR");

/**
 * What the player has, side by side: the star with her level and the
 * experience bar towards the next one, and the peanut counter. When a value
 * changes the bar slides to it, the star jumps on a new level and the peanut
 * jumps on every landing.
 *
 * @param peanutLandingCount - Peanuts that already fell into the counter in
 *                             the shower after a victory.
 * @param peanutIconRef - Gives the place the peanuts of the shower fly to.
 */
export const PlayerStatusBar = ({
    playerLevel,
    peanuts,
    peanutLandingCount = 0,
    peanutIconRef,
}: IPlayerStatusBarProps) => {
    const { level, levelExperience, levelGoal } = playerLevel;
    const [firstShownLevel] = useState(level);
    const [experienceAreaWidth, setExperienceAreaWidth] = useState<number | null>(null);
    const textFontScale = useFontScale(TEXT_MAX_FONT_SCALE);

    const experienceText = `${formatAmount(levelExperience)} / ${formatAmount(levelGoal)}`;
    const experienceFontSize =
        experienceAreaWidth === null
            ? AMOUNT_FONT_SIZE
            : getFittingFontSize({
                  text: experienceText,
                  font: "display",
                  availableWidth: experienceAreaWidth - AMOUNT_SIDE_PADDING * 2,
                  largestFontSize: AMOUNT_FONT_SIZE,
                  fontScale: textFontScale,
              });

    const storeExperienceAreaWidth = (event: LayoutChangeEvent) =>
        setExperienceAreaWidth(event.nativeEvent.layout.width);

    return (
        <View
            className="w-full flex-row items-center justify-between gap-2.5"
            style={{ height: PLAYER_STATUS_BAR_HEIGHT }}
        >
            <View
                className="flex-1"
                style={{ height: PLAYER_STATUS_BAR_HEIGHT, maxWidth: MAX_EXPERIENCE_WIDTH }}
                accessible
                accessibilityLabel={`Você está no nível ${level} de jogador, com ${levelExperience} de ${levelGoal} pontos de experiência`}
                testID="player-experience"
            >
                <View style={{ marginLeft: FRAME_LEFT, marginTop: FRAME_TOP }}>
                    <GoldenFrame>
                        <View
                            className="flex-1 justify-center"
                            style={{ marginLeft: CHANNEL_WIDTH_UNDER_ICON }}
                            onLayout={storeExperienceAreaWidth}
                        >
                            <Animated.View
                                key={level}
                                style={{
                                    position: "absolute",
                                    left: 0,
                                    top: 0,
                                    bottom: 0,
                                    width: `${(levelExperience / levelGoal) * 100}%`,
                                    transitionProperty: "width",
                                    transitionDuration: EXPERIENCE_FILL_MS,
                                    transitionTimingFunction: "ease-out",
                                }}
                            >
                                {levelExperience > 0 ? (
                                    <View
                                        className="absolute bottom-0 right-0 top-0"
                                        style={{ left: -CHANNEL_WIDTH_UNDER_ICON }}
                                    >
                                        <GlossyFill fullWidth={CHANNEL_WIDTH_UNDER_ICON + (experienceAreaWidth ?? 0)} />
                                    </View>
                                ) : null}
                            </Animated.View>
                            <OutlinedText
                                text={experienceText}
                                fontSize={experienceFontSize}
                                maxFontSizeMultiplier={TEXT_MAX_FONT_SCALE}
                            />
                        </View>
                    </GoldenFrame>
                </View>

                <View className="absolute left-0" style={{ top: -STAR_LIFT }}>
                    <RewardIcon picture={ART.experienceStar} size={ICON_SIZE} jumpCount={level - firstShownLevel}>
                        <Text
                            className="font-display text-white"
                            style={[
                                {
                                    marginTop: 2 * STAR_LIFT,
                                    fontSize: level < 10 ? LEVEL_FONT_SIZE : LONG_LEVEL_FONT_SIZE,
                                },
                                cartoonLabelShadow,
                            ]}
                            allowFontScaling={false}
                        >
                            {level}
                        </Text>
                    </RewardIcon>
                </View>
            </View>

            <View
                style={{ height: PLAYER_STATUS_BAR_HEIGHT }}
                accessible
                accessibilityLabel={`Você tem ${peanuts} amendoins`}
                testID="player-peanuts"
            >
                <View style={{ marginLeft: FRAME_LEFT, marginTop: FRAME_TOP }}>
                    <GoldenFrame>
                        <View
                            className="justify-center"
                            style={{
                                marginLeft: CHANNEL_WIDTH_UNDER_ICON,
                                minWidth: MIN_PEANUT_AMOUNT_WIDTH,
                                paddingHorizontal: AMOUNT_SIDE_PADDING,
                            }}
                        >
                            <OutlinedText
                                text={formatAmount(peanuts)}
                                fontSize={AMOUNT_FONT_SIZE}
                                maxFontSizeMultiplier={TEXT_MAX_FONT_SCALE}
                            />
                        </View>
                    </GoldenFrame>
                </View>

                <View ref={peanutIconRef} collapsable={false} className="absolute left-0 top-0">
                    <RewardIcon picture={ART.peanut} size={ICON_SIZE} jumpCount={peanutLandingCount} />
                </View>
            </View>
        </View>
    );
};
