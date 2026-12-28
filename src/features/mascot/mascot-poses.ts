import type { TArtName } from "@/shared/art";

interface IPoint {
    x: number;
    y: number;
}

interface IFittingPlace extends IPoint {
    width: number;
    angle: number;
}

/**
 * Where the accessories go on a picture of the elephant, as shares of the
 * width of the picture: the forehead, the middle of each eye and the chin with
 * the width of the neck.
 *
 * `front` is a second picture with only what stays in front of the clothes
 * (the head with the trunk, a hand or the trophy) and the place it covers.
 */
export interface IWearingPlaces {
    head: IFittingPlace;
    eyes: readonly [IPoint, IPoint];
    neck: IFittingPlace;
    front: { picture: number; left: number; top: number; width: number; height: number };
    showsBack: boolean;
}

interface IMascotPose {
    artName: TArtName;
    places: IWearingPlaces;
}

const WHOLE_PICTURE = { left: 0, top: 0, width: 1, height: 1 };

export const MASCOT_POSES = {
    waving: {
        artName: "mascotWaving",
        places: {
            head: { x: 0.492, y: 0.15, width: 0.5, angle: -7 },
            eyes: [
                { x: 0.379, y: 0.3 },
                { x: 0.61, y: 0.271 },
            ],
            neck: { x: 0.513, y: 0.478, width: 0.287, angle: -6 },
            front: { picture: require("../../assets/art/outfits/front/mascot-waving.webp"), ...WHOLE_PICTURE },
            showsBack: true,
        },
    },
    cheering: {
        artName: "mascotCheering",
        places: {
            head: { x: 0.5, y: 0.145, width: 0.5, angle: 5 },
            eyes: [
                { x: 0.333, y: 0.271 },
                { x: 0.581, y: 0.269 },
            ],
            neck: { x: 0.472, y: 0.493, width: 0.287, angle: 0 },
            front: { picture: require("../../assets/art/outfits/front/mascot-cheering.webp"), ...WHOLE_PICTURE },
            showsBack: true,
        },
    },
    encouraging: {
        artName: "mascotEncouraging",
        places: {
            head: { x: 0.49, y: 0.145, width: 0.5, angle: 5 },
            eyes: [
                { x: 0.352, y: 0.281 },
                { x: 0.581, y: 0.281 },
            ],
            neck: { x: 0.482, y: 0.497, width: 0.287, angle: -1 },
            front: { picture: require("../../assets/art/outfits/front/mascot-encouraging.webp"), ...WHOLE_PICTURE },
            showsBack: true,
        },
    },
    trophy: {
        artName: "mascotTrophy",
        places: {
            head: { x: 0.49, y: 0.145, width: 0.5, angle: 5 },
            eyes: [
                { x: 0.348, y: 0.276 },
                { x: 0.564, y: 0.286 },
            ],
            neck: { x: 0.475, y: 0.497, width: 0.29, angle: 0 },
            front: { picture: require("../../assets/art/outfits/front/mascot-trophy.webp"), ...WHOLE_PICTURE },
            showsBack: true,
        },
    },
    pointingUp: {
        artName: "mascotPointingUp",
        places: {
            head: { x: 0.492, y: 0.155, width: 0.49, angle: -11 },
            eyes: [
                { x: 0.46, y: 0.286 },
                { x: 0.657, y: 0.231 },
            ],
            neck: { x: 0.542, y: 0.472, width: 0.273, angle: -6 },
            front: { picture: require("../../assets/art/outfits/front/mascot-pointing-up.webp"), ...WHOLE_PICTURE },
            showsBack: true,
        },
    },
    thinking: {
        artName: "mascotThinking",
        places: {
            head: { x: 0.525, y: 0.155, width: 0.49, angle: -11 },
            eyes: [
                { x: 0.488, y: 0.286 },
                { x: 0.695, y: 0.238 },
            ],
            neck: { x: 0.56, y: 0.475, width: 0.267, angle: -4 },
            front: { picture: require("../../assets/art/outfits/front/mascot-thinking.webp"), ...WHOLE_PICTURE },
            showsBack: true,
        },
    },
    walking: {
        artName: "mascotWalking",
        places: {
            head: { x: 0.565, y: 0.14, width: 0.46, angle: -3 },
            eyes: [
                { x: 0.55, y: 0.295 },
                { x: 0.748, y: 0.29 },
            ],
            neck: { x: 0.533, y: 0.482, width: 0.233, angle: 6 },
            front: { picture: require("../../assets/art/outfits/front/mascot-walking.webp"), ...WHOLE_PICTURE },
            showsBack: true,
        },
    },
    portrait: {
        artName: "mascotPortrait",
        places: {
            head: { x: 0.5, y: 0.3, width: 0.56, angle: 0 },
            eyes: [
                { x: 0.371, y: 0.465 },
                { x: 0.629, y: 0.465 },
            ],
            neck: { x: 0.5, y: 0.67, width: 0.333, angle: 0 },
            front: { picture: require("../../assets/art/outfits/front/mascot-portrait.webp"), ...WHOLE_PICTURE },
            showsBack: false,
        },
    },
} as const satisfies Record<string, IMascotPose>;

export type TMascotPose = keyof typeof MASCOT_POSES;

/** The elephant painted in the scene of the home, peeking in from the right. */
export const HOME_SCENE_PLACES: IWearingPlaces = {
    head: { x: 0.79, y: 0.8418, width: 0.335, angle: -20 },
    eyes: [
        { x: 0.7646, y: 0.963 },
        { x: 0.8968, y: 0.8757 },
    ],
    neck: { x: 0.91, y: 1.0106, width: 0.2183, angle: -31 },
    front: {
        picture: require("../../assets/art/outfits/front/home-scene.webp"),
        left: 500 / 756,
        top: 590 / 756,
        width: 256 / 756,
        height: 250 / 756,
    },
    showsBack: false,
};

export const MASCOT_FRONT_IMAGES: number[] = [
    HOME_SCENE_PLACES.front.picture,
    ...Object.values(MASCOT_POSES).map(({ places }) => places.front.picture),
];
