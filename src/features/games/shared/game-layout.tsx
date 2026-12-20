import { ReactNode } from "react";

import { type LayoutChangeEvent, ScrollView, Text, View } from "react-native";

import { ChevronLeft } from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { IconButton } from "@/shared/components/ui";
import { shadows } from "@/shared/utils";

import { GAME_CATALOG } from "./game-catalog";
import { LevelBadge } from "./level-badge";

interface IGameLayoutProps {
    gameId: TGameId;
    roundLabel?: string;
    level: number;
    onExit: () => void;
    children: ReactNode;
    footer?: ReactNode;
    dock?: ReactNode;
    onContentAreaHeightChange?: (height: number) => void;
}

const CONTENT_PADDING_TOP = 8;
const CONTENT_PADDING_BOTTOM = 16;

/**
 * Frame of every game screen: back button, game name, round (when given) and
 * level on top, scrollable content in the middle and, at the bottom, either the main
 * action or a panel docked to the screen edge (such as a keypad).
 *
 * @param onContentAreaHeightChange - Receives the height the content can use
 *             without scrolling, whenever it changes.
 */
export const GameLayout = ({
    gameId,
    roundLabel,
    level,
    onExit,
    children,
    footer,
    dock,
    onContentAreaHeightChange,
}: IGameLayoutProps) => {
    const insets = useSafeAreaInsets();
    const bottomSpacing = insets.bottom + 12;

    const reportContentAreaHeight = (event: LayoutChangeEvent) =>
        onContentAreaHeightChange?.(event.nativeEvent.layout.height - CONTENT_PADDING_TOP - CONTENT_PADDING_BOTTOM);

    return (
        <View
            className="flex-1 bg-background"
            style={{ paddingTop: insets.top + 8, paddingBottom: dock ? 0 : bottomSpacing }}
        >
            <View className="w-full max-w-[760px] flex-row items-center gap-3 self-center px-5 pb-3">
                <IconButton icon={ChevronLeft} onPress={onExit} accessibilityLabel="Sair do jogo" />

                <View className="flex-1">
                    <Text className="font-bold text-[17px] leading-6 text-ink" numberOfLines={2}>
                        {GAME_CATALOG[gameId].title}
                    </Text>
                    {roundLabel ? (
                        <Text className="font-medium text-[15px] leading-5 text-ink-soft" numberOfLines={1}>
                            {roundLabel}
                        </Text>
                    ) : null}
                </View>

                <LevelBadge level={level} />
            </View>

            <ScrollView
                className="flex-1"
                contentContainerStyle={{
                    flexGrow: 1,
                    paddingHorizontal: 20,
                    paddingTop: CONTENT_PADDING_TOP,
                    paddingBottom: CONTENT_PADDING_BOTTOM,
                }}
                showsVerticalScrollIndicator={false}
                onLayout={reportContentAreaHeight}
            >
                <View className="w-full max-w-[720px] flex-1 self-center">{children}</View>
            </ScrollView>

            {footer && !dock ? <View className="w-full max-w-[760px] self-center px-5 pt-3">{footer}</View> : null}

            {dock ? (
                <View
                    className="w-full rounded-t-[28px] bg-surface px-4 pt-4"
                    style={[shadows.dock, { paddingBottom: bottomSpacing }]}
                >
                    <View className="w-full max-w-[480px] self-center">{dock}</View>
                </View>
            ) : null}
        </View>
    );
};
