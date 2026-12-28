import { createId, pickOne, shuffle } from "@/shared/utils";

import { FACE_PHOTOS } from "./face-photos";
import { NAMES_LEVELS } from "./names-levels";
import { PERSON_NAMES, type TPersonGender } from "./person-names";

export interface INamesPerson {
    id: string;
    name: string;
    gender: TPersonGender;
    photo: number;
}

export interface INamesQuestion {
    person: INamesPerson;
    options: string[];
}

export interface INamesRound {
    level: number;
    people: INamesPerson[];
    questions: INamesQuestion[];
}

interface IPickedName {
    name: string;
    gender: TPersonGender;
}

const pickRandomGender = (): TPersonGender => (Math.random() < 0.5 ? "female" : "male");

const getInitial = (name: string) => name.charAt(0).toUpperCase();

const groupNamesByInitial = (names: string[]): string[][] =>
    Object.values(
        names.reduce<Record<string, string[]>>((groups, name) => {
            const initial = getInitial(name);
            return { ...groups, [initial]: [...(groups[initial] ?? []), name] };
        }, {}),
    );

/**
 * Picks names with different initials, so the easier levels do not mix up
 * names that sound alike.
 */
const pickDistinctNames = (peopleCount: number): IPickedName[] => {
    const usedInitials = new Set<string>();

    return Array.from({ length: peopleCount }, () => {
        const gender = pickRandomGender();
        const candidates = PERSON_NAMES[gender].filter((name) => !usedInitials.has(getInitial(name)));
        const name = pickOne(candidates);

        usedInitials.add(getInitial(name));
        return { name, gender };
    });
};

/**
 * Picks names in pairs that start with the same letter (e.g. Marta and
 * Márcia), the hardest kind of names to tell apart.
 */
const pickSimilarNames = (peopleCount: number): IPickedName[] => {
    const pickedNames: IPickedName[] = [];
    const usedNames = new Set<string>();

    while (pickedNames.length < peopleCount) {
        const gender = pickRandomGender();
        const freeNames = PERSON_NAMES[gender].filter((name) => !usedNames.has(name));
        const similarGroups = groupNamesByInitial(freeNames).filter((group) => group.length >= 2);
        const slotsLeft = peopleCount - pickedNames.length;
        const group = similarGroups.length > 0 ? pickOne(similarGroups) : freeNames;

        shuffle(group)
            .slice(0, Math.min(2, slotsLeft))
            .forEach((name) => {
                usedNames.add(name);
                pickedNames.push({ name, gender });
            });
    }

    return shuffle(pickedNames);
};

interface IBuildOptionsParams {
    person: INamesPerson;
    people: INamesPerson[];
    optionCount: number;
    hasSimilarNames: boolean;
}

/**
 * Builds the name options of one face: the right name plus names of the same
 * gender, studied ones first, so she has to remember instead of ruling out.
 * On the hardest levels the unstudied options start with the same letter.
 */
const buildOptions = ({ person, people, optionCount, hasSimilarNames }: IBuildOptionsParams): string[] => {
    const roundNames = new Set(people.map(({ name }) => name));
    const studiedSameGender = people
        .filter(({ id, gender }) => id !== person.id && gender === person.gender)
        .map(({ name }) => name);
    const unstudiedSameGender = PERSON_NAMES[person.gender].filter((name) => !roundNames.has(name));
    const similarUnstudied = unstudiedSameGender.filter((name) => getInitial(name) === getInitial(person.name));
    const otherUnstudied = unstudiedSameGender.filter((name) => getInitial(name) !== getInitial(person.name));
    const unstudiedInOrder = hasSimilarNames
        ? [...shuffle(similarUnstudied), ...shuffle(otherUnstudied)]
        : shuffle(otherUnstudied);

    const distractors = [...shuffle(studiedSameGender), ...unstudiedInOrder].slice(0, optionCount - 1);

    return shuffle([person.name, ...distractors]);
};

export const listNamesRoundPictures = ({ people }: INamesRound): number[] => people.map(({ photo }) => photo);

/**
 * Creates a fresh round of the names game: new names, a different photo for
 * each person and the questions in a different order from the study screen.
 *
 * @param level - Difficulty level, starting at 1.
 */
export const buildNamesRound = (level: number): INamesRound => {
    const { peopleCount, optionCount, hasSimilarNames } = NAMES_LEVELS[level - 1];
    const pickedNames = hasSimilarNames ? pickSimilarNames(peopleCount) : pickDistinctNames(peopleCount);
    const shuffledPhotosByGender = { female: shuffle(FACE_PHOTOS.female), male: shuffle(FACE_PHOTOS.male) };

    const people = pickedNames.map(({ name, gender }) => ({
        id: createId(),
        name,
        gender,
        photo: shuffledPhotosByGender[gender].pop() ?? pickOne(FACE_PHOTOS[gender]),
    }));

    return {
        level,
        people,
        questions: shuffle(people).map((person) => ({
            person,
            options: buildOptions({ person, people, optionCount, hasSimilarNames }),
        })),
    };
};
