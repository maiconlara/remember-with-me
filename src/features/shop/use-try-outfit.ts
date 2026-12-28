import { useState } from "react";

import { type TOutfitItemId, type TOutfitSlot, type TWornOutfit, getOutfitItem } from "@/shared/outfits";

import { useGetOutfits } from "@/services";

/**
 * Look the player puts together in the shop: what the elephant already wears,
 * with the accessories being tried on in their places. Trying a hat keeps the
 * glasses and the clothes that were being tried, and nothing is saved until an
 * accessory is bought or put on.
 */
export const useTryOutfit = () => {
    const { wornOutfit } = useGetOutfits();
    const [triedOutfit, setTriedOutfit] = useState<TWornOutfit>({});

    const tryItem = (itemId: TOutfitItemId) =>
        setTriedOutfit((triedPieces) => ({ ...triedPieces, [getOutfitItem(itemId).slot]: itemId }));

    const stopTrying = (slot: TOutfitSlot) =>
        setTriedOutfit(({ [slot]: _stoppedItemId, ...otherPieces }) => otherPieces);

    return { shownOutfit: { ...wornOutfit, ...triedOutfit }, tryItem, stopTrying };
};
