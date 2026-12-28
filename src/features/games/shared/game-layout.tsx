import { type ReactNode, type Ref, useState } from "react";

import { type LayoutChangeEvent, ScrollView, type ScrollViewInstance, View } from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ActionShelf } from "@/shared/components";
import { useAndroidBackPress, useSilenceMusicDuringRound } from "@/shared/hooks";

import { GameHeader } from "./game-header";
import { HowToPlayModal } from "./how-to-play-modal";

interface IGameLayoutProps {
    gameId: TGameId;
    subtitle: string;
    level: number;
    isTraining: boolean;
    isRoundRunning: boolean;
    phaseKey: string;
    scrollViewRef?: Ref<ScrollViewInstance>;
    onGoBack: () => void;
    goBackLabel: string;
    children: ReactNode;
    shelf?: ReactNode;
    dock?: ReactNode;
    onContentAreaHeightChange?: (height: number) => void;
    onHelpOpenChange?: (isHelpOpen: boolean) => void;
}

const CONTENT_PADDING_TOP = 10;
const CONTENT_PADDING_BOTTOM = 14;

/**
 * Frame of the screens where a game is played: the wooden sign on top, the
 * content in the middle, which scrolls when it does not fit, and at the bottom
 * the shelf with the main button or a panel such as the keys of the phone. The
 * question mark opens how to play over it all, and going back closes it first.
 *
 * @param isRoundRunning - Whether a round is being played, which happens in
 *             silence, without the background music.
 * @param phaseKey - Changes with each part of the round, so a new one never
 *             starts scrolled down.
 * @param onContentAreaHeightChange - Receives the height the content can use
 *             without scrolling, whenever it changes.
 * @param onHelpOpenChange - Tells when how to play opens and closes.
 */
export const GameLayout = ({
    gameId,
    subtitle,
    level,
    isTraining,
    isRoundRunning,
    phaseKey,
    scrollViewRef,
    onGoBack,
    goBackLabel,
    children,
    shelf,
    dock,
    onContentAreaHeightChange,
    onHelpOpenChange,
}: IGameLayoutProps) => {
    const insets = useSafeAreaInsets();
    const [isHelpOpen, setIsHelpOpen] = useState(false);
    const contentPaddingBottom = CONTENT_PADDING_BOTTOM + (shelf || dock ? 0 : insets.bottom);

    const changeHelpOpen = (isOpen: boolean) => {
        setIsHelpOpen(isOpen);
        onHelpOpenChange?.(isOpen);
    };
    const closeHelp = () => changeHelpOpen(false);

    useAndroidBackPress(isHelpOpen ? closeHelp : onGoBack);
    useSilenceMusicDuringRound(isRoundRunning);

    const reportContentAreaHeight = (event: LayoutChangeEvent) =>
        onContentAreaHeightChange?.(event.nativeEvent.layout.height - CONTENT_PADDING_TOP - contentPaddingBottom);

    return (
        <View className="flex-1">
            <View className="flex-1" importantForAccessibility={isHelpOpen ? "no-hide-descendants" : "auto"}>
                <GameHeader
                    gameId={gameId}
                    subtitle={subtitle}
                    onGoBack={onGoBack}
                    goBackLabel={goBackLabel}
                    onOpenHelp={() => changeHelpOpen(true)}
                />

                <ScrollView
                    key={phaseKey}
                    ref={scrollViewRef}
                    className="flex-1"
                    contentContainerStyle={{
                        flexGrow: 1,
                        paddingHorizontal: 16,
                        paddingTop: CONTENT_PADDING_TOP,
                        paddingBottom: contentPaddingBottom,
                    }}
                    showsVerticalScrollIndicator={false}
                    onLayout={reportContentAreaHeight}
                >
                    <View className="w-full max-w-[720px] flex-1 self-center">{children}</View>
                </ScrollView>

                {dock}
                {shelf ? <ActionShelf>{shelf}</ActionShelf> : null}
            </View>

            {isHelpOpen ? (
                <HowToPlayModal gameId={gameId} level={level} hasStarGoals={!isTraining} onClose={closeHelp} />
            ) : null}
        </View>
    );
};
