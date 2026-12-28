/**
 * What an accessory of the shop cost and when it was bought (milliseconds
 * since 1970).
 */
type TOutfitPurchase = { paidPeanuts: number; boughtAt: number };

type TPurchasesByItem = Partial<Record<import("@/shared/outfits").TOutfitItemId, TOutfitPurchase>>;

/**
 * Accessories of the elephant: the bought ones and what it wears now. The
 * peanuts left are always what was earned minus what was paid, so nothing is
 * ever taken from the rewards. `wornOutfitUpdatedAt` is when the player last
 * changed what it wears (0 when never).
 */
type TSavedOutfits = {
    purchasesByItem: TPurchasesByItem;
    wornOutfit: import("@/shared/outfits").TWornOutfit;
    wornOutfitUpdatedAt: number;
};
