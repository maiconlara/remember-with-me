import { shuffle } from "@/shared/utils";

import type { TPersonGender } from "./person-names";

export type THairStyle = "short" | "sidePart" | "buzz" | "bald" | "curly" | "long" | "bob" | "bun" | "pixie";

export type TFacialHair = "none" | "mustache" | "beard";

export interface ISkinTone {
    base: string;
    shade: string;
}

export interface IFaceTraits {
    skinTone: ISkinTone;
    hairStyle: THairStyle;
    hairColor: string;
    facialHair: TFacialHair;
    hasGlasses: boolean;
    hasEarrings: boolean;
    shirtColor: string;
    backgroundColor: string;
}

const SKIN_TONES: ISkinTone[] = [
    { base: "#F6D5B8", shade: "#E2B48E" },
    { base: "#EDBB8E", shade: "#D49C6C" },
    { base: "#D7A06E", shade: "#BB8253" },
    { base: "#B47A4D", shade: "#97613A" },
    { base: "#8C5A3A", shade: "#714427" },
    { base: "#6A4128", shade: "#52301C" },
];

export const GRAY_HAIR_COLORS = ["#A6A199", "#D9D5CE"];

const HAIR_COLORS = ["#262021", "#4A3123", "#7A4B2A", "#C9A05B", "#8F3E22", ...GRAY_HAIR_COLORS];

const SHIRT_COLORS = [
    "#2E3592",
    "#7C84C6",
    "#5C9A5C",
    "#D8A93C",
    "#D14B3C",
    "#5E86C4",
    "#9B6FD0",
    "#5A5A52",
    "#8B5E3C",
];

const BACKGROUND_COLORS = ["#ECEDF7", "#E8F4E8", "#FDF6E3", "#E8F0FB", "#F0E8FF", "#FDECEA", "#E8E4DC"];

const HAIR_STYLES_BY_GENDER: Record<TPersonGender, THairStyle[]> = {
    male: ["short", "sidePart", "buzz", "bald", "curly"],
    female: ["long", "bob", "bun", "pixie", "curly"],
};

const FACIAL_HAIR_OPTIONS: TFacialHair[] = ["none", "none", "mustache", "beard"];

const GLASSES_CHANCE = 0.35;
const EARRINGS_CHANCE = 0.45;

/**
 * Takes items from a shuffled deck in order, reshuffling when it runs out,
 * so values only repeat inside a group after every option was used once.
 */
const createDeck = <T>(items: readonly T[]) => {
    let deck = shuffle(items);
    let position = 0;

    return () => {
        if (position >= deck.length) {
            deck = shuffle(items);
            position = 0;
        }

        const item = deck[position];
        position += 1;
        return item;
    };
};

/**
 * Creates a distinct look for each person of a round: hair style, hair color,
 * shirt and background never repeat until every option was used.
 *
 * @param genders - Gender of each person, in order.
 * @returns One set of face traits per person, in the same order.
 */
export const createFaceTraitsForGroup = (genders: TPersonGender[]): IFaceTraits[] => {
    const takeHairStyleByGender = {
        male: createDeck(HAIR_STYLES_BY_GENDER.male),
        female: createDeck(HAIR_STYLES_BY_GENDER.female),
    };
    const takeSkinTone = createDeck(SKIN_TONES);
    const takeHairColor = createDeck(HAIR_COLORS);
    const takeShirtColor = createDeck(SHIRT_COLORS);
    const takeBackgroundColor = createDeck(BACKGROUND_COLORS);
    const takeFacialHair = createDeck(FACIAL_HAIR_OPTIONS);

    return genders.map((gender) => {
        const hairStyle = takeHairStyleByGender[gender]();
        const isMale = gender === "male";

        return {
            skinTone: takeSkinTone(),
            hairStyle,
            hairColor: hairStyle === "bald" ? GRAY_HAIR_COLORS[0] : takeHairColor(),
            facialHair: isMale ? takeFacialHair() : "none",
            hasGlasses: Math.random() < GLASSES_CHANCE,
            hasEarrings: !isMale && Math.random() < EARRINGS_CHANCE,
            shirtColor: takeShirtColor(),
            backgroundColor: takeBackgroundColor(),
        };
    });
};
