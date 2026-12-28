import { WOODEN_BOARD_BORDER } from "@/shared/components";
import { BUTTON_DEPTH } from "@/shared/components/ui";

/** Sizes of the training board, which has the same height on every phone. */
export const TRAINING_BOARD = {
    paddingVertical: 14,
    paddingHorizontal: 16,
    titleHeight: 32,
    stepSize: 68,
    buttonHeight: 72,
    gap: 11,
} as const;

export const TRAINING_BOARD_HEIGHT =
    (WOODEN_BOARD_BORDER + TRAINING_BOARD.paddingVertical) * 2 +
    TRAINING_BOARD.titleHeight +
    TRAINING_BOARD.stepSize +
    TRAINING_BOARD.buttonHeight +
    BUTTON_DEPTH +
    TRAINING_BOARD.gap * 2;
