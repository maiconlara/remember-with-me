import { ReactNode } from "react";

import { View } from "react-native";

import { Illustration, type TIllustrationName } from "@/shared/illustrations";
import { cn } from "@/shared/utils";

interface IGameHeroProps {
    gameId: TGameId;
    children: ReactNode;
}

interface IHeroTrioProps {
    left: TIllustrationName;
    center: TIllustrationName;
    right: TIllustrationName;
}

const HERO_TINT_CLASSES: Record<TGameId, string> = {
    names: "bg-blue-200",
    shopping: "bg-green-200",
    phone: "bg-yellow-200",
    pairs: "bg-purple-200",
};

const CENTER_SIZE = 128;
const SIDE_SIZE = 76;

/**
 * Colored stage at the top of the start screen that shows a small scene of
 * the game, so she recognizes it before reading anything.
 */
export const GameHero = ({ gameId, children }: IGameHeroProps) => (
    <View
        className={cn(
            "h-[216px] w-full items-center justify-center overflow-hidden rounded-[28px]",
            HERO_TINT_CLASSES[gameId],
        )}
    >
        <View className="absolute -left-12 -top-16 h-48 w-48 rounded-full bg-white/60" />
        <View className="absolute -bottom-20 -right-10 h-56 w-56 rounded-full bg-white/50" />
        {children}
    </View>
);

/**
 * Three illustrations side by side, the middle one bigger and the side ones
 * slightly tilted.
 */
export const HeroTrio = ({ left, center, right }: IHeroTrioProps) => (
    <View className="flex-row items-end">
        <Illustration name={left} size={SIDE_SIZE} style={{ marginRight: -6, transform: [{ rotate: "-12deg" }] }} />
        <Illustration name={center} size={CENTER_SIZE} />
        <Illustration name={right} size={SIDE_SIZE} style={{ marginLeft: -6, transform: [{ rotate: "12deg" }] }} />
    </View>
);
