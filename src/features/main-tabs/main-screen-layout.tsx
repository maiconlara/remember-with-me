import type { ReactNode } from "react";

import { type LayoutChangeEvent, ScrollView, View } from "react-native";

import { ART } from "@/shared/art";
import { PaintedBackground } from "@/shared/components";

import { PlayerStatusHeader } from "@/features/rewards";

import { MainTabBar, type TMainScreenTabId } from "./main-tab-bar";

interface IMainScreenLayoutProps {
    screenTab: TMainScreenTabId;
    children: ReactNode;
    onContentAreaHeightChange?: (height: number) => void;
}

const CONTENT_PADDING_TOP = 16;
const CONTENT_PADDING_BOTTOM = 18;

/**
 * Frame of the main screens other than the home: the painted park, the level
 * and the peanuts on top, the content, which scrolls when it does not fit, and
 * the bar with the tabs.
 *
 * @param onContentAreaHeightChange - Receives the height the content can use
 *             without scrolling, whenever it changes.
 */
export const MainScreenLayout = ({ screenTab, children, onContentAreaHeightChange }: IMainScreenLayoutProps) => {
    const reportContentAreaHeight = (event: LayoutChangeEvent) =>
        onContentAreaHeightChange?.(event.nativeEvent.layout.height - CONTENT_PADDING_TOP - CONTENT_PADDING_BOTTOM);

    return (
        <PaintedBackground source={ART.scenePark}>
            <PlayerStatusHeader />

            <ScrollView
                className="flex-1"
                contentContainerStyle={{
                    flexGrow: 1,
                    paddingHorizontal: 16,
                    paddingTop: CONTENT_PADDING_TOP,
                    paddingBottom: CONTENT_PADDING_BOTTOM,
                }}
                showsVerticalScrollIndicator={false}
                onLayout={reportContentAreaHeight}
            >
                <View className="w-full max-w-[728px] flex-1 self-center">{children}</View>
            </ScrollView>

            <MainTabBar screenTab={screenTab} />
        </PaintedBackground>
    );
};
