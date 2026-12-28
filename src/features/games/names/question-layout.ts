import { PORTRAIT_EXTRA_HEIGHT } from "./portrait-measures";

export const NAME_OPTION_HEIGHT = 58;
export const NAME_OPTION_DEPTH = 5;

/** Space between the blocks of a question. */
export const QUESTION_GAP = 12;
export const NAME_OPTION_GAP = 8;

const DOTS_HEIGHT = 28;
const QUESTION_TITLE_HEIGHT = 36;
const MASCOT_SPEECH_HEIGHT = 92;
const MAX_ONE_COLUMN_OPTIONS = 4;
const COMFORTABLE_PORTRAIT_WIDTH = 170;
const MIN_PORTRAIT_WIDTH = 112;
const MAX_QUESTION_PORTRAIT_WIDTH = 240;
const MAX_ANSWER_PORTRAIT_WIDTH = 210;

interface IQuestionLayoutParams {
    optionCount: number;
    availableHeight: number;
}

interface IQuestionLayout {
    portraitWidth: number;
    optionColumns: number;
}

interface IMissedAnswerLayout {
    portraitWidth: number;
    showsOnlyAnswers: boolean;
}

const getOptionsHeight = (rows: number) =>
    rows * (NAME_OPTION_HEIGHT + NAME_OPTION_DEPTH) + (rows - 1) * NAME_OPTION_GAP;

const getPortraitWidth = (availableHeight: number, usedHeight: number, maxWidth: number) =>
    Math.floor(Math.min(availableHeight - usedHeight - PORTRAIT_EXTRA_HEIGHT - QUESTION_GAP * 3, maxWidth));

/**
 * Sizes the photo and picks the columns of a question. The names go one under
 * the other while the photo still has a good size, and in two columns on short
 * screens or when there are many of them.
 */
export const getQuestionLayout = ({ optionCount, availableHeight }: IQuestionLayoutParams): IQuestionLayout => {
    const getLayout = (optionColumns: number): IQuestionLayout => ({
        optionColumns,
        portraitWidth: getPortraitWidth(
            availableHeight,
            DOTS_HEIGHT + QUESTION_TITLE_HEIGHT + getOptionsHeight(Math.ceil(optionCount / optionColumns)),
            MAX_QUESTION_PORTRAIT_WIDTH,
        ),
    });

    const oneColumnLayout = getLayout(1);
    if (optionCount <= MAX_ONE_COLUMN_OPTIONS && oneColumnLayout.portraitWidth >= COMFORTABLE_PORTRAIT_WIDTH) {
        return oneColumnLayout;
    }

    const twoColumnLayout = getLayout(2);
    return { ...twoColumnLayout, portraitWidth: Math.max(twoColumnLayout.portraitWidth, MIN_PORTRAIT_WIDTH) };
};

/**
 * Sizes the photo after a wrong answer, when the mascot says who the person is.
 * On short screens only the right name and the chosen one stay, so everything
 * is seen at once.
 */
export const getMissedAnswerLayout = ({ optionCount, availableHeight }: IQuestionLayoutParams): IMissedAnswerLayout => {
    const getWidthWithRows = (rows: number) =>
        getPortraitWidth(
            availableHeight,
            DOTS_HEIGHT + MASCOT_SPEECH_HEIGHT + getOptionsHeight(rows),
            MAX_ANSWER_PORTRAIT_WIDTH,
        );

    const widthWithAllOptions = getWidthWithRows(Math.ceil(optionCount / 2));
    if (widthWithAllOptions >= COMFORTABLE_PORTRAIT_WIDTH) {
        return { portraitWidth: widthWithAllOptions, showsOnlyAnswers: false };
    }

    return { portraitWidth: Math.max(getWidthWithRows(1), MIN_PORTRAIT_WIDTH), showsOnlyAnswers: true };
};
