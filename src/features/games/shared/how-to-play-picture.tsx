import type { ReactNode } from "react";

import { Text, View } from "react-native";

import { AnswerBadge, ArtPicture, BundledImage } from "@/shared/components";
import { ILLUSTRATIONS, Illustration, type TIllustrationName } from "@/shared/illustrations";
import { cn } from "@/shared/utils";

import { FACE_PHOTOS } from "../names/face-photos";

interface IHowToPlayPictureProps {
    gameId: TGameId;
    stepIndex: number;
}

interface IMiniNameProps {
    name: string;
    isRight?: boolean;
}

interface IMiniCardProps {
    figure?: TIllustrationName;
}

const FACE_SIZE = 46;
const FIGURE_SIZE = 26;
const BADGE_SIZE = 20;
const MINI_KEYS = ["1", "2", "3", "4", "5", "6"];
const SAMPLE_PHOTO = FACE_PHOTOS.female[0];

/** Pictures of the steps, to have them ready before the player opens them. */
export const HOW_TO_PLAY_IMAGES: number[] = [
    SAMPLE_PHOTO,
    ILLUSTRATIONS.apple,
    ILLUSTRATIONS.bread,
    ILLUSTRATIONS.cake,
    ILLUSTRATIONS.cherry,
    ILLUSTRATIONS.kiwi,
];

const SampleFace = () => (
    <BundledImage
        source={SAMPLE_PHOTO}
        contentFit="cover"
        style={{ width: FACE_SIZE, height: FACE_SIZE, borderRadius: 8 }}
        accessible={false}
    />
);

const MiniText = ({ children, className }: { children: string; className?: string }) => (
    <Text className={cn("font-display text-[13px] leading-4 text-outline", className)} allowFontScaling={false}>
        {children}
    </Text>
);

const MiniName = ({ name, isRight = false }: IMiniNameProps) => (
    <View
        className={cn(
            "rounded-lg border-2 border-outline px-2 py-px",
            isRight ? "bg-[#CFEBC6]" : "bg-[#FFF4DC] opacity-50",
        )}
    >
        <MiniText className="text-center">{name}</MiniText>
    </View>
);

const QuestionMark = () => (
    <Text className="font-display text-[26px] leading-8 text-brick" allowFontScaling={false}>
        ?
    </Text>
);

const MiniList = ({ isFading = false }: { isFading?: boolean }) => (
    <View
        className={cn("gap-0.5 rounded-lg border-2 border-outline bg-[#FFF8EC] px-1.5 py-1", isFading && "opacity-25")}
    >
        {(["apple", "bread"] as const).map((figure) => (
            <View key={figure} className="flex-row items-center gap-1.5">
                <Illustration name={figure} size={21} />
                <View className="h-1.5 w-7 rounded-full bg-[#D9B98A]" />
            </View>
        ))}
    </View>
);

const MiniCard = ({ figure }: IMiniCardProps) => (
    <View
        className={cn(
            "h-[46px] w-[36px] items-center justify-center rounded-lg border-2 border-outline",
            figure ? "bg-[#FFF8EC]" : "bg-[#8E6CC3]",
        )}
    >
        {figure ? <Illustration name={figure} size={FIGURE_SIZE} /> : <ArtPicture artName="star" size={22} />}
    </View>
);

const CornerBadge = () => (
    <View className="absolute right-1 top-1">
        <AnswerBadge isCorrect size={BADGE_SIZE} />
    </View>
);

const STEP_PICTURES: Record<TGameId, readonly ReactNode[]> = {
    names: [
        <View key="study" className="items-center">
            <SampleFace />
            <View className="-mt-3 rounded-md border-2 border-outline bg-[#FFF4DC] px-1.5">
                <MiniText>Paula</MiniText>
            </View>
        </View>,
        <View key="hidden" className="flex-row items-center gap-1">
            <SampleFace />
            <QuestionMark />
        </View>,
        <View key="answer" className="gap-1">
            <MiniName name="Júlia" />
            <MiniName name="Paula" isRight />
        </View>,
    ],
    shopping: [
        <MiniList key="study" />,
        <View key="hidden" className="items-center justify-center">
            <MiniList isFading />
            <View className="absolute">
                <QuestionMark />
            </View>
        </View>,
        <View key="answer" className="flex-row items-center gap-1.5">
            <Illustration name="apple" size={36} />
            <Illustration name="cake" size={30} style={{ opacity: 0.45 }} />
        </View>,
    ],
    phone: [
        <View key="study" className="items-center gap-1.5">
            <Text className="font-display text-[19px] leading-6 text-outline" allowFontScaling={false}>
                31-35
            </Text>
            <View className="h-2.5 w-14 overflow-hidden rounded-full border-2 border-outline bg-[#EADBC0]">
                <View className="h-full w-2/3 bg-jade" />
            </View>
        </View>,
        <View key="hidden" className="flex-row items-center gap-1">
            <View className="h-1 w-3 rounded-full bg-[#B79C78]" />
            <View className="h-1 w-3 rounded-full bg-[#B79C78]" />
            <QuestionMark />
        </View>,
        <View key="answer" className="w-[70px] flex-row flex-wrap justify-center gap-1">
            {MINI_KEYS.map((digit) => (
                <View
                    key={digit}
                    className="h-6 w-5 items-center justify-center rounded-md border-2 border-outline bg-[#FFF4DC]"
                >
                    <MiniText>{digit}</MiniText>
                </View>
            ))}
        </View>,
    ],
    pairs: [
        <View key="hidden" className="flex-row gap-1">
            <MiniCard />
            <MiniCard />
        </View>,
        <View key="open" className="flex-row gap-1">
            <MiniCard figure="cherry" />
            <MiniCard figure="kiwi" />
        </View>,
        <View key="equal" className="flex-row gap-1">
            <MiniCard figure="cherry" />
            <MiniCard figure="cherry" />
        </View>,
    ],
};

const HAS_CORNER_BADGE: Record<TGameId, boolean> = { names: false, shopping: true, phone: false, pairs: true };

/**
 * Small drawing of one step of how to play, made with the pieces of the game.
 */
export const HowToPlayPicture = ({ gameId, stepIndex }: IHowToPlayPictureProps) => {
    const stepPictures = STEP_PICTURES[gameId];
    const isLastStep = stepIndex === stepPictures.length - 1;

    return (
        <View className="h-[70px] w-[92px] items-center justify-center overflow-hidden rounded-[14px] border-[3px] border-outline bg-white">
            {stepPictures[stepIndex]}
            {isLastStep && HAS_CORNER_BADGE[gameId] ? <CornerBadge /> : null}
        </View>
    );
};
