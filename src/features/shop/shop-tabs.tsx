import { Text, View } from "react-native";

import { PressableDepth } from "@/shared/components";
import type { TOutfitSlot } from "@/shared/outfits";
import { cn } from "@/shared/utils";

interface IShopTabsProps {
    selectedSlot: TOutfitSlot;
    isTryingSlot: (slot: TOutfitSlot) => boolean;
    onSelectSlot: (slot: TOutfitSlot) => void;
}

const TAB_RADIUS = 16;
const TAB_FACE_HEIGHT = 42;
const TAB_DEPTH = 4;
const TEXT_MAX_FONT_SCALE = 1.15;

export const SHOP_TABS_HEIGHT = TAB_FACE_HEIGHT + TAB_DEPTH;

const SHOP_TABS: readonly { slot: TOutfitSlot; label: string }[] = [
    { slot: "hat", label: "Chapéus" },
    { slot: "glasses", label: "Óculos" },
    { slot: "neck", label: "Roupas" },
];

/**
 * Buttons at the top of the shelf that change which kind of accessory it shows.
 * A golden dot marks the kinds with something the elephant is only trying on,
 * so the player finds what is left to buy.
 */
export const ShopTabs = ({ selectedSlot, isTryingSlot, onSelectSlot }: IShopTabsProps) => (
    <View className="flex-row gap-1.5">
        {SHOP_TABS.map(({ slot, label }) => {
            const isSelected = slot === selectedSlot;
            const isTrying = isTryingSlot(slot);

            return (
                <PressableDepth
                    key={slot}
                    onPress={() => onSelectSlot(slot)}
                    hasTapFeedback
                    isSelected={isSelected}
                    accessibilityLabel={isTrying ? `${label}, provando um item` : label}
                    radius={TAB_RADIUS}
                    depth={TAB_DEPTH}
                    className="flex-1"
                    faceClassName={cn(
                        "items-center justify-center border-[3px] border-outline",
                        isSelected ? "bg-jade" : "bg-[#FFF4DC]",
                    )}
                    faceStyle={{ height: TAB_FACE_HEIGHT }}
                    edgeClassName={cn("border-[3px] border-outline", isSelected ? "bg-jade-deep" : "bg-[#E0C08E]")}
                    testID={`shop-tab-${slot}`}
                >
                    <Text
                        className={cn("font-display text-base leading-6", isSelected ? "text-white" : "text-outline")}
                        maxFontSizeMultiplier={TEXT_MAX_FONT_SCALE}
                        numberOfLines={1}
                    >
                        {label}
                    </Text>
                    {isTrying ? (
                        <View className="absolute -right-1.5 -top-1.5 h-4 w-4 rounded-full border-2 border-outline bg-sunny" />
                    ) : null}
                </PressableDepth>
            );
        })}
    </View>
);
