import { View } from "react-native";

import { BundledImage } from "@/shared/components";
import { type IOutfitItem, type IOutfitPicture, type TWornOutfit, getOutfitItem } from "@/shared/outfits";

import type { IWearingPlaces } from "./mascot-poses";

interface IWornOutfitProps {
    outfit: TWornOutfit;
    places: IWearingPlaces;
    pictureWidth: number;
}

interface IOutfitPieceProps {
    piece: IOutfitPicture;
    slot: IOutfitItem["slot"];
    places: IWearingPlaces;
    pictureWidth: number;
}

const toRadians = (degrees: number) => (degrees * Math.PI) / 180;
const toDegrees = (radians: number) => (radians * 180) / Math.PI;

const getFittingPlace = (slot: IOutfitItem["slot"], { head, eyes, neck }: IWearingPlaces) => {
    if (slot === "hat") return head;
    if (slot === "neck") return neck;

    const [leftEye, rightEye] = eyes;
    const eyesDistanceX = rightEye.x - leftEye.x;
    const eyesDistanceY = rightEye.y - leftEye.y;

    return {
        x: (leftEye.x + rightEye.x) / 2,
        y: (leftEye.y + rightEye.y) / 2,
        width: Math.hypot(eyesDistanceX, eyesDistanceY),
        angle: toDegrees(Math.atan2(eyesDistanceY, eyesDistanceX)),
    };
};

const OutfitPiece = ({ piece, slot, places, pictureWidth }: IOutfitPieceProps) => {
    const { picture, aspectRatio, anchor, widthRatio, rise } = piece;
    const place = getFittingPlace(slot, places);
    const width = place.width * widthRatio * pictureWidth;
    const height = width / aspectRatio;
    const riseLength = rise * place.width;
    const anchorX = (place.x - riseLength * Math.sin(toRadians(place.angle))) * pictureWidth;
    const anchorY = (place.y + riseLength * Math.cos(toRadians(place.angle))) * pictureWidth;

    return (
        <BundledImage
            source={picture}
            contentFit="contain"
            accessible={false}
            style={{
                position: "absolute",
                left: anchorX - anchor.x * width,
                top: anchorY - anchor.y * height,
                width,
                height,
                transformOrigin: `${anchor.x * 100}% ${anchor.y * 100}%`,
                transform: [{ rotate: `${place.angle}deg` }],
            }}
        />
    );
};

/**
 * Part of the clothes that shows behind the elephant, such as the fabric of a
 * cape. It goes before the picture of the elephant.
 */
export const OutfitBehindBody = ({ outfit, places, pictureWidth }: IWornOutfitProps) => {
    const behindBody = outfit.neck ? getOutfitItem(outfit.neck).behindBody : undefined;
    if (!behindBody || !places.showsBack) return null;

    return (
        <View className="absolute left-0 top-0" pointerEvents="none">
            <OutfitPiece piece={behindBody} slot="neck" places={places} pictureWidth={pictureWidth} />
        </View>
    );
};

/**
 * Accessories laid over a picture of the elephant. Each one is a single
 * picture placed by the measures of the pose, so a new pose or a new elephant
 * only needs new measures. The clothes go under the head and the trunk, which
 * are drawn again over them.
 */
export const OutfitOverBody = ({ outfit, places, pictureWidth }: IWornOutfitProps) => {
    const { front } = places;

    return (
        <View className="absolute left-0 top-0" pointerEvents="none">
            {outfit.neck ? (
                <>
                    <OutfitPiece
                        piece={getOutfitItem(outfit.neck)}
                        slot="neck"
                        places={places}
                        pictureWidth={pictureWidth}
                    />
                    <BundledImage
                        source={front.picture}
                        contentFit="fill"
                        accessible={false}
                        style={{
                            position: "absolute",
                            left: front.left * pictureWidth,
                            top: front.top * pictureWidth,
                            width: front.width * pictureWidth,
                            height: front.height * pictureWidth,
                        }}
                    />
                </>
            ) : null}
            {outfit.glasses ? (
                <OutfitPiece
                    piece={getOutfitItem(outfit.glasses)}
                    slot="glasses"
                    places={places}
                    pictureWidth={pictureWidth}
                />
            ) : null}
            {outfit.hat ? (
                <OutfitPiece piece={getOutfitItem(outfit.hat)} slot="hat" places={places} pictureWidth={pictureWidth} />
            ) : null}
        </View>
    );
};
