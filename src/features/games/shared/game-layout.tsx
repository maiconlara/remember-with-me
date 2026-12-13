import { ReactNode } from "react";

import { ScrollView, Text, View } from "react-native";

import { ChevronLeft } from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { SectionLabel } from "@/shared/components";
import { Chip, IconButton } from "@/shared/components/ui";

import { GAME_CATALOG } from "./game-catalog";

interface IGameLayoutProps {
    gameId: TGameId;
    roundLabel: string;
    level: number;
    onExit: () => void;
    children: ReactNode;
    footer?: ReactNode;
}

/**
 * Frame of every game screen: back button, game name, round and level on
 * top, scrollable content in the middle and the main action fixed at the bottom.
 */
export const GameLayout = ({ gameId, roundLabel, level, onExit, children, footer }: IGameLayoutProps) => {
    const insets = useSafeAreaInsets();

    return (
        <View
            className="flex-1 bg-background"
            style={{ paddingTop: insets.top + 8, paddingBottom: insets.bottom + 12 }}
        >
            <View className="w-full max-w-[760px] flex-row items-center gap-3 self-center px-5 pb-3">
                <IconButton icon={ChevronLeft} iconSize={26} onPress={onExit} accessibilityLabel="Sair do jogo" />

                <View className="flex-1 gap-0.5">
                    <SectionLabel numberOfLines={1}>{GAME_CATALOG[gameId].title}</SectionLabel>
                    <Text className="font-bold text-lg text-ink" numberOfLines={1}>
                        {roundLabel}
                    </Text>
                </View>

                <Chip label={`Nível ${level}`} tone="primary" />
            </View>

            <ScrollView
                className="flex-1"
                contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 20, paddingTop: 8, paddingBottom: 16 }}
                showsVerticalScrollIndicator={false}
            >
                <View className="w-full max-w-[720px] flex-1 self-center">{children}</View>
            </ScrollView>

            {footer ? <View className="w-full max-w-[760px] self-center px-5 pt-3">{footer}</View> : null}
        </View>
    );
};
