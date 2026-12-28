import { Text, View } from "react-native";

import { cn } from "@/shared/utils";

import { LetteringText } from "../lettering-text";
import { PressableDepth } from "../pressable-depth";

interface ISegmentedTab<TTabId extends string> {
    id: TTabId;
    label: string;
}

interface ISegmentedTabsProps<TTabId extends string> {
    tabs: readonly ISegmentedTab<TTabId>[];
    selectedTabId: TTabId;
    onSelectTab: (tabId: TTabId) => void;
    testIDPrefix: string;
}

const TAB_HEIGHT = 50;
const TAB_RADIUS = 18;
const TAB_DEPTH = 4;
const LABEL_FONT_SIZE = 20;
const LABEL_MAX_FONT_SCALE = 1.2;

/**
 * Buttons side by side that switch between the parts of a screen. The chosen
 * one is green, like the main buttons, and the others are cream.
 */
export const SegmentedTabs = <TTabId extends string>({
    tabs,
    selectedTabId,
    onSelectTab,
    testIDPrefix,
}: ISegmentedTabsProps<TTabId>) => (
    <View className="w-full flex-row gap-2.5">
        {tabs.map(({ id, label }) => {
            const isSelected = id === selectedTabId;

            return (
                <PressableDepth
                    key={id}
                    onPress={() => onSelectTab(id)}
                    hasTapFeedback
                    isSelected={isSelected}
                    accessibilityLabel={label}
                    radius={TAB_RADIUS}
                    depth={TAB_DEPTH}
                    className="flex-1"
                    faceClassName={cn(
                        "items-center justify-center border-[3px] border-outline px-2",
                        isSelected ? "bg-jade" : "bg-[#FFF4DC]",
                    )}
                    faceStyle={{ height: TAB_HEIGHT }}
                    edgeClassName={cn("border-[3px] border-outline", isSelected ? "bg-jade-deep" : "bg-[#E0C08E]")}
                    testID={`${testIDPrefix}-${id}`}
                >
                    {isSelected ? (
                        <LetteringText
                            text={label}
                            largestFontSize={LABEL_FONT_SIZE}
                            maxFontScale={LABEL_MAX_FONT_SCALE}
                            shade="cream"
                        />
                    ) : (
                        <Text
                            className="font-display text-outline"
                            style={{ fontSize: LABEL_FONT_SIZE }}
                            numberOfLines={1}
                            maxFontSizeMultiplier={LABEL_MAX_FONT_SCALE}
                        >
                            {label}
                        </Text>
                    )}
                </PressableDepth>
            );
        })}
    </View>
);
