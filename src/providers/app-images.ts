import { ART } from "@/shared/art";
import { ILLUSTRATIONS } from "@/shared/illustrations";
import { OUTFIT_ITEMS } from "@/shared/outfits";

import { FACE_PHOTOS } from "@/features/games/names/face-photos";
import { HOW_TO_PLAY_IMAGES } from "@/features/games/shared";
import { HOME_SCENE_PLACES, MASCOT_FRONT_IMAGES } from "@/features/mascot";

export const LOADING_SCREEN_IMAGES: number[] = [
    ART.homeBackground,
    ART.pageBackground,
    ART.logo,
    HOME_SCENE_PLACES.front.picture,
];

export const SCREEN_IMAGES: number[] = [...Object.values(ART), ...MASCOT_FRONT_IMAGES, ...HOW_TO_PLAY_IMAGES];

export const GAME_IMAGES: number[] = [
    ...OUTFIT_ITEMS.map(({ picture }) => picture),
    ...Object.values(ILLUSTRATIONS),
    ...FACE_PHOTOS.female,
    ...FACE_PHOTOS.male,
];
