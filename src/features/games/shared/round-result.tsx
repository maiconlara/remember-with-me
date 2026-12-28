import { type ReactNode, useState } from "react";

import { Text } from "react-native";

import { useReducedMotion } from "react-native-reanimated";

import { Confetti } from "@/shared/components";
import { Button } from "@/shared/components/ui";
import { useAndroidBackPress } from "@/shared/hooks";

import {
    CelebrationScreen,
    FlyingPeanuts,
    PlayerStatusBar,
    RewardChips,
    getRoundReward,
    useRewardCelebration,
} from "@/features/rewards";

import { getResultTitle } from "./feedback-messages";
import { GAME_CATALOG } from "./game-catalog";
import { isPerfectRound } from "./level-progress";
import { ResultActions } from "./result-actions";
import { ResultStars } from "./result-stars";
import { getStarsShowMs } from "./result-stars-timing";
import type { TGameSession } from "./use-game-session";
import { useStarLandings } from "./use-star-landings";

interface IRoundResultProps {
    gameId: TGameId;
    session: TGameSession;
    playedLevel: number;
    nextLevel: number;
    stars: number;
    detail: string;
    children?: ReactNode;
    onPlayLevel: (level: number) => void;
    onShowLevels: () => void;
}

const LARGEST_MASCOT_SIZE = 200;
const LARGEST_TITLE_SIZE = 46;

/**
 * Screen shown when a round ends, always kind: the mascot, a title, the stars
 * that fall one by one, what was remembered and the reward, which goes up to
 * the level and the peanuts on top. A perfect round also gets confetti. In the
 * daily training a single button goes on; in free play the player picks between
 * the next level, trying again and the path.
 *
 * @param playedLevel - Level of the round that just ended.
 * @param nextLevel - Level offered next, the same one when none was opened.
 * @param children - What was asked in the round and how it was answered.
 */
export const RoundResult = ({
    gameId,
    session,
    playedLevel,
    nextLevel,
    stars,
    detail,
    children,
    onPlayLevel,
    onShowLevels,
}: IRoundResultProps) => {
    const isMotionReduced = useReducedMotion();
    const [title] = useState(() => getResultTitle(stars));

    const isPerfect = isPerfectRound(stars);
    const reward = getRoundReward({ level: playedLevel, stars, isVictory: isPerfect });
    const chipsDelayMs = isMotionReduced ? 0 : getStarsShowMs(stars);

    const { startStarLandings } = useStarLandings(stars);
    const {
        stageRef,
        peanutChipRef,
        peanutCounterRef,
        startCelebration,
        flightPath,
        playerLevel,
        hasLeveledUp,
        landedPeanuts,
        shownPeanuts,
    } = useRewardCelebration({ reward, startDelayMs: chipsDelayMs, isRewardSaved: true });

    useAndroidBackPress(session.isTraining ? session.exitGame : onShowLevels);

    const startShow = () => {
        startStarLandings();
        startCelebration();
    };

    return (
        <CelebrationScreen
            background={GAME_CATALOG[gameId].scene}
            mascotPose={isPerfect ? "cheering" : "encouraging"}
            largestMascotSize={LARGEST_MASCOT_SIZE}
            title={title}
            largestTitleSize={LARGEST_TITLE_SIZE}
            stageRef={stageRef}
            onStageLayout={startShow}
            statusBar={
                <PlayerStatusBar
                    playerLevel={playerLevel}
                    peanuts={shownPeanuts}
                    peanutLandingCount={landedPeanuts}
                    peanutIconRef={peanutCounterRef}
                />
            }
            shelf={
                session.isTraining ? (
                    <Button
                        onPress={() => session.continueAfterRound(() => onPlayLevel(nextLevel))}
                        testID={`${gameId}-continue`}
                    >
                        {session.continueLabel}
                    </Button>
                ) : (
                    <ResultActions
                        gameId={gameId}
                        playedLevel={playedLevel}
                        nextLevel={nextLevel}
                        stars={stars}
                        onPlayLevel={onPlayLevel}
                        onShowLevels={onShowLevels}
                    />
                )
            }
            overlay={
                <>
                    {isPerfect ? <Confetti /> : null}
                    {flightPath ? <FlyingPeanuts path={flightPath} /> : null}
                </>
            }
        >
            <ResultStars level={playedLevel} stars={stars} />
            <Text className="text-center font-semibold text-[19px] leading-6 text-outline">{detail}</Text>
            {children}
            <RewardChips
                reward={reward}
                hasLeveledUp={hasLeveledUp}
                peanutIconRef={peanutChipRef}
                startDelayMs={chipsDelayMs}
            />
        </CelebrationScreen>
    );
};
