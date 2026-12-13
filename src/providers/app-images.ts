import { ART } from "@/shared/art";
import { ILLUSTRATIONS } from "@/shared/illustrations";

import { FACE_PHOTOS } from "@/features/games/names/face-photos";

export const LOADING_SCREEN_IMAGES: number[] = [ART.homeBackground, ART.pageBackground, ART.logo];

export const SCREEN_IMAGES: number[] = Object.values(ART);

export const GAME_IMAGES: number[] = [...Object.values(ILLUSTRATIONS), ...FACE_PHOTOS.female, ...FACE_PHOTOS.male];
