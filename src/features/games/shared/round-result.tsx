import { ReactNode } from "react";

import { Text, View } from "react-native";

import { ART } from "@/shared/art";
import { BundledImage } from "@/shared/components";
import { cn, shadows } from "@/shared/utils";

import { MAX_STARS_PER_LEVEL } from "./level-progress";
import { LevelStars } from "./level-stars";

interface IRoundResultProps {
    isCorrect: boolean;
    title: string;
    detail: string;
    level: number;
    stars: number;
    children?: ReactNode;
}

const MASCOT_SIZE = 132;
const STAR_SIZE = 30;
const EMPTY_STAR_FILL_COLOR = "#FFF8EC";

/**
 * Result card shown when a round ends: the mascot celebrating when everything
 * was right, or encouraging when something was missed, always with a kind
 * title and the stars this round earned.
 */
export const RoundResult = ({ isCorrect, title, detail, level, stars, children }: IRoundResultProps) => (
    <View className="gap-4">
        <View
            className={cn(
                "items-center gap-3 rounded-[28px] border-[3px] px-5 pb-6 pt-4",
                isCorrect ? "border-green-300 bg-green-200" : "border-red-300 bg-red-200",
            )}
            style={shadows.card}
        >
            <BundledImage
                source={isCorrect ? ART.mascotCheering : ART.mascotEncouraging}
                style={{ width: MASCOT_SIZE, height: MASCOT_SIZE }}
                contentFit="contain"
                accessible={false}
            />

            <View className="items-center gap-1.5">
                <Text
                    className={cn(
                        "text-center font-display text-[28px] leading-9",
                        isCorrect ? "text-green-400" : "text-red-400",
                    )}
                >
                    {title}
                </Text>
                <Text className="text-center font-medium text-[17px] leading-6 text-ink">{detail}</Text>
            </View>

            <View
                className="flex-row items-center gap-2.5 rounded-full bg-white/70 py-1.5 pl-4 pr-3"
                accessible
                accessibilityLabel={`Nível ${level}: ${stars} de ${MAX_STARS_PER_LEVEL} estrelas nesta rodada`}
            >
                <Text className="font-rounded text-[17px] text-outline">Nível {level}</Text>
                <LevelStars stars={stars} size={STAR_SIZE} emptyFillColor={EMPTY_STAR_FILL_COLOR} gap={2} />
            </View>
        </View>

        {children}
    </View>
);
