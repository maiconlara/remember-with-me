import { View } from "react-native";

import { usePathname, useRouter } from "expo-router";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import type { TArtName } from "@/shared/art";
import { ArtPicture, OutlinedText, PressableScale, WoodenShelfBackground } from "@/shared/components";
import { useFontScale, useGetGameScreenSize } from "@/shared/hooks";
import { getFittingFontSize } from "@/shared/utils";

import { TAB_LABEL_HEIGHT, getMainTabBarLayout } from "./main-tab-bar-layout";

export type TMainTabId = "home" | "games" | "progress" | "shop" | "settings";

export type TMainScreenTabId = Exclude<TMainTabId, "settings">;

interface IMainTab {
    id: TMainTabId;
    label: string;
    icon: TArtName;
}

interface IMainTabBarProps {
    screenTab: TMainScreenTabId;
}

const MAIN_TABS: readonly IMainTab[] = [
    { id: "home", label: "Início", icon: "homeIcon" },
    { id: "games", label: "Jogos", icon: "gamesIcon" },
    { id: "progress", label: "Progresso", icon: "progressIcon" },
    { id: "shop", label: "Loja", icon: "shopIcon" },
    { id: "settings", label: "Ajustes", icon: "settingsIcon" },
];

const TAB_PATHNAMES = {
    home: "/",
    games: "/games",
    progress: "/progress",
    shop: "/shop",
    settings: "/settings",
} as const satisfies Record<TMainTabId, string>;

/** Windows that open over a main screen and the tab each one belongs to. */
const WINDOW_TABS: Record<string, TMainTabId> = {
    "/settings": "settings",
    "/google-account": "settings",
    "/exit": "settings",
};

const LABEL_FONT_SIZE = 15;
const LABEL_MAX_FONT_SCALE = 1.2;
const LABEL_SIDE_SPACE = 3;
const SELECTED_LABEL_COLOR = "#FFE071";
const PRESSED_SCALE = 0.92;

/**
 * Wooden bar with the five places of the game, always in the same order at the
 * bottom of the main screens. The open one has a larger picture and a golden
 * name, also while the window of the shop or of the settings is over the
 * screen.
 *
 * @param screenTab - Tab of the screen that holds the bar.
 */
export const MainTabBar = ({ screenTab }: IMainTabBarProps) => {
    const router = useRouter();
    const pathname = usePathname();
    const insets = useSafeAreaInsets();
    const { width } = useGetGameScreenSize();
    const labelFontScale = useFontScale(LABEL_MAX_FONT_SCALE);

    const { iconSize, selectedIconSize, itemsWidth, shelfTop, height } = getMainTabBarLayout(width, insets.bottom);
    const selectedTab = WINDOW_TABS[pathname] ?? screenTab;
    const labelFontSize = Math.min(
        ...MAIN_TABS.map(({ label }) =>
            getFittingFontSize({
                text: label,
                font: "display",
                availableWidth: itemsWidth / MAIN_TABS.length - LABEL_SIDE_SPACE * 2,
                largestFontSize: LABEL_FONT_SIZE,
                fontScale: labelFontScale,
            }),
        ),
    );

    const openTab = (tabId: TMainTabId) => {
        if (tabId === screenTab) return;
        if (tabId === "settings") return router.push(TAB_PATHNAMES[tabId]);
        return router.navigate(TAB_PATHNAMES[tabId]);
    };

    return (
        <View style={{ height }} accessibilityRole="tablist">
            <View className="absolute bottom-0 left-0 right-0" style={{ top: shelfTop }}>
                <WoodenShelfBackground />
            </View>

            <View className="flex-row self-center" style={{ width: itemsWidth }}>
                {MAIN_TABS.map(({ id, label, icon }, index) => {
                    const isSelected = id === selectedTab;

                    return (
                        <View key={id} className="flex-1">
                            {index > 0 ? (
                                <View
                                    className="absolute left-0 w-0.5 bg-black/25"
                                    style={{ top: selectedIconSize - 12, height: TAB_LABEL_HEIGHT + 12 }}
                                />
                            ) : null}
                            <PressableScale
                                className="items-center"
                                scaleTo={PRESSED_SCALE}
                                hasTapFeedback
                                onPress={() => openTab(id)}
                                accessibilityRole="tab"
                                accessibilityState={{ selected: isSelected }}
                                accessibilityLabel={label}
                                testID={`tab-${id}`}
                            >
                                <View className="justify-end" style={{ height: selectedIconSize }}>
                                    <ArtPicture artName={icon} size={isSelected ? selectedIconSize : iconSize} />
                                </View>
                                <View className="justify-center" style={{ height: TAB_LABEL_HEIGHT }}>
                                    <OutlinedText
                                        text={label}
                                        fontSize={labelFontSize}
                                        maxFontSizeMultiplier={LABEL_MAX_FONT_SCALE}
                                        color={isSelected ? SELECTED_LABEL_COLOR : undefined}
                                    />
                                </View>
                            </PressableScale>
                        </View>
                    );
                })}
            </View>
        </View>
    );
};
