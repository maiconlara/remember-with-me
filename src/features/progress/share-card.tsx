import type { Ref } from "react";

import { type HostInstance, Text, View } from "react-native";

import { Check } from "lucide-react-native";

import { ART, LOGO_ASPECT_RATIO, getShareCardSceneFrame } from "@/shared/art";
import { BundledImage } from "@/shared/components";
import { cn, fromDateKey, getWeekdayShortName } from "@/shared/utils";

import { Mascot, useGetHatRoomRatio } from "@/features/mascot";

import { hasPlayedOn } from "./progress-metrics";

interface IShareCardProps {
    ref?: Ref<HostInstance>;
    width: number;
    history: TProgressHistory;
    weekDateKeys: string[];
    daysPlayed: number;
}

export const SHARE_CARD_ASPECT_RATIO = 9 / 16;

const BASE_WIDTH = 360;
const BASE_HEIGHT = BASE_WIDTH / SHARE_CARD_ASPECT_RATIO;
const SAFE_TOP = 64;
const SAFE_BOTTOM = 76;
const SIDE_PADDING = 22;
const LOGO_WIDTH = 186;
const WEEK_PANEL_HEIGHT = 160;
const CALL_TO_ACTION_HEIGHT = 62;
const BOTTOM_GAP = 10;
const MASCOT_FEET_BEHIND_PANEL = 5;

/**
 * Portrait card in the Stories and Status format (9:16): the painted park
 * with the mascot waving in the middle, the game logo, the week of training
 * and an invitation to play.
 * Text stays out of the top and bottom bands the social apps cover with
 * their own buttons. Every size grows with `width`, so the same card works
 * as a small preview and as the full-size image to share. Its texts ignore
 * the phone's text size setting, so the picture always keeps its layout.
 */
export const ShareCard = ({ ref, width, history, weekDateKeys, daysPlayed }: IShareCardProps) => {
    const hatRoomRatio = useGetHatRoomRatio("waving");
    const unit = width / BASE_WIDTH;
    const scale = (value: number) => value * unit;

    const height = scale(BASE_HEIGHT);
    const logoWidth = scale(LOGO_WIDTH);
    const logoBottom = scale(SAFE_TOP) + logoWidth / LOGO_ASPECT_RATIO;
    const weekPanelTop = scale(BASE_HEIGHT - SAFE_BOTTOM - CALL_TO_ACTION_HEIGHT - BOTTOM_GAP - WEEK_PANEL_HEIGHT);
    const sceneFrame = getShareCardSceneFrame({ width, height }, { top: logoBottom, bottom: weekPanelTop });
    const mascotFeet = weekPanelTop + scale(MASCOT_FEET_BEHIND_PANEL);
    const mascotSize = (mascotFeet - logoBottom) / (1 + hatRoomRatio);
    const dayCircleSize = scale(26);
    const hasPlayedThisWeek = daysPlayed > 0;

    return (
        <View ref={ref} collapsable={false} className="overflow-hidden bg-background" style={{ width, height }}>
            <BundledImage
                source={ART.scenePark}
                contentFit="cover"
                style={{ position: "absolute", ...sceneFrame }}
                accessible={false}
            />
            <View
                className="absolute"
                style={{
                    left: (width - mascotSize) / 2,
                    top: mascotFeet - mascotSize,
                }}
            >
                <Mascot pose="waving" size={mascotSize} />
            </View>

            <View
                className="flex-1 items-center justify-between"
                style={{
                    paddingTop: scale(SAFE_TOP),
                    paddingBottom: scale(SAFE_BOTTOM),
                    paddingHorizontal: scale(SIDE_PADDING),
                }}
            >
                <BundledImage
                    source={ART.logo}
                    contentFit="contain"
                    style={{ width: logoWidth, height: logoWidth / LOGO_ASPECT_RATIO }}
                    accessible={false}
                />

                <View className="w-full" style={{ gap: scale(BOTTOM_GAP) }}>
                    <View
                        className="items-center justify-center border-outline bg-[#FFF8EC]"
                        style={{
                            height: scale(WEEK_PANEL_HEIGHT),
                            borderWidth: scale(3),
                            borderRadius: scale(26),
                            paddingHorizontal: scale(14),
                            gap: scale(6),
                        }}
                    >
                        {hasPlayedThisWeek ? (
                            <>
                                <View className="items-center">
                                    <Text
                                        allowFontScaling={false}
                                        className="text-center font-display text-outline"
                                        style={{ fontSize: scale(21), lineHeight: scale(26) }}
                                    >
                                        Treinei minha memória
                                    </Text>
                                    <Text
                                        allowFontScaling={false}
                                        className="text-center font-display text-brick"
                                        style={{ fontSize: scale(42), lineHeight: scale(46) }}
                                    >
                                        {daysPlayed} {daysPlayed === 1 ? "dia" : "dias"}
                                    </Text>
                                    <Text
                                        allowFontScaling={false}
                                        className="text-center font-rounded text-outline"
                                        style={{ fontSize: scale(17), lineHeight: scale(22) }}
                                    >
                                        nesta semana
                                    </Text>
                                </View>

                                <View className="w-full flex-row">
                                    {weekDateKeys.map((dateKey) => {
                                        const hasPlayed = hasPlayedOn(history[dateKey]);

                                        return (
                                            <View
                                                key={dateKey}
                                                className="flex-1 items-center"
                                                style={{ gap: scale(4) }}
                                            >
                                                <Text
                                                    allowFontScaling={false}
                                                    className="font-rounded text-outline"
                                                    style={{ fontSize: scale(12), lineHeight: scale(14) }}
                                                >
                                                    {getWeekdayShortName(fromDateKey(dateKey))}
                                                </Text>
                                                <View
                                                    className={cn(
                                                        "items-center justify-center rounded-full",
                                                        hasPlayed ? "border-outline bg-leaf" : "bg-cream",
                                                    )}
                                                    style={{
                                                        width: dayCircleSize,
                                                        height: dayCircleSize,
                                                        borderWidth: hasPlayed ? scale(2) : 0,
                                                    }}
                                                >
                                                    {hasPlayed ? (
                                                        <Check size={scale(15)} color="#FFFFFF" strokeWidth={3.4} />
                                                    ) : null}
                                                </View>
                                            </View>
                                        );
                                    })}
                                </View>
                            </>
                        ) : (
                            <Text
                                allowFontScaling={false}
                                className="text-center font-display text-brick"
                                style={{ fontSize: scale(34), lineHeight: scale(42) }}
                            >
                                Vem treinar a memória comigo!
                            </Text>
                        )}
                    </View>

                    <View
                        className="items-center justify-center border-outline bg-sunny"
                        style={{
                            height: scale(CALL_TO_ACTION_HEIGHT),
                            borderWidth: scale(3),
                            borderRadius: scale(22),
                            paddingHorizontal: scale(12),
                        }}
                    >
                        <Text
                            allowFontScaling={false}
                            className="text-center font-display text-outline"
                            style={{ fontSize: scale(19), lineHeight: scale(24) }}
                        >
                            Treine sua memória também!
                        </Text>
                        <Text
                            allowFontScaling={false}
                            className="text-center font-rounded text-brick"
                            style={{ fontSize: scale(16), lineHeight: scale(21) }}
                        >
                            Jogue Lembra Comigo
                        </Text>
                    </View>
                </View>
            </View>
        </View>
    );
};
