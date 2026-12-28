import {
    STARTING_OUTFIT,
    type TOutfitItemId,
    type TOutfitSlot,
    getOutfitItem,
    keepOwnedPieces,
} from "@/shared/outfits";

import { readJson, updateJson } from "./json-store";
import { STORAGE_KEYS } from "./keys";

export const NO_SAVED_OUTFITS: TSavedOutfits = {
    purchasesByItem: {},
    wornOutfit: STARTING_OUTFIT,
    wornOutfitUpdatedAt: 0,
};

export const getSavedOutfits = async (): Promise<TSavedOutfits> => {
    const savedOutfits = await readJson(STORAGE_KEYS.OUTFITS, NO_SAVED_OUTFITS);
    return { ...savedOutfits, wornOutfit: keepOwnedPieces(savedOutfits.wornOutfit, savedOutfits.purchasesByItem) };
};

/**
 * Saves a new accessory and puts it on the elephant. Buying it again changes
 * neither the price paid nor the date.
 */
export const buyOutfitItem = (itemId: TOutfitItemId): Promise<TSavedOutfits> => {
    const { price, slot } = getOutfitItem(itemId);
    const boughtAt = Date.now();

    return updateJson(STORAGE_KEYS.OUTFITS, NO_SAVED_OUTFITS, ({ purchasesByItem, wornOutfit }) => ({
        purchasesByItem: {
            ...purchasesByItem,
            [itemId]: purchasesByItem[itemId] ?? { paidPeanuts: price, boughtAt },
        },
        wornOutfit: { ...wornOutfit, [slot]: itemId },
        wornOutfitUpdatedAt: boughtAt,
    }));
};

export const wearOutfitItem = (itemId: TOutfitItemId): Promise<TSavedOutfits> =>
    updateJson(STORAGE_KEYS.OUTFITS, NO_SAVED_OUTFITS, (savedOutfits) => ({
        ...savedOutfits,
        wornOutfit: { ...savedOutfits.wornOutfit, [getOutfitItem(itemId).slot]: itemId },
        wornOutfitUpdatedAt: Date.now(),
    }));

export const takeOffOutfitItem = (slot: TOutfitSlot): Promise<TSavedOutfits> =>
    updateJson(STORAGE_KEYS.OUTFITS, NO_SAVED_OUTFITS, (savedOutfits) => {
        const { [slot]: _removedItemId, ...otherPieces } = savedOutfits.wornOutfit;
        return { ...savedOutfits, wornOutfit: otherPieces, wornOutfitUpdatedAt: Date.now() };
    });
