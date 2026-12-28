import { OUTFIT_ITEMS, type TOutfitItemId, type TWornOutfit } from "./outfit-catalog";

/**
 * Tells whether the player has an accessory: a bought one, or one that belongs
 * to everyone. An accessory this version of the game does not know counts as
 * not owned.
 */
export const isOutfitItemOwned = (itemId: TOutfitItemId, purchasesByItem: TPurchasesByItem): boolean =>
    OUTFIT_ITEMS.some(({ id, price }) => id === itemId && (price === 0 || purchasesByItem[itemId] !== undefined));

/**
 * Takes off the accessories the player does not have, such as one worn on a
 * phone that had not heard yet that the game was reset.
 */
export const keepOwnedPieces = (wornOutfit: TWornOutfit, purchasesByItem: TPurchasesByItem): TWornOutfit =>
    Object.fromEntries(Object.entries(wornOutfit).filter(([, itemId]) => isOutfitItemOwned(itemId, purchasesByItem)));
