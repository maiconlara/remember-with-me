import { type ReactNode, useState } from "react";

import { type LayoutChangeEvent, ScrollView, View } from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ART } from "@/shared/art";
import { ActionShelf, PaintedBackground } from "@/shared/components";
import { useAndroidBackPress } from "@/shared/hooks";

import { GAME_CATALOG } from "./game-catalog";
import { GameHeader } from "./game-header";
import { HowToPlayModal } from "./how-to-play-modal";

interface IGameLayoutProps {
    gameId: TGameId;
    subtitle: string;
    level: number;
    isTraining: boolean;
    phaseKey: string;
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
 * Frame of the screens where a game is played: its painted room, the wooden
 * sign on top, the content in the middle, which scrolls when it does not fit,
 * and at the bottom the shelf with the main button or a panel such as the keys
 * of the phone. The question mark opens how to play over it all, and going
 * back closes it first.
 *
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
    phaseKey,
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

    const reportContentAreaHeight = (event: LayoutChangeEvent) =>
        onContentAreaHeightChange?.(event.nativeEvent.layout.height - CONTENT_PADDING_TOP - contentPaddingBottom);

    return (
        <PaintedBackground source={ART[GAME_CATALOG[gameId].scene]}>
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
        </PaintedBackground>
    );
};
