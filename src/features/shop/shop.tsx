import { useState } from "react";

import { type LayoutChangeEvent, ScrollView, Text, View, useWindowDimensions } from "react-native";

import { useRouter } from "expo-router";

import Svg, { Path } from "react-native-svg";

import { ART } from "@/shared/art";
import { BundledImage, Confetti, PaintedBackground, WOODEN_BOARD_BORDER, WoodenFrame } from "@/shared/components";
import { getGridCellWidth, useContentWidth } from "@/shared/hooks";
import { OUTFIT_ITEMS, type TOutfitItemId, type TOutfitSlot, getOutfitItem, isOutfitItemOwned } from "@/shared/outfits";
import { colors } from "@/shared/utils";

import {
    useBuyOutfitItem,
    useGetOutfits,
    useGetPeanutBalance,
    useTakeOffOutfitItem,
    useWearOutfitItem,
} from "@/services";

import { MainTabBar } from "@/features/main-tabs";
import { BreathingMascot } from "@/features/mascot";
import { PlayerStatusHeader } from "@/features/rewards";

import { SelectedItemBoard } from "./selected-item-board";
import { SHOP_CARD_BASE_HEIGHT, ShopItemCard, type TShopItemState } from "./shop-item-card";
import { SHOP_TABS_HEIGHT, ShopTabs } from "./shop-tabs";
import { useTryOutfit } from "./use-try-outfit";

const MAX_SHOP_WIDTH = 560;
const COLUMNS = 3;
const ROWS_IN_SIGHT = 2.5;
const CARD_GAP = 8;
const MAX_CARD_WIDTH = 160;
const SHELF_PADDING = 10;
const SHELF_PADDING_BOTTOM = 8;
const FRAME_SHADOW_HEIGHT = 6;
const AWNING_ASPECT_RATIO = 1100 / 154;
const AWNING_SIDE_REACH = 6;
const AWNING_OVER_PAPER = 12;
const FEET_BEHIND_AWNING = 9;
const MIN_PICTURE_ROOM_HEIGHT = 54;
const MAX_PICTURE_ROOM_HEIGHT = 96;
const MASCOT_HEIGHT_RATIO = 0.232;
const MIN_MASCOT_SIZE = 140;
const MAX_MASCOT_SIZE = 230;
const HAT_ROOM_RATIO = 0.3;
const MIN_STAGE_HEIGHT = 208;
const BUTTON_HEIGHT = 60;
const SHORT_SCREEN_BUTTON_HEIGHT = 52;
const SHORT_SCREEN_HEIGHT = 700;
const TAIL_WIDTH = 16;
const TAIL_HEIGHT = 24;

/**
 * Shop of the elephant. Touching an accessory puts it on the elephant right
 * away, before spending anything, and touching it again takes it off. A hat,
 * glasses and clothes stay on together, so the player puts a look together and
 * buys only the pieces they want. The shelf shows one kind at a time, and the
 * board is about the accessory of that kind the elephant has on. The shelf
 * always cuts a row in half, so it is clear that there is more below.
 */
export const Shop = () => {
    const router = useRouter();
    const { height: windowHeight } = useWindowDimensions();
    const contentWidth = Math.min(useContentWidth(), MAX_SHOP_WIDTH);
    const peanutBalance = useGetPeanutBalance();
    const { purchasesByItem, wornOutfit } = useGetOutfits();
    const { shownOutfit, tryItem, stopTrying } = useTryOutfit();
    const buyOutfitItem = useBuyOutfitItem();
    const wearOutfitItem = useWearOutfitItem();
    const takeOffOutfitItem = useTakeOffOutfitItem();
    const [shownSlot, setShownSlot] = useState<TOutfitSlot>("hat");
    const [shelfHeight, setShelfHeight] = useState<number | null>(null);
    const [celebratedItemId, setCelebratedItemId] = useState<TOutfitItemId | null>(null);

    const shownItemId = shownOutfit[shownSlot];
    const shownItem = shownItemId ? getOutfitItem(shownItemId) : null;
    const isCelebrating = celebratedItemId !== null && celebratedItemId === shownItemId;
    const mascotSize = Math.min(Math.max(windowHeight * MASCOT_HEIGHT_RATIO, MIN_MASCOT_SIZE), MAX_MASCOT_SIZE);
    const stageHeight = Math.max(mascotSize * (1 + HAT_ROOM_RATIO), MIN_STAGE_HEIGHT);

    const awningWidth = contentWidth + AWNING_SIDE_REACH * 2;
    const awningHeight = awningWidth / AWNING_ASPECT_RATIO;
    const awningRise = awningHeight - WOODEN_BOARD_BORDER - AWNING_OVER_PAPER;
    const cardWidth = getGridCellWidth(
        contentWidth - (WOODEN_BOARD_BORDER + SHELF_PADDING) * 2,
        COLUMNS,
        CARD_GAP,
        MAX_CARD_WIDTH,
    );
    const shelfPaddingTop = AWNING_OVER_PAPER + CARD_GAP;
    const cardsHeight =
        (shelfHeight ?? 0) -
        awningRise -
        WOODEN_BOARD_BORDER * 2 -
        FRAME_SHADOW_HEIGHT -
        shelfPaddingTop -
        SHOP_TABS_HEIGHT -
        CARD_GAP;
    const pictureRoomHeight = Math.min(
        Math.max(
            Math.floor((cardsHeight - CARD_GAP * Math.floor(ROWS_IN_SIGHT)) / ROWS_IN_SIGHT) - SHOP_CARD_BASE_HEIGHT,
            MIN_PICTURE_ROOM_HEIGHT,
        ),
        MAX_PICTURE_ROOM_HEIGHT,
    );

    const storeShelfHeight = (event: LayoutChangeEvent) => setShelfHeight(event.nativeEvent.layout.height);

    const getItemState = (itemId: TOutfitItemId): TShopItemState => {
        if (!isOutfitItemOwned(itemId, purchasesByItem)) return "forSale";
        return wornOutfit[getOutfitItem(itemId).slot] === itemId ? "worn" : "owned";
    };

    const isTryingSlot = (slot: TOutfitSlot): boolean => shownOutfit[slot] !== wornOutfit[slot];

    const showSlot = (slot: TOutfitSlot) => {
        setShownSlot(slot);
        setCelebratedItemId(null);
    };

    const touchItem = (itemId: TOutfitItemId) => {
        setCelebratedItemId(null);
        if (itemId === shownItemId) stopTrying(shownSlot);
        else tryItem(itemId);
    };

    const buyShownItem = (itemId: TOutfitItemId) => {
        setCelebratedItemId(itemId);
        buyOutfitItem.mutate(itemId);
    };

    return (
        <PaintedBackground source={ART.scenePark}>
            <PlayerStatusHeader />

            <View className="flex-1 self-center pb-2" style={{ width: contentWidth }}>
                <View
                    className="flex-row items-center"
                    style={{ height: stageHeight, marginBottom: -FEET_BEHIND_AWNING }}
                >
                    <View className="justify-end self-stretch" style={{ width: mascotSize }}>
                        <BreathingMascot
                            pose={isCelebrating ? "cheering" : "waving"}
                            size={mascotSize}
                            triedOutfit={shownOutfit}
                        />
                    </View>

                    <View className="-ml-1 flex-1">
                        {shownItem ? (
                            <SelectedItemBoard
                                item={shownItem}
                                state={getItemState(shownItem.id)}
                                missingPeanuts={Math.max(shownItem.price - peanutBalance, 0)}
                                buttonHeight={
                                    windowHeight < SHORT_SCREEN_HEIGHT ? SHORT_SCREEN_BUTTON_HEIGHT : BUTTON_HEIGHT
                                }
                                onBuy={() => buyShownItem(shownItem.id)}
                                onWear={() => wearOutfitItem.mutate(shownItem.id)}
                                onTakeOff={() => {
                                    stopTrying(shownSlot);
                                    takeOffOutfitItem.mutate(shownSlot);
                                }}
                                onEarnPeanuts={() => router.navigate("/games")}
                            />
                        ) : (
                            <View className="ml-3">
                                <View className="rounded-[20px] border-[3px] border-outline bg-white px-3 py-3">
                                    <Text
                                        className="font-semibold text-lg leading-6 text-outline"
                                        maxFontSizeMultiplier={1.2}
                                    >
                                        Toque em um item para eu provar!
                                    </Text>
                                </View>
                                <View
                                    className="absolute"
                                    style={{ left: 3 - TAIL_WIDTH, top: "50%", marginTop: -TAIL_HEIGHT / 2 }}
                                >
                                    <Svg width={TAIL_WIDTH + 1} height={TAIL_HEIGHT}>
                                        <Path
                                            d={`M${TAIL_WIDTH + 1} 1.5L3 ${TAIL_HEIGHT / 2}L${TAIL_WIDTH + 1} ${TAIL_HEIGHT - 1.5}`}
                                            fill="#FFFFFF"
                                            stroke={colors.outline}
                                            strokeWidth={3}
                                            strokeLinejoin="round"
                                        />
                                    </Svg>
                                </View>
                            </View>
                        )}
                    </View>
                </View>

                <View className="flex-1" onLayout={storeShelfHeight} style={{ paddingTop: awningRise }}>
                    <WoodenFrame size="board" paperStyle={{ paddingHorizontal: SHELF_PADDING }}>
                        <View style={{ paddingTop: shelfPaddingTop, paddingBottom: CARD_GAP }}>
                            <ShopTabs selectedSlot={shownSlot} isTryingSlot={isTryingSlot} onSelectSlot={showSlot} />
                        </View>
                        <ScrollView
                            key={shownSlot}
                            className="shrink"
                            contentContainerStyle={{
                                flexDirection: "row",
                                flexWrap: "wrap",
                                justifyContent: "center",
                                gap: CARD_GAP,
                                paddingBottom: SHELF_PADDING_BOTTOM,
                            }}
                            showsVerticalScrollIndicator={false}
                        >
                            {OUTFIT_ITEMS.filter(({ slot }) => slot === shownSlot).map((item) => (
                                <ShopItemCard
                                    key={item.id}
                                    item={item}
                                    state={getItemState(item.id)}
                                    isSelected={item.id === shownItemId}
                                    width={cardWidth}
                                    pictureRoomHeight={pictureRoomHeight}
                                    onSelect={() => touchItem(item.id)}
                                />
                            ))}
                        </ScrollView>
                    </WoodenFrame>
                    <BundledImage
                        source={ART.shopAwning}
                        contentFit="fill"
                        accessible={false}
                        pointerEvents="none"
                        style={{
                            position: "absolute",
                            top: 0,
                            left: -AWNING_SIDE_REACH,
                            width: awningWidth,
                            height: awningHeight,
                        }}
                    />
                </View>
            </View>

            <MainTabBar screenTab="shop" />
            {isCelebrating ? <Confetti /> : null}
        </PaintedBackground>
    );
};
