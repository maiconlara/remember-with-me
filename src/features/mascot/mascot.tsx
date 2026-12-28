import { View } from "react-native";

import { ArtPicture } from "@/shared/components";
import type { TWornOutfit } from "@/shared/outfits";

import { useGetOutfits } from "@/services";

import { MASCOT_POSES, type TMascotPose } from "./mascot-poses";
import { OutfitBehindBody, OutfitOverBody } from "./worn-outfit";

export interface IMascotProps {
    pose: TMascotPose;
    size: number;
    triedOutfit?: TWornOutfit;
}

/**
 * The elephant in one of its poses, dressed with what the player chose in the
 * shop. Tall hats go over the top of the picture.
 *
 * @param triedOutfit - Shows these accessories instead of the chosen ones.
 */
export const Mascot = ({ pose, size, triedOutfit }: IMascotProps) => {
    const { wornOutfit } = useGetOutfits();
    const outfit = triedOutfit ?? wornOutfit;
    const { artName, places } = MASCOT_POSES[pose];

    return (
        <View style={{ width: size, height: size }}>
            <OutfitBehindBody outfit={outfit} places={places} pictureWidth={size} />
            <ArtPicture artName={artName} size={size} />
            <OutfitOverBody outfit={outfit} places={places} pictureWidth={size} />
        </View>
    );
};
