import { Text, View } from "react-native";

import { WOODEN_BOARD_BORDER, WoodenFrame } from "@/shared/components";
import { Button } from "@/shared/components/ui";
import { getGridCellWidth, useContentWidth } from "@/shared/hooks";

import { DAILY_SESSION_STEPS, GAME_CATALOG, type ITrainingProgress } from "@/features/games/shared";

import { TRAINING_BOARD } from "./training-board-measures";
import { type TTrainingStepState, TrainingStepPicture } from "./training-step-picture";

interface ITrainingBoardProps {
    trainingProgress: ITrainingProgress;
    onContinueTraining: () => void;
}

interface IButtonTexts {
    label: string;
    detail: string;
}

const TITLE_FONT_SIZE = 22;
const COUNT_FONT_SIZE = 18;
const TEXT_MAX_FONT_SCALE = 1.15;
const MIN_STEP_GAP = 6;

const getStepState = (stepIndex: number, completedSteps: number): TTrainingStepState => {
    if (stepIndex < completedSteps) return "done";
    return stepIndex === completedSteps ? "current" : "pending";
};

const getButtonTexts = ({
    completedSteps,
    minutesLeft,
    isCompleted,
    hasPrizeWaiting,
}: ITrainingProgress): IButtonTexts => {
    if (hasPrizeWaiting) return { label: "Abrir o baú", detail: "treino de hoje feito" };
    if (isCompleted) return { label: "Treinar de novo", detail: "treino de hoje feito" };
    if (completedSteps > 0) return { label: "Continuar", detail: `leva ${minutesLeft} minutos` };
    return { label: "Começar", detail: `leva ${minutesLeft} minutos` };
};

/**
 * Board of the home with the daily training: its four games, which ones are
 * already done today and the golden button that starts it, goes on from where
 * it stopped or opens the chest of a complete training.
 */
export const TrainingBoard = ({ trainingProgress, onContinueTraining }: ITrainingBoardProps) => {
    const { completedSteps } = trainingProgress;
    const { label, detail } = getButtonTexts(trainingProgress);
    const stepCount = DAILY_SESSION_STEPS.length;
    const paperWidth = useContentWidth() - (WOODEN_BOARD_BORDER + TRAINING_BOARD.paddingHorizontal) * 2;
    const stepSize = getGridCellWidth(paperWidth, stepCount, MIN_STEP_GAP, TRAINING_BOARD.stepSize);

    return (
        <WoodenFrame
            size="board"
            paperStyle={{
                paddingVertical: TRAINING_BOARD.paddingVertical,
                paddingHorizontal: TRAINING_BOARD.paddingHorizontal,
                gap: TRAINING_BOARD.gap,
            }}
        >
            <View
                accessible
                accessibilityLabel={`Treino de hoje: ${completedSteps} de ${stepCount} jogos feitos`}
                style={{ gap: TRAINING_BOARD.gap }}
            >
                <View className="flex-row items-center justify-between" style={{ height: TRAINING_BOARD.titleHeight }}>
                    <Text
                        className="font-display text-outline"
                        style={{ fontSize: TITLE_FONT_SIZE }}
                        numberOfLines={1}
                        maxFontSizeMultiplier={TEXT_MAX_FONT_SCALE}
                    >
                        Treino de hoje
                    </Text>
                    <Text
                        className="font-rounded text-outline"
                        style={{ fontSize: COUNT_FONT_SIZE }}
                        numberOfLines={1}
                        maxFontSizeMultiplier={TEXT_MAX_FONT_SCALE}
                    >
                        {completedSteps} de {stepCount}
                    </Text>
                </View>

                <View className="flex-row items-center justify-between" style={{ height: TRAINING_BOARD.stepSize }}>
                    {DAILY_SESSION_STEPS.map(({ gameId }, stepIndex) => (
                        <TrainingStepPicture
                            key={gameId}
                            cover={GAME_CATALOG[gameId].cover}
                            state={getStepState(stepIndex, completedSteps)}
                            size={stepSize}
                        />
                    ))}
                </View>
            </View>

            <Button
                variant="special"
                height={TRAINING_BOARD.buttonHeight}
                detail={detail}
                onPress={onContinueTraining}
                testID="home-training"
            >
                {label}
            </Button>
        </WoodenFrame>
    );
};
