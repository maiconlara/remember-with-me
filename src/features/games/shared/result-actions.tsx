import { Button } from "@/shared/components/ui";

import { isPerfectRound } from "./level-progress";

interface IResultActionsProps {
    gameId: TGameId;
    playedLevel: number;
    nextLevel: number;
    stars: number;
    onPlayLevel: (level: number) => void;
    onShowLevels: () => void;
}

interface IResultAction {
    label: string;
    testID: string;
    run: () => void;
}

const SECOND_BUTTON_HEIGHT = 56;

/**
 * Buttons of a round result in free play. The green one goes to the next level
 * when the round opened it and repeats the level otherwise. The cream one goes
 * back to the path or, when only one star was missed, tries for all three.
 */
export const ResultActions = ({
    gameId,
    playedLevel,
    nextLevel,
    stars,
    onPlayLevel,
    onShowLevels,
}: IResultActionsProps) => {
    const hasNextLevel = nextLevel > playedLevel;
    const isPerfect = isPerfectRound(stars);

    const getRetryLabel = () => {
        if (isPerfect) return "Jogar de novo";
        return stars === 2 ? "Tentar 3 estrelas" : "Tentar de novo";
    };

    const playNextLevel: IResultAction = {
        label: "Próxima fase",
        testID: `${gameId}-continue`,
        run: () => onPlayLevel(nextLevel),
    };
    const retryLevel: IResultAction = {
        label: getRetryLabel(),
        testID: `${gameId}-retry`,
        run: () => onPlayLevel(playedLevel),
    };
    const showLevels: IResultAction = { label: "Ver as fases", testID: `${gameId}-levels`, run: onShowLevels };

    const mainAction = hasNextLevel ? playNextLevel : retryLevel;
    const secondAction = hasNextLevel && !isPerfect ? retryLevel : showLevels;

    return (
        <>
            <Button onPress={mainAction.run} testID={mainAction.testID}>
                {mainAction.label}
            </Button>
            <Button
                variant="outline"
                height={SECOND_BUTTON_HEIGHT}
                onPress={secondAction.run}
                testID={secondAction.testID}
            >
                {secondAction.label}
            </Button>
        </>
    );
};
