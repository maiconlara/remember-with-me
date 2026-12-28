import { useMutation, useQuery } from "@tanstack/react-query";

import {
    NO_SAVED_OUTFITS,
    QUERY_KEYS,
    buyOutfitItem,
    getSavedOutfits,
    preloadBundledImages,
    queryClient,
    requestCloudSync,
    takeOffOutfitItem,
    wearOutfitItem,
} from "@/lib";

import { listOutfitPictures } from "@/shared/outfits";

import { useGetRewardTotals } from "./use-rewards";

const storeSavedOutfits = (savedOutfits: TSavedOutfits) => {
    queryClient.setQueryData(QUERY_KEYS.outfits, savedOutfits);
    void preloadBundledImages(listOutfitPictures(savedOutfits.wornOutfit));
    requestCloudSync();
};

export const useGetSavedOutfits = () => useQuery({ queryKey: QUERY_KEYS.outfits, queryFn: getSavedOutfits });

/**
 * Accessories the player has and the ones the elephant wears.
 */
export const useGetOutfits = (): TSavedOutfits => useGetSavedOutfits().data ?? NO_SAVED_OUTFITS;

/**
 * Peanuts left to spend: everything earned minus what the accessories cost.
 */
export const useGetPeanutBalance = (): number => {
    const { data: rewardTotals } = useGetRewardTotals();
    const { purchasesByItem } = useGetOutfits();
    const paidPeanuts = Object.values(purchasesByItem).reduce((total, purchase) => total + purchase.paidPeanuts, 0);

    return Math.max((rewardTotals?.peanuts ?? 0) - paidPeanuts, 0);
};

export const useBuyOutfitItem = () => useMutation({ mutationFn: buyOutfitItem, onSuccess: storeSavedOutfits });

export const useWearOutfitItem = () => useMutation({ mutationFn: wearOutfitItem, onSuccess: storeSavedOutfits });

export const useTakeOffOutfitItem = () => useMutation({ mutationFn: takeOffOutfitItem, onSuccess: storeSavedOutfits });
