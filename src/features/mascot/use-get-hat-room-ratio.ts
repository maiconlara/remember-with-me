import { getOutfitItem } from "@/shared/outfits";

import { useGetOutfits } from "@/services";

import { MASCOT_POSES, type TMascotPose } from "./mascot-poses";

/**
 * How much the hat the elephant wears goes over the top of its picture, as a
 * share of the size of the picture. Zero without a hat.
 */
export const useGetHatRoomRatio = (pose: TMascotPose): number => {
    const { wornOutfit } = useGetOutfits();
    if (!wornOutfit.hat) return 0;

    const { anchor, aspectRatio, rise, widthRatio } = getOutfitItem(wornOutfit.hat);
    const { head } = MASCOT_POSES[pose].places;
    const heightOverForehead = head.width * ((widthRatio / aspectRatio) * anchor.y - rise);

    return Math.max(heightOverForehead - head.y, 0);
};
