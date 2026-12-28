import { Text, View } from "react-native";

import { LetteringText, ProgressDots, type TProgressDotState } from "@/shared/components";
import { getGridCellWidth, useContentWidth } from "@/shared/hooks";

import { MascotSpeech } from "@/features/mascot";

import { HangingPortrait } from "./hanging-portrait";
import { NameOptionButton, type TNameOptionState } from "./name-option-button";
import type { INamesQuestion } from "./names-round";
import { NAME_OPTION_GAP, QUESTION_GAP, getMissedAnswerLayout, getQuestionLayout } from "./question-layout";

interface INamesQuestionProps {
    question: INamesQuestion;
    chosenName: string | null;
    dots: readonly TProgressDotState[];
    questionNumber: number;
    availableHeight: number;
    onChooseName: (name: string) => void;
}

const TITLE_FONT_SIZE = 28;
const TITLE_MAX_FONT_SCALE = 1.2;
const MAX_ONE_COLUMN_OPTION_WIDTH = 440;
const MAX_TWO_COLUMN_OPTION_WIDTH = 300;
const ONE_COLUMN_FONT_SIZE = 24;
const TWO_COLUMN_FONT_SIZE = 21;

const PERSON_INTRODUCTIONS = { female: "Esta é a", male: "Este é o" };

/**
 * One question of the names game: the photo with a question mark on its plate
 * and the names to pick from. After a wrong answer the mascot says who the
 * person is, and the question mark gives place to the name.
 *
 * @param chosenName - What the player answered, `null` while they think.
 */
export const NamesQuestion = ({
    question,
    chosenName,
    dots,
    questionNumber,
    availableHeight,
    onChooseName,
}: INamesQuestionProps) => {
    const contentWidth = useContentWidth();
    const { person, options } = question;

    const isAnswered = chosenName !== null;
    const isRight = chosenName === person.name;
    const isMissed = isAnswered && !isRight;

    const questionLayout = getQuestionLayout({ optionCount: options.length, availableHeight });
    const missedAnswerLayout = getMissedAnswerLayout({ optionCount: options.length, availableHeight });
    const portraitWidth = isMissed ? missedAnswerLayout.portraitWidth : questionLayout.portraitWidth;
    const optionColumns = isMissed ? 2 : questionLayout.optionColumns;
    const optionWidth = getGridCellWidth(
        contentWidth,
        optionColumns,
        NAME_OPTION_GAP,
        optionColumns === 1 ? MAX_ONE_COLUMN_OPTION_WIDTH : MAX_TWO_COLUMN_OPTION_WIDTH,
    );

    const getOptionState = (optionName: string): TNameOptionState => {
        if (!isAnswered) return "idle";
        if (optionName === person.name) return "correct";
        return optionName === chosenName ? "chosen-wrong" : "dimmed";
    };

    const shownOptions =
        isMissed && missedAnswerLayout.showsOnlyAnswers
            ? options.filter((optionName) => getOptionState(optionName) !== "dimmed")
            : options;

    return (
        <View className="flex-1 items-center justify-center" style={{ gap: QUESTION_GAP }}>
            <ProgressDots dots={dots} accessibilityLabel={`Pessoa ${questionNumber} de ${dots.length}`} />

            <HangingPortrait
                photo={person.photo}
                width={portraitWidth}
                plateText={isAnswered ? person.name : "?"}
                plateWidthRatio={isAnswered ? 0.8 : 0.56}
                largestPlateFontSize={24}
                isPlateRight={isRight}
            />

            {isMissed ? (
                <MascotSpeech pose="encouraging">
                    {PERSON_INTRODUCTIONS[person.gender]} <Text className="font-display">{person.name}</Text>. Na
                    próxima você lembra!
                </MascotSpeech>
            ) : (
                <LetteringText
                    text="Qual é o nome?"
                    largestFontSize={TITLE_FONT_SIZE}
                    maxFontScale={TITLE_MAX_FONT_SCALE}
                    accessibilityRole="header"
                />
            )}

            <View className="w-full flex-row flex-wrap justify-center" style={{ gap: NAME_OPTION_GAP }}>
                {shownOptions.map((optionName) => (
                    <NameOptionButton
                        key={optionName}
                        name={optionName}
                        width={optionWidth}
                        largestFontSize={optionColumns === 1 ? ONE_COLUMN_FONT_SIZE : TWO_COLUMN_FONT_SIZE}
                        state={getOptionState(optionName)}
                        isDisabled={isAnswered}
                        onPress={onChooseName}
                    />
                ))}
            </View>
        </View>
    );
};
