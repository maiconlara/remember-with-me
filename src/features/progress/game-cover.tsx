import { View } from "react-native";

import { ART } from "@/shared/art";
import { BundledImage } from "@/shared/components";

import { GAME_CATALOG } from "@/features/games/shared";

interface IGameCoverProps {
    gameId: TGameId;
    size: number;
}

const COVER_RADIUS = 18;

/**
 * Small painted cover that stands for a game on the progress boards.
 */
export const GameCover = ({ gameId, size }: IGameCoverProps) => (
    <View
        className="overflow-hidden border-[3px] border-outline"
        style={{ width: size, height: size, borderRadius: COVER_RADIUS }}
    >
        <BundledImage
            source={ART[GAME_CATALOG[gameId].cover]}
            contentFit="cover"
            style={{ flex: 1 }}
            accessible={false}
        />
    </View>
);
