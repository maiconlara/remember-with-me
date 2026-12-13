import { View } from "react-native";

import { ART } from "@/shared/art";
import { BundledImage } from "@/shared/components";

import { GAME_CATALOG } from "./game-catalog";

interface IGameHeroProps {
    gameId: TGameId;
}

const HERO_HEIGHT = 208;

/**
 * Painted cover of the game at the top of its start screen, so the game is
 * recognized before anything is read.
 */
export const GameHero = ({ gameId }: IGameHeroProps) => (
    <View className="w-full overflow-hidden rounded-[28px] border-[3px] border-outline bg-cream">
        <BundledImage
            source={ART[GAME_CATALOG[gameId].cover]}
            contentFit="cover"
            style={{ width: "100%", height: HERO_HEIGHT }}
            accessible={false}
        />
    </View>
);
