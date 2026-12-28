import { View } from "react-native";

import { ChevronLeft } from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { HangingSign } from "@/shared/components";
import { ICON_BUTTON_SIZE, IconButton } from "@/shared/components/ui";

import { GAME_CATALOG } from "./game-catalog";

interface IGameHeaderProps {
    gameId: TGameId;
    subtitle: string;
    onGoBack: () => void;
    goBackLabel: string;
    onOpenHelp?: () => void;
}

const HEADER_TOP_GAP = 12;

/**
 * Top of the game screens: the button that goes back, the wooden sign with the
 * name of the game and a line under it, and the question mark that explains
 * how to play.
 */
export const GameHeader = ({ gameId, subtitle, onGoBack, goBackLabel, onOpenHelp }: IGameHeaderProps) => {
    const insets = useSafeAreaInsets();
    const headerTop = insets.top + HEADER_TOP_GAP;

    return (
        <View
            className="w-full max-w-[752px] flex-row items-center gap-2 self-center px-3.5 pb-2"
            style={{ paddingTop: headerTop }}
        >
            <IconButton icon={ChevronLeft} onPress={onGoBack} accessibilityLabel={goBackLabel} testID="game-go-back" />
            <HangingSign title={GAME_CATALOG[gameId].title} subtitle={subtitle} ropeLength={headerTop} />
            {onOpenHelp ? (
                <IconButton
                    icon="?"
                    tone="cream"
                    onPress={onOpenHelp}
                    accessibilityLabel="Como jogar"
                    testID="game-help"
                />
            ) : (
                <View style={{ width: ICON_BUTTON_SIZE }} />
            )}
        </View>
    );
};
