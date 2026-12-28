import { Text, View } from "react-native";

import { ArtPicture, WoodenFrame } from "@/shared/components";
import { Button } from "@/shared/components/ui";
import type { IOutfitItem } from "@/shared/outfits";
import { cn } from "@/shared/utils";

import type { TShopItemState } from "./shop-item-card";

interface ISelectedItemBoardProps {
    item: IOutfitItem;
    state: TShopItemState;
    missingPeanuts: number;
    buttonHeight: number;
    onBuy: () => void;
    onWear: () => void;
    onTakeOff: () => void;
    onEarnPeanuts: () => void;
}

const PEANUT_SIZE = 32;
const SMALL_PEANUT_SIZE = 26;
const TEXT_MAX_FONT_SCALE = 1.2;

/**
 * Beside the elephant, the name of the accessory it is trying on, what it
 * costs or how many peanuts are still missing, and the button to buy it or,
 * when the peanuts are not enough, to go and earn more. A bought accessory can
 * be put on or taken off instead.
 */
export const SelectedItemBoard = ({
    item,
    state,
    missingPeanuts,
    buttonHeight,
    onBuy,
    onWear,
    onTakeOff,
    onEarnPeanuts,
}: ISelectedItemBoardProps) => {
    const isForSale = state === "forSale";
    const canBuy = isForSale && missingPeanuts === 0;

    return (
        <View className="gap-2">
            <WoodenFrame size="board" paperStyle={{ paddingHorizontal: 4, paddingTop: 11, paddingBottom: 7, gap: 3 }}>
                <Text
                    className="text-center font-display text-[21px] leading-6 text-outline"
                    maxFontSizeMultiplier={TEXT_MAX_FONT_SCALE}
                >
                    {item.name}
                </Text>
                {isForSale ? (
                    <View className="flex-row items-center justify-center gap-1">
                        {canBuy ? <ArtPicture artName="peanut" size={PEANUT_SIZE} /> : null}
                        <Text
                            className={cn("font-display leading-8 text-outline", canBuy ? "text-2xl" : "text-lg")}
                            maxFontSizeMultiplier={TEXT_MAX_FONT_SCALE}
                            numberOfLines={1}
                        >
                            {canBuy ? item.price : `Faltam ${missingPeanuts}`}
                        </Text>
                        {canBuy ? null : <ArtPicture artName="peanut" size={SMALL_PEANUT_SIZE} />}
                    </View>
                ) : null}
            </WoodenFrame>

            {canBuy ? (
                <Button height={buttonHeight} onPress={onBuy} testID="shop-buy">
                    Comprar
                </Button>
            ) : null}
            {isForSale && !canBuy ? (
                <Button height={buttonHeight} variant="outline" canWrapLabel onPress={onEarnPeanuts} testID="shop-earn">
                    Ganhar amendoins
                </Button>
            ) : null}
            {state === "owned" ? (
                <Button height={buttonHeight} onPress={onWear} testID="shop-wear">
                    Usar
                </Button>
            ) : null}
            {state === "worn" ? (
                <Button height={buttonHeight} variant="outline" onPress={onTakeOff} testID="shop-take-off">
                    Remover
                </Button>
            ) : null}
        </View>
    );
};
