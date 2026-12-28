import { Text, View } from "react-native";

import { Check, X } from "lucide-react-native";

import { ArtPicture, BundledImage, PressableDepth } from "@/shared/components";
import type { IOutfitItem } from "@/shared/outfits";
import { cn, colors } from "@/shared/utils";

export type TShopItemState = "forSale" | "owned" | "worn";

interface IShopItemCardProps {
    item: IOutfitItem;
    state: TShopItemState;
    isSelected: boolean;
    width: number;
    pictureRoomHeight: number;
    onSelect: () => void;
}

const CARD_RADIUS = 20;
const CARD_DEPTH = 5;
const LARGEST_PICTURE_WIDTH = 150;
const PEANUT_SIZE = 26;
const BADGE_ICON_SIZE = 16;
const TEXT_MAX_FONT_SCALE = 1.15;

/** Height of the card without the room for the picture. */
export const SHOP_CARD_BASE_HEIGHT = 45;

/**
 * Card of an accessory on the shelf: its picture and, under it, the price in
 * peanuts or that it was already bought. Touching the card puts the accessory
 * on the elephant to see how it looks. A check marks the one the elephant
 * wears, and a cross the one it is only trying on, which another touch takes
 * off.
 */
export const ShopItemCard = ({ item, state, isSelected, width, pictureRoomHeight, onSelect }: IShopItemCardProps) => {
    const { picture, aspectRatio } = item.shelfPicture ?? item;
    const pictureWidth = Math.min(width + 6, LARGEST_PICTURE_WIDTH, pictureRoomHeight * 1.16 * aspectRatio);
    const stateLabel = {
        forSale: `${item.price} amendoins`,
        owned: "adquirido",
        worn: "adquirido, usando agora",
    }[state];
    const isOnlyTrying = isSelected && state !== "worn";

    return (
        <PressableDepth
            onPress={onSelect}
            hasTapFeedback
            isSelected={isSelected}
            accessibilityLabel={`${item.name}, ${stateLabel}${isOnlyTrying ? ", provando agora" : ""}`}
            radius={CARD_RADIUS}
            depth={CARD_DEPTH}
            style={{ width }}
            faceClassName={cn(
                "items-center overflow-hidden border-[3px] border-outline",
                isSelected ? "bg-sunny" : "bg-[#FFF4DC]",
            )}
            edgeClassName={cn("border-[3px] border-outline", isSelected ? "bg-[#B75F26]" : "bg-[#E0C08E]")}
            testID={`shop-item-${item.id}`}
        >
            <View className="items-center justify-center" style={{ height: pictureRoomHeight }}>
                <BundledImage
                    source={picture}
                    contentFit="contain"
                    accessible={false}
                    style={{ width: pictureWidth, height: pictureWidth / aspectRatio }}
                />
            </View>
            <View
                className={cn(
                    "h-[34px] flex-row items-center justify-center gap-0.5 self-stretch border-t-[3px] border-outline",
                    state === "forSale" ? "bg-white" : "bg-jade-soft",
                )}
            >
                {state === "forSale" ? (
                    <>
                        <ArtPicture artName="peanut" size={PEANUT_SIZE} />
                        <Text
                            className="font-display text-[19px] leading-6 text-outline"
                            maxFontSizeMultiplier={TEXT_MAX_FONT_SCALE}
                            numberOfLines={1}
                        >
                            {item.price}
                        </Text>
                    </>
                ) : (
                    <Text
                        className="font-display text-[15px] leading-5 text-jade-deep"
                        maxFontSizeMultiplier={1}
                        numberOfLines={1}
                    >
                        Adquirido
                    </Text>
                )}
            </View>
            {state === "worn" ? (
                <View className="absolute right-1 top-1 h-7 w-7 items-center justify-center rounded-full border-2 border-outline bg-leaf">
                    <Check size={BADGE_ICON_SIZE} strokeWidth={4} color="#FFFFFF" />
                </View>
            ) : null}
            {isOnlyTrying ? (
                <View className="absolute right-1 top-1 h-7 w-7 items-center justify-center rounded-full border-2 border-outline bg-white">
                    <X size={BADGE_ICON_SIZE} strokeWidth={4} color={colors.outline} />
                </View>
            ) : null}
        </PressableDepth>
    );
};
