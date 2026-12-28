import type { ReactNode } from "react";

import { PaintedBackground } from "@/shared/components";

import { GAME_CATALOG } from "./game-catalog";

interface IGameSceneProps {
    gameId: TGameId;
    children: ReactNode;
}

/**
 * Painted room of a game. It stays on screen from the path of levels to the
 * result of the round, and only what is in front of it changes.
 */
export const GameScene = ({ gameId, children }: IGameSceneProps) => (
    <PaintedBackground sceneName={GAME_CATALOG[gameId].scene}>{children}</PaintedBackground>
);
