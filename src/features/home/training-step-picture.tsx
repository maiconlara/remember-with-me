import { View } from "react-native";

import { ART, type TArtName } from "@/shared/art";
import { AnswerBadge, BundledImage } from "@/shared/components";
import { cn } from "@/shared/utils";

export type TTrainingStepState = "done" | "current" | "pending";

interface ITrainingStepPictureProps {
    cover: TArtName;
    state: TTrainingStepState;
    size: number;
}

const RING_CLASS_NAMES: Record<TTrainingStepState, string> = {
    done: "bg-leaf",
    current: "bg-sunny",
    pending: "bg-[#E0C08E]",
};

const OUTLINE_WIDTH = 2.5;
const RING_WIDTH = 4;
const BADGE_SIZE = 30;
const BADGE_OFFSET = -5;
const PENDING_OPACITY = 0.6;

/**
 * Round picture of a game of the daily training: green ring and a check when
 * done, yellow ring on the next one and beige on the ones still to come.
 */
export const TrainingStepPicture = ({ cover, state, size }: ITrainingStepPictureProps) => {
    const pictureSize = size - (OUTLINE_WIDTH + RING_WIDTH) * 2;

    return (
        <View style={{ width: size, height: size }}>
            <View
                className={cn(
                    "flex-1 items-center justify-center rounded-full border-outline",
                    RING_CLASS_NAMES[state],
                )}
                style={{ borderWidth: OUTLINE_WIDTH }}
            >
                <View className="overflow-hidden rounded-full border border-outline/60 bg-cream">
                    <BundledImage
                        source={ART[cover]}
                        contentFit="cover"
                        style={{
                            width: pictureSize,
                            height: pictureSize,
                            opacity: state === "pending" ? PENDING_OPACITY : 1,
                        }}
                        accessible={false}
                    />
                </View>
            </View>
            {state === "done" ? (
                <View className="absolute" style={{ top: BADGE_OFFSET, right: BADGE_OFFSET }}>
                    <AnswerBadge isCorrect size={BADGE_SIZE} />
                </View>
            ) : null}
        </View>
    );
};
