import { ReactNode } from "react";

import { View } from "react-native";

import { Illustration, type TIllustrationName } from "@/shared/illustrations";
import { cn } from "@/shared/utils";

import { GAME_CATALOG } from "./game-catalog";

interface IGameHeroProps {
    gameId: TGameId;
    children: ReactNode;
}

interface IHeroTrioProps {
    left: TIllustrationName;
    center: TIllustrationName;
    right: TIllustrationName;
}

const CENTER_SIZE = 128;
const SIDE_SIZE = 76;

/**
 * Stage in the color of the game at the top of the start screen, showing a
 * small scene of it, so she recognizes the game before reading anything.
 */
export const GameHero = ({ gameId, children }: IGameHeroProps) => (
    <View
        className={cn(
            "h-[216px] w-full items-center justify-center overflow-hidden rounded-[28px]",
            GAME_CATALOG[gameId].faceClassName,
        )}
    >
        <View className="absolute -left-12 -top-16 h-48 w-48 rounded-full bg-white/50" />
        <View className="absolute -bottom-20 -right-10 h-56 w-56 rounded-full bg-white/40" />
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
